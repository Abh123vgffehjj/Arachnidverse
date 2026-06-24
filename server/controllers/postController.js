// server/controllers/postController.js
// Handles all blog post operations: CRUD, search/filter, pagination,
// like/unlike, bookmarking, and the "Spider Sense Trending" feed.

const Post = require('../models/Post');
const Comment = require('../models/Comment');
const Notification = require('../models/Notification');
const User = require('../models/User');
const generateSlug = require('../utils/slugify');
const estimateReadTime = require('../utils/readTime');
const calculateTrendingScore = require('../utils/trendingScore');

// @desc    Get all posts (supports search, category filter, sort, pagination)
// @route   GET /api/posts?search=&category=&sort=&page=&limit=
// @access  Public
const getPosts = async (req, res, next) => {
  try {
    const { search, category, sort, page = 1, limit = 9 } = req.query;

    const query = {};
    if (search) {
      query.$text = { $search: search };
    }
    if (category && category !== 'All') {
      query.category = category;
    }

    let sortOption = { createdAt: -1 }; // default: latest
    if (sort === 'mostLiked') sortOption = { likesCount: -1 };
    if (sort === 'mostDiscussed') sortOption = { commentsCount: -1 };
    if (sort === 'oldest') sortOption = { createdAt: 1 };

    const skip = (Number(page) - 1) * Number(limit);

    const [posts, total] = await Promise.all([
      Post.find(query)
        .populate('author', 'name avatar')
        .sort(sortOption)
        .skip(skip)
        .limit(Number(limit)),
      Post.countDocuments(query),
    ]);

    res.json({
      posts,
      page: Number(page),
      pages: Math.ceil(total / Number(limit)),
      total,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get the "Spider Sense Trending" feed
// @route   GET /api/posts/trending
// @access  Public
const getTrendingPosts = async (req, res, next) => {
  try {
    const posts = await Post.find().populate('author', 'name avatar').lean();

    // For each post, fetch total comment-likes to complete the trending formula
    const scored = await Promise.all(
      posts.map(async (post) => {
        const comments = await Comment.find({ postId: post._id }).lean();
        const commentLikesTotal = comments.reduce((sum, c) => sum + (c.likes?.length || 0), 0);

        const score = calculateTrendingScore({
          likesCount: post.likes?.length || 0,
          commentsCount: post.commentsCount || 0,
          commentLikesTotal,
        });

        return { ...post, trendingScore: score };
      })
    );

    scored.sort((a, b) => b.trendingScore - a.trendingScore);

    res.json(scored.slice(0, Number(req.query.limit) || 6));
  } catch (error) {
    next(error);
  }
};

// @desc    Get a single post by slug (increments view count)
// @route   GET /api/posts/:slug
// @access  Public
const getPostBySlug = async (req, res, next) => {
  try {
    const post = await Post.findOneAndUpdate(
      { slug: req.params.slug },
      { $inc: { views: 1 } },
      { new: true }
    ).populate('author', 'name avatar bio');

    if (!post) return res.status(404).json({ message: 'Post not found' });

    res.json(post);
  } catch (error) {
    next(error);
  }
};

// @desc    Get a single post by its MongoDB ID (used internally for the
//          edit-post form, since the public route looks up by slug)
// @route   GET /api/posts/id/:id
// @access  Private (owner or admin)
const getPostById = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id).populate('author', 'name avatar bio');
    if (!post) return res.status(404).json({ message: 'Post not found' });

    const isOwner = post.author._id.toString() === req.user._id.toString();
    if (!isOwner && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to view this post for editing' });
    }

    res.json(post);
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new post
// @route   POST /api/posts
// @access  Private
const createPost = async (req, res, next) => {
  try {
    const { title, content, category, coverImage } = req.body;

    if (!title || !content || !category) {
      return res.status(400).json({ message: 'Title, content, and category are required' });
    }

    const post = await Post.create({
      title,
      content,
      category,
      coverImage,
      author: req.user._id,
      slug: generateSlug(title),
      readTime: estimateReadTime(content),
    });

    res.status(201).json(post);
  } catch (error) {
    next(error);
  }
};

// @desc    Update a post (author or admin only)
// @route   PUT /api/posts/:id
// @access  Private
const updatePost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) return res.status(404).json({ message: 'Post not found' });

    const isOwner = post.author.toString() === req.user._id.toString();
    if (!isOwner && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to edit this post' });
    }

    const { title, content, category, coverImage } = req.body;

    if (title) {
      post.title = title;
      post.slug = generateSlug(title); // regenerate slug if title changes
    }
    if (content) {
      post.content = content;
      post.readTime = estimateReadTime(content);
    }
    if (category) post.category = category;
    if (coverImage) post.coverImage = coverImage;

    const updated = await post.save();
    res.json(updated);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a post (author or admin only)
// @route   DELETE /api/posts/:id
// @access  Private
const deletePost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) return res.status(404).json({ message: 'Post not found' });

    const isOwner = post.author.toString() === req.user._id.toString();
    if (!isOwner && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to delete this post' });
    }

    await Comment.deleteMany({ postId: post._id });
    await Notification.deleteMany({ postId: post._id });
    await post.deleteOne();

    res.json({ message: 'Post deleted successfully' });
  } catch (error) {
    next(error);
  }
};

// @desc    Toggle like/unlike on a post
// @route   POST /api/posts/:id/toggle-like
// @access  Private
const toggleLikePost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    const userId = req.user._id.toString();
    const alreadyLiked = post.likes.some((id) => id.toString() === userId);

    if (alreadyLiked) {
      post.likes = post.likes.filter((id) => id.toString() !== userId);
    } else {
      post.likes.push(req.user._id);

      // Notify the post's author (unless liking your own post)
      if (post.author.toString() !== userId) {
        await Notification.create({
          recipient: post.author,
          sender: req.user._id,
          type: 'like_post',
          postId: post._id,
        });
      }
    }

    await post.save();
    res.json({ likesCount: post.likes.length, liked: !alreadyLiked });
  } catch (error) {
    next(error);
  }
};

// @desc    Toggle bookmark/unbookmark on a post
// @route   POST /api/posts/:id/bookmark
// @access  Private
const toggleBookmark = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    const postId = req.params.id;

    const alreadyBookmarked = user.bookmarks.some((id) => id.toString() === postId);

    if (alreadyBookmarked) {
      user.bookmarks = user.bookmarks.filter((id) => id.toString() !== postId);
    } else {
      user.bookmarks.push(postId);
    }

    await user.save();
    res.json({ bookmarked: !alreadyBookmarked, bookmarks: user.bookmarks });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getPosts,
  getTrendingPosts,
  getPostBySlug,
  getPostById,
  createPost,
  updatePost,
  deletePost,
  toggleLikePost,
  toggleBookmark,
};

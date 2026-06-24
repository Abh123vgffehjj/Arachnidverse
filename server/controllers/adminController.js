// server/controllers/adminController.js
// Provides admin-only operations: dashboard statistics, managing users,
// posts, and comments, and banning users.

const User = require('../models/User');
const Post = require('../models/Post');
const Comment = require('../models/Comment');
const Notification = require('../models/Notification');

// @desc    Get admin dashboard statistics
// @route   GET /api/admin/dashboard
// @access  Private/Admin
const getDashboardStats = async (req, res, next) => {
  try {
    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);

    const [totalUsers, totalPosts, totalComments, activeUsers, recentPosts] = await Promise.all([
      User.countDocuments(),
      Post.countDocuments(),
      Comment.countDocuments(),
      User.countDocuments({ updatedAt: { $gte: sevenDaysAgo } }),
      Post.find().sort({ createdAt: -1 }).limit(5).populate('author', 'name avatar'),
    ]);

    // Top 5 trending posts by simple likes+comments weight for a quick dashboard glance
    const posts = await Post.find().lean();
    const trending = posts
      .map((p) => ({
        ...p,
        score: 5 * (p.likes?.length || 0) + 3 * (p.commentsCount || 0),
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 5);

    res.json({
      totalUsers,
      totalPosts,
      totalComments,
      activeUsers,
      recentPosts,
      trendingPosts: trending,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all users (admin)
// @route   GET /api/admin/users
// @access  Private/Admin
const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    next(error);
  }
};

// @desc    Get all posts (admin)
// @route   GET /api/admin/posts
// @access  Private/Admin
const getAllPostsAdmin = async (req, res, next) => {
  try {
    const posts = await Post.find().populate('author', 'name avatar email').sort({ createdAt: -1 });
    res.json(posts);
  } catch (error) {
    next(error);
  }
};

// @desc    Get all comments (admin)
// @route   GET /api/admin/comments
// @access  Private/Admin
const getAllCommentsAdmin = async (req, res, next) => {
  try {
    const comments = await Comment.find()
      .populate('userId', 'name avatar email')
      .populate('postId', 'title slug')
      .sort({ createdAt: -1 });
    res.json(comments);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete any post (admin)
// @route   DELETE /api/admin/posts/:id
// @access  Private/Admin
const adminDeletePost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    await Comment.deleteMany({ postId: post._id });
    await Notification.deleteMany({ postId: post._id });
    await post.deleteOne();

    res.json({ message: 'Post removed by admin' });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete any comment (admin)
// @route   DELETE /api/admin/comments/:id
// @access  Private/Admin
const adminDeleteComment = async (req, res, next) => {
  try {
    const comment = await Comment.findById(req.params.id);
    if (!comment) return res.status(404).json({ message: 'Comment not found' });

    await Comment.deleteMany({ $or: [{ _id: comment._id }, { parentComment: comment._id }] });

    const post = await Post.findById(comment.postId);
    if (post) {
      post.commentsCount = Math.max(0, post.commentsCount - 1);
      await post.save();
    }

    res.json({ message: 'Comment removed by admin' });
  } catch (error) {
    next(error);
  }
};

// @desc    Ban or unban a user
// @route   PUT /api/admin/users/:id/ban
// @access  Private/Admin
const toggleBanUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    if (user.role === 'admin') {
      return res.status(400).json({ message: 'Cannot ban another admin' });
    }

    user.isBanned = !user.isBanned;
    await user.save();

    res.json({ message: user.isBanned ? 'User banned' : 'User unbanned', user });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getDashboardStats,
  getAllUsers,
  getAllPostsAdmin,
  getAllCommentsAdmin,
  adminDeletePost,
  adminDeleteComment,
  toggleBanUser,
};

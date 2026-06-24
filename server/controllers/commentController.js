// server/controllers/commentController.js
// Handles comments, unlimited-depth threaded replies, comment likes,
// and the resulting notifications.

const Comment = require('../models/Comment');
const Post = require('../models/Post');
const Notification = require('../models/Notification');

// @desc    Get all comments written by the logged-in user
// @route   GET /api/comments/mine
// @access  Private
const getMyComments = async (req, res, next) => {
  try {
    const comments = await Comment.find({ userId: req.user._id })
      .populate('postId', 'title slug')
      .sort({ createdAt: -1 });

    res.json(comments);
  } catch (error) {
    next(error);
  }
};

// @desc    Get all comments for a post, organized as a nested tree
// @route   GET /api/comments/post/:postId
// @access  Public
const getCommentsForPost = async (req, res, next) => {
  try {
    const comments = await Comment.find({ postId: req.params.postId })
      .populate('userId', 'name avatar')
      .sort({ createdAt: 1 })
      .lean();

    // Build a nested tree from the flat list using parentComment references
    const map = {};
    comments.forEach((c) => {
      c.replies = [];
      map[c._id.toString()] = c;
    });

    const tree = [];
    comments.forEach((c) => {
      if (c.parentComment) {
        const parent = map[c.parentComment.toString()];
        if (parent) parent.replies.push(c);
      } else {
        tree.push(c);
      }
    });

    res.json(tree);
  } catch (error) {
    next(error);
  }
};

// @desc    Create a top-level comment on a post
// @route   POST /api/comments
// @access  Private
const createComment = async (req, res, next) => {
  try {
    const { postId, text } = req.body;

    if (!postId || !text) {
      return res.status(400).json({ message: 'postId and text are required' });
    }

    const post = await Post.findById(postId);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    const comment = await Comment.create({
      postId,
      userId: req.user._id,
      text,
    });

    post.commentsCount += 1;
    await post.save();

    if (post.author.toString() !== req.user._id.toString()) {
      await Notification.create({
        recipient: post.author,
        sender: req.user._id,
        type: 'comment_post',
        postId: post._id,
        commentId: comment._id,
      });
    }

    const populated = await comment.populate('userId', 'name avatar');
    res.status(201).json(populated);
  } catch (error) {
    next(error);
  }
};

// @desc    Reply to a comment or another reply (unlimited nesting)
// @route   POST /api/comments/reply
// @access  Private
const replyToComment = async (req, res, next) => {
  try {
    const { postId, parentCommentId, text } = req.body;

    if (!postId || !parentCommentId || !text) {
      return res.status(400).json({ message: 'postId, parentCommentId, and text are required' });
    }

    const parent = await Comment.findById(parentCommentId);
    if (!parent) return res.status(404).json({ message: 'Parent comment not found' });

    const post = await Post.findById(postId);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    const reply = await Comment.create({
      postId,
      userId: req.user._id,
      text,
      parentComment: parentCommentId,
    });

    post.commentsCount += 1;
    await post.save();

    if (parent.userId.toString() !== req.user._id.toString()) {
      await Notification.create({
        recipient: parent.userId,
        sender: req.user._id,
        type: 'reply_comment',
        postId,
        commentId: reply._id,
      });
    }

    const populated = await reply.populate('userId', 'name avatar');
    res.status(201).json(populated);
  } catch (error) {
    next(error);
  }
};

// @desc    Edit a comment (owner only)
// @route   PUT /api/comments/:id
// @access  Private
const updateComment = async (req, res, next) => {
  try {
    const comment = await Comment.findById(req.params.id);
    if (!comment) return res.status(404).json({ message: 'Comment not found' });

    if (comment.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to edit this comment' });
    }

    comment.text = req.body.text ?? comment.text;
    comment.isEdited = true;

    const updated = await comment.save();
    res.json(updated);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a comment (owner or admin). Also deletes its replies.
// @route   DELETE /api/comments/:id
// @access  Private
const deleteComment = async (req, res, next) => {
  try {
    const comment = await Comment.findById(req.params.id);
    if (!comment) return res.status(404).json({ message: 'Comment not found' });

    const isOwner = comment.userId.toString() === req.user._id.toString();
    if (!isOwner && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to delete this comment' });
    }

    // Recursively gather all descendant replies so commentsCount stays accurate
    const collectDescendantIds = async (parentId) => {
      const children = await Comment.find({ parentComment: parentId });
      let ids = children.map((c) => c._id);
      for (const child of children) {
        ids = ids.concat(await collectDescendantIds(child._id));
      }
      return ids;
    };

    const descendantIds = await collectDescendantIds(comment._id);
    const totalDeleted = descendantIds.length + 1;

    await Comment.deleteMany({ _id: { $in: [...descendantIds, comment._id] } });

    const post = await Post.findById(comment.postId);
    if (post) {
      post.commentsCount = Math.max(0, post.commentsCount - totalDeleted);
      await post.save();
    }

    res.json({ message: 'Comment and its replies deleted successfully' });
  } catch (error) {
    next(error);
  }
};

// @desc    Toggle like/unlike on a comment
// @route   POST /api/comments/:id/toggle-like
// @access  Private
const toggleLikeComment = async (req, res, next) => {
  try {
    const comment = await Comment.findById(req.params.id);
    if (!comment) return res.status(404).json({ message: 'Comment not found' });

    const userId = req.user._id.toString();
    const alreadyLiked = comment.likes.some((id) => id.toString() === userId);

    if (alreadyLiked) {
      comment.likes = comment.likes.filter((id) => id.toString() !== userId);
    } else {
      comment.likes.push(req.user._id);

      if (comment.userId.toString() !== userId) {
        await Notification.create({
          recipient: comment.userId,
          sender: req.user._id,
          type: 'like_comment',
          postId: comment.postId,
          commentId: comment._id,
        });
      }
    }

    await comment.save();
    res.json({ likesCount: comment.likes.length, liked: !alreadyLiked });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCommentsForPost,
  getMyComments,
  createComment,
  replyToComment,
  updateComment,
  deleteComment,
  toggleLikeComment,
};

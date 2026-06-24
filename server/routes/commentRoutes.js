// server/routes/commentRoutes.js
const express = require('express');
const router = express.Router();
const {
  getCommentsForPost,
  getMyComments,
  createComment,
  replyToComment,
  updateComment,
  deleteComment,
  toggleLikeComment,
} = require('../controllers/commentController');
const { protect } = require('../middleware/authMiddleware');

// Private (must be registered before '/post/:postId' to avoid path conflicts)
router.get('/mine', protect, getMyComments);

// Public
router.get('/post/:postId', getCommentsForPost);

// Private
router.post('/', protect, createComment);
router.post('/reply', protect, replyToComment);
router.put('/:id', protect, updateComment);
router.delete('/:id', protect, deleteComment);
router.post('/:id/toggle-like', protect, toggleLikeComment);

module.exports = router;

// server/routes/postRoutes.js
const express = require('express');
const router = express.Router();
const {
  getPosts,
  getTrendingPosts,
  getPostBySlug,
  getPostById,
  createPost,
  updatePost,
  deletePost,
  toggleLikePost,
  toggleBookmark,
} = require('../controllers/postController');
const { protect } = require('../middleware/authMiddleware');

// Public
router.get('/', getPosts);
router.get('/trending', getTrendingPosts);
router.get('/id/:id', protect, getPostById); // must be registered before '/:slug'
router.get('/:slug', getPostBySlug);

// Private
router.post('/', protect, createPost);
router.put('/:id', protect, updatePost);
router.delete('/:id', protect, deletePost);
router.post('/:id/toggle-like', protect, toggleLikePost);
router.post('/:id/bookmark', protect, toggleBookmark);

module.exports = router;

// server/routes/adminRoutes.js
const express = require('express');
const router = express.Router();
const {
  getDashboardStats,
  getAllUsers,
  getAllPostsAdmin,
  getAllCommentsAdmin,
  adminDeletePost,
  adminDeleteComment,
  toggleBanUser,
} = require('../controllers/adminController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

// All admin routes require authentication AND the 'admin' role
router.use(protect, authorize('admin'));

router.get('/dashboard', getDashboardStats);
router.get('/users', getAllUsers);
router.get('/posts', getAllPostsAdmin);
router.get('/comments', getAllCommentsAdmin);
router.delete('/posts/:id', adminDeletePost);
router.delete('/comments/:id', adminDeleteComment);
router.put('/users/:id/ban', toggleBanUser);

module.exports = router;

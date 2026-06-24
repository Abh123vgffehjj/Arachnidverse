// server/middleware/roleMiddleware.js
// Restricts access to specific roles (e.g. admin-only routes).
// Usage: router.get('/admin/dashboard', protect, authorize('admin'), handler)

const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        message: 'Forbidden: you do not have permission to perform this action',
      });
    }
    next();
  };
};

module.exports = { authorize };

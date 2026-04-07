// Role hierarchy: super_admin > admin > editor
const ROLE_LEVELS = { editor: 1, admin: 2, super_admin: 3 };

// Require at least a minimum role level
export const requireRole = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ success: false, message: 'Not authenticated' });
    }

    const userLevel = ROLE_LEVELS[req.user.role] || 0;
    const requiredLevel = Math.min(...roles.map((r) => ROLE_LEVELS[r] || Infinity));

    if (userLevel < requiredLevel) {
      return res.status(403).json({
        success: false,
        message: `Access denied. Required role: ${roles.join(' or ')}`,
      });
    }

    next();
  };
};

// Shorthand helpers
export const isSuperAdmin = requireRole('super_admin');
export const isAdmin = requireRole('admin', 'super_admin');
export const isEditor = requireRole('editor', 'admin', 'super_admin');

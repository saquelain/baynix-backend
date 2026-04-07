import { Router } from 'express';
import { body } from 'express-validator';
import protect from '../../middleware/auth.middleware.js';
import { isSuperAdmin, isAdmin } from '../../middleware/rbac.middleware.js';
import validate from '../../middleware/validate.middleware.js';
import {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  getMe,
  changePassword,
} from './user.controller.js';

const router = Router();

// All routes require authentication
router.use(protect);

// Current user routes (any authenticated role)
router.get('/me', getMe);
router.patch(
  '/me/password',
  [
    body('currentPassword').notEmpty().withMessage('Current password is required'),
    body('newPassword')
      .isLength({ min: 8 })
      .withMessage('New password must be at least 8 characters'),
  ],
  validate,
  changePassword
);

// Admin-only routes
router.get('/', isSuperAdmin, getAllUsers);
router.get('/:id', isAdmin, getUserById);
router.post(
  '/',
  isSuperAdmin,
  [
    body('firstName').trim().notEmpty().withMessage('First name is required'),
    body('lastName').trim().notEmpty().withMessage('Last name is required'),
    body('email').isEmail().withMessage('Valid email is required').normalizeEmail(),
    body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters'),
    body('role')
      .optional()
      .isIn(['admin', 'editor'])
      .withMessage('Role must be admin or editor'),
  ],
  validate,
  createUser
);
router.patch(
  '/:id',
  isSuperAdmin,
  [
    body('role')
      .optional()
      .isIn(['admin', 'editor'])
      .withMessage('Role must be admin or editor'),
  ],
  validate,
  updateUser
);
router.delete('/:id', isSuperAdmin, deleteUser);

export default router;

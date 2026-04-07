import { Router } from 'express';
import { body } from 'express-validator';
import validate from '../../middleware/validate.middleware.js';
import protect from '../../middleware/auth.middleware.js';
import { isAdmin, isEditor } from '../../middleware/rbac.middleware.js';
import {
  getPublishedBlogs,
  getBlogBySlug,
  getAllBlogsAdmin,
  getBlogByIdAdmin,
  createBlog,
  updateBlog,
  deleteBlog,
} from './blog.controller.js';

const router = Router();

const blogValidation = [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('content').notEmpty().withMessage('Content is required'),
  body('status')
    .optional()
    .isIn(['draft', 'published', 'archived'])
    .withMessage('Invalid status'),
];

// Public routes
router.get('/blog', getPublishedBlogs);
router.get('/blog/:slug', getBlogBySlug);

// Admin routes
router.get('/admin/blog', protect, isEditor, getAllBlogsAdmin);
router.get('/admin/blog/:id', protect, isEditor, getBlogByIdAdmin);
router.post('/admin/blog', protect, isEditor, blogValidation, validate, createBlog);
router.patch('/admin/blog/:id', protect, isEditor, blogValidation, validate, updateBlog);
router.delete('/admin/blog/:id', protect, isAdmin, deleteBlog);

export default router;

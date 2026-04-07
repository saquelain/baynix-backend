import { Router } from 'express';
import { body } from 'express-validator';
import validate from '../../middleware/validate.middleware.js';
import protect from '../../middleware/auth.middleware.js';
import { isAdmin, isEditor } from '../../middleware/rbac.middleware.js';
import {
  getPublishedNews,
  getNewsBySlug,
  getAllNewsAdmin,
  getNewsByIdAdmin,
  createNews,
  updateNews,
  deleteNews,
} from './news.controller.js';

const router = Router();

const newsValidation = [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('content').notEmpty().withMessage('Content is required'),
  body('status')
    .optional()
    .isIn(['draft', 'published', 'archived'])
    .withMessage('Invalid status'),
];

// Public
router.get('/news', getPublishedNews);
router.get('/news/:slug', getNewsBySlug);

// Admin
router.get('/admin/news', protect, isEditor, getAllNewsAdmin);
router.get('/admin/news/:id', protect, isEditor, getNewsByIdAdmin);
router.post('/admin/news', protect, isEditor, newsValidation, validate, createNews);
router.patch('/admin/news/:id', protect, isEditor, newsValidation, validate, updateNews);
router.delete('/admin/news/:id', protect, isAdmin, deleteNews);

export default router;

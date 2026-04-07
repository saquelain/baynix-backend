import { Router } from 'express';
import { body } from 'express-validator';
import validate from '../../middleware/validate.middleware.js';
import protect from '../../middleware/auth.middleware.js';
import { isAdmin, isEditor } from '../../middleware/rbac.middleware.js';
import {
  getOpenCareers,
  getCareerBySlug,
  getAllCareersAdmin,
  getCareerByIdAdmin,
  createCareer,
  updateCareer,
  deleteCareer,
} from './career.controller.js';

const router = Router();

const careerValidation = [
  body('title').trim().notEmpty().withMessage('Job title is required'),
  body('description').notEmpty().withMessage('Job description is required'),
  body('workMode')
    .optional()
    .isIn(['remote', 'on-site', 'hybrid'])
    .withMessage('Invalid work mode'),
  body('type')
    .optional()
    .isIn(['full-time', 'part-time', 'contract', 'internship'])
    .withMessage('Invalid job type'),
  body('status')
    .optional()
    .isIn(['open', 'closed', 'draft'])
    .withMessage('Invalid status'),
];

// Public
router.get('/careers', getOpenCareers);
router.get('/careers/:slug', getCareerBySlug);

// Admin
router.get('/admin/careers', protect, isEditor, getAllCareersAdmin);
router.get('/admin/careers/:id', protect, isEditor, getCareerByIdAdmin);
router.post('/admin/careers', protect, isEditor, careerValidation, validate, createCareer);
router.patch('/admin/careers/:id', protect, isEditor, careerValidation, validate, updateCareer);
router.delete('/admin/careers/:id', protect, isAdmin, deleteCareer);

export default router;

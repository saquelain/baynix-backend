import Career from './career.model.js';
import { toSlug } from '../../utils/slugify.js';
import asyncHandler from '../../utils/asyncHandler.js';
import * as res_ from '../../utils/apiResponse.js';

export const getOpenCareers = asyncHandler(async (req, res) => {
  const { department, workMode, type } = req.query;
  const filter = { status: 'open' };
  if (department) filter.department = department;
  if (workMode) filter.workMode = workMode;
  if (type) filter.type = type;

  const careers = await Career.find(filter)
    .select('-description -requirements -responsibilities -perks')
    .sort({ createdAt: -1 });

  return res_.success(res, careers);
});

export const getCareerBySlug = asyncHandler(async (req, res) => {
  const career = await Career.findOne({ slug: req.params.slug, status: 'open' });
  if (!career) return res_.error(res, 'Job listing not found', 404);
  return res_.success(res, career);
});

export const getAllCareersAdmin = asyncHandler(async (req, res) => {
  const { page = 1, limit = 20, status, department } = req.query;
  const filter = {};
  if (status) filter.status = status;
  if (department) filter.department = department;

  const skip = (Number(page) - 1) * Number(limit);
  const [careers, total] = await Promise.all([
    Career.find(filter)
      .populate('postedBy', 'firstName lastName')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit)),
    Career.countDocuments(filter),
  ]);
  return res_.paginated(res, careers, {
    total,
    page: Number(page),
    limit: Number(limit),
    pages: Math.ceil(total / Number(limit)),
  });
});

export const getCareerByIdAdmin = asyncHandler(async (req, res) => {
  const career = await Career.findById(req.params.id).populate('postedBy', 'firstName lastName');
  if (!career) return res_.error(res, 'Job listing not found', 404);
  return res_.success(res, career);
});

export const createCareer = asyncHandler(async (req, res) => {
  const {
    title,
    department,
    location,
    workMode,
    type,
    experience,
    salaryRange,
    description,
    requirements,
    responsibilities,
    perks,
    status,
    closingDate,
    seo,
  } = req.body;

  const slug = toSlug(title);
  const career = await Career.create({
    title,
    slug,
    department,
    location,
    workMode,
    type,
    experience,
    salaryRange,
    description,
    requirements,
    responsibilities,
    perks,
    status,
    closingDate,
    seo,
    postedBy: req.user._id,
  });
  return res_.created(res, career, 'Job listing created');
});

export const updateCareer = asyncHandler(async (req, res) => {
  const {
    title,
    department,
    location,
    workMode,
    type,
    experience,
    salaryRange,
    description,
    requirements,
    responsibilities,
    perks,
    status,
    closingDate,
    seo,
  } = req.body;

  const update = {
    department,
    location,
    workMode,
    type,
    experience,
    salaryRange,
    description,
    requirements,
    responsibilities,
    perks,
    status,
    closingDate,
    seo,
  };
  if (title) {
    update.title = title;
    update.slug = toSlug(title);
  }

  const career = await Career.findByIdAndUpdate(req.params.id, update, {
    new: true,
    runValidators: true,
  }).populate('postedBy', 'firstName lastName');
  if (!career) return res_.error(res, 'Job listing not found', 404);
  return res_.success(res, career, 'Job listing updated');
});

export const deleteCareer = asyncHandler(async (req, res) => {
  const career = await Career.findById(req.params.id);
  if (!career) return res_.error(res, 'Job listing not found', 404);
  await career.deleteOne();
  return res_.success(res, {}, 'Job listing deleted');
});

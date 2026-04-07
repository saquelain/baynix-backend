import Blog from './blog.model.js';
import { toSlug } from '../../utils/slugify.js';
import asyncHandler from '../../utils/asyncHandler.js';
import * as res_ from '../../utils/apiResponse.js';

// GET /api/blog — public list (published only)
export const getPublishedBlogs = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10, tag, category } = req.query;

  const filter = { status: 'published' };
  if (tag) filter.tags = tag;
  if (category) filter.category = category;

  const skip = (Number(page) - 1) * Number(limit);
  const [blogs, total] = await Promise.all([
    Blog.find(filter)
      .select('-content')
      .populate('author', 'firstName lastName')
      .sort({ publishedAt: -1 })
      .skip(skip)
      .limit(Number(limit)),
    Blog.countDocuments(filter),
  ]);

  return res_.paginated(res, blogs, {
    total,
    page: Number(page),
    limit: Number(limit),
    pages: Math.ceil(total / Number(limit)),
  });
});

// GET /api/blog/:slug — public single post
export const getBlogBySlug = asyncHandler(async (req, res) => {
  const blog = await Blog.findOne({ slug: req.params.slug, status: 'published' }).populate(
    'author',
    'firstName lastName'
  );
  if (!blog) return res_.error(res, 'Blog post not found', 404);
  return res_.success(res, blog);
});

// GET /api/admin/blog — all posts for admin
export const getAllBlogsAdmin = asyncHandler(async (req, res) => {
  const { page = 1, limit = 20, status } = req.query;
  const filter = status ? { status } : {};
  const skip = (Number(page) - 1) * Number(limit);
  const [blogs, total] = await Promise.all([
    Blog.find(filter)
      .select('-content')
      .populate('author', 'firstName lastName')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit)),
    Blog.countDocuments(filter),
  ]);
  return res_.paginated(res, blogs, {
    total,
    page: Number(page),
    limit: Number(limit),
    pages: Math.ceil(total / Number(limit)),
  });
});

// GET /api/admin/blog/:id
export const getBlogByIdAdmin = asyncHandler(async (req, res) => {
  const blog = await Blog.findById(req.params.id).populate('author', 'firstName lastName');
  if (!blog) return res_.error(res, 'Blog post not found', 404);
  return res_.success(res, blog);
});

// POST /api/admin/blog
export const createBlog = asyncHandler(async (req, res) => {
  const { title, excerpt, content, coverImage, tags, category, status, seo } = req.body;
  const slug = toSlug(title);

  const blog = await Blog.create({
    title,
    slug,
    excerpt,
    content,
    coverImage,
    tags,
    category,
    status,
    seo,
    author: req.user._id,
  });

  return res_.created(res, blog, 'Blog post created');
});

// PATCH /api/admin/blog/:id
export const updateBlog = asyncHandler(async (req, res) => {
  const { title, excerpt, content, coverImage, tags, category, status, seo } = req.body;

  const update = { excerpt, content, coverImage, tags, category, status, seo };
  if (title) {
    update.title = title;
    update.slug = toSlug(title);
  }

  const blog = await Blog.findByIdAndUpdate(req.params.id, update, {
    new: true,
    runValidators: true,
  }).populate('author', 'firstName lastName');

  if (!blog) return res_.error(res, 'Blog post not found', 404);
  return res_.success(res, blog, 'Blog post updated');
});

// DELETE /api/admin/blog/:id
export const deleteBlog = asyncHandler(async (req, res) => {
  const blog = await Blog.findById(req.params.id);
  if (!blog) return res_.error(res, 'Blog post not found', 404);
  await blog.deleteOne();
  return res_.success(res, {}, 'Blog post deleted');
});

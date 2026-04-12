import News from './news.model.js';
import { toSlug } from '../../utils/slugify.js';
import asyncHandler from '../../utils/asyncHandler.js';
import * as res_ from '../../utils/apiResponse.js';

export const getPublishedNews = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10, category } = req.query;
  const filter = { status: 'published' };
  if (category) filter.category = category;

  const skip = (Number(page) - 1) * Number(limit);
  const [news, total] = await Promise.all([
    News.find(filter)
      .select('-content')
      .populate('author', 'firstName lastName')
      .sort({ publishedAt: -1 })
      .skip(skip)
      .limit(Number(limit)),
    News.countDocuments(filter),
  ]);

  return res_.paginated(res, news, {
    total,
    page: Number(page),
    limit: Number(limit),
    pages: Math.ceil(total / Number(limit)),
  });
});

export const getNewsBySlug = asyncHandler(async (req, res) => {
  const news = await News.findOne({ slug: req.params.slug, status: 'published' }).populate(
    'author',
    'firstName lastName'
  );
  if (!news) return res_.error(res, 'News article not found', 404);
  return res_.success(res, news);
});

export const getAllNewsAdmin = asyncHandler(async (req, res) => {
  const { page = 1, limit = 20, status } = req.query;
  const filter = status ? { status } : {};
  const skip = (Number(page) - 1) * Number(limit);
  const [news, total] = await Promise.all([
    News.find(filter)
      .select('-content')
      .populate('author', 'firstName lastName')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit)),
    News.countDocuments(filter),
  ]);
  return res_.paginated(res, news, {
    total,
    page: Number(page),
    limit: Number(limit),
    pages: Math.ceil(total / Number(limit)),
  });
});

export const getNewsByIdAdmin = asyncHandler(async (req, res) => {
  const news = await News.findById(req.params.id).populate('author', 'firstName lastName');
  if (!news) return res_.error(res, 'News article not found', 404);
  return res_.success(res, news);
});

export const createNews = asyncHandler(async (req, res) => {
  const { title, summary, content, coverImage, source, sourceUrl, logoUrl, category, status, seo } =
    req.body;
  const slug = toSlug(title);
  const news = await News.create({
    title,
    slug,
    summary,
    content,
    coverImage,
    source,
    sourceUrl,
    logoUrl,
    category,
    status,
    seo,
    author: req.user._id,
  });
  return res_.created(res, news, 'News article created');
});

export const updateNews = asyncHandler(async (req, res) => {
  const { title, summary, content, coverImage, source, sourceUrl, logoUrl, category, status, seo } =
    req.body;
  const update = { summary, content, coverImage, source, sourceUrl, logoUrl, category, status, seo };
  if (title) {
    update.title = title;
    update.slug = toSlug(title);
  }
  const news = await News.findByIdAndUpdate(req.params.id, update, {
    new: true,
    runValidators: true,
  }).populate('author', 'firstName lastName');
  if (!news) return res_.error(res, 'News article not found', 404);
  return res_.success(res, news, 'News article updated');
});

export const deleteNews = asyncHandler(async (req, res) => {
  const news = await News.findById(req.params.id);
  if (!news) return res_.error(res, 'News article not found', 404);
  await news.deleteOne();
  return res_.success(res, {}, 'News article deleted');
});

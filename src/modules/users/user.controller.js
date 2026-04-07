import User from './user.model.js';
import asyncHandler from '../../utils/asyncHandler.js';
import * as res_ from '../../utils/apiResponse.js';

// GET /api/admin/users — list all users (super_admin only)
export const getAllUsers = asyncHandler(async (req, res) => {
  const users = await User.find().select('-refreshToken').sort('-createdAt');
  return res_.success(res, users);
});

// GET /api/admin/users/:id
export const getUserById = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id).select('-refreshToken');
  if (!user) return res_.error(res, 'User not found', 404);
  return res_.success(res, user);
});

// POST /api/admin/users — create a new admin/editor
export const createUser = asyncHandler(async (req, res) => {
  const { firstName, lastName, email, password, phone, role } = req.body;
  const user = await User.create({ firstName, lastName, email, password, phone, role });
  const userObj = user.toJSON();
  delete userObj.password;
  return res_.created(res, userObj, 'User created successfully');
});

// PATCH /api/admin/users/:id — update user details
export const updateUser = asyncHandler(async (req, res) => {
  const { firstName, lastName, phone, role, isActive } = req.body;
  const user = await User.findByIdAndUpdate(
    req.params.id,
    { firstName, lastName, phone, role, isActive },
    { new: true, runValidators: true }
  ).select('-refreshToken');
  if (!user) return res_.error(res, 'User not found', 404);
  return res_.success(res, user, 'User updated successfully');
});

// DELETE /api/admin/users/:id
export const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res_.error(res, 'User not found', 404);
  if (user._id.toString() === req.user._id.toString()) {
    return res_.error(res, 'You cannot delete your own account', 400);
  }
  await user.deleteOne();
  return res_.success(res, {}, 'User deleted successfully');
});

// GET /api/admin/users/me — get current logged-in user profile
export const getMe = asyncHandler(async (req, res) => {
  return res_.success(res, req.user);
});

// PATCH /api/admin/users/me/password — change own password
export const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  const user = await User.findById(req.user._id).select('+password');
  const isMatch = await user.comparePassword(currentPassword);
  if (!isMatch) return res_.error(res, 'Current password is incorrect', 400);
  user.password = newPassword;
  await user.save();
  return res_.success(res, {}, 'Password updated successfully');
});

import User from '../users/user.model.js';
import asyncHandler from '../../utils/asyncHandler.js';
import * as res_ from '../../utils/apiResponse.js';
import {
  buildTokenResponse,
  verifyRefreshToken,
  signAccessToken,
  signRefreshToken,
} from './auth.service.js';

// POST /api/auth/login
export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select('+password +refreshToken');
  if (!user || !(await user.comparePassword(password))) {
    return res_.error(res, 'Invalid email or password', 401);
  }
  if (!user.isActive) {
    return res_.error(res, 'Your account has been deactivated', 403);
  }

  const tokens = buildTokenResponse(user);

  // Persist refresh token (hashed storage is optional; storing here for simplicity)
  user.refreshToken = tokens.refreshToken;
  user.lastLogin = new Date();
  await user.save({ validateBeforeSave: false });

  return res_.success(res, tokens, 'Login successful');
});

// POST /api/auth/refresh
export const refreshToken = asyncHandler(async (req, res) => {
  const { refreshToken: token } = req.body;
  if (!token) return res_.error(res, 'Refresh token is required', 400);

  let decoded;
  try {
    decoded = verifyRefreshToken(token);
  } catch {
    return res_.error(res, 'Invalid or expired refresh token', 401);
  }

  const user = await User.findById(decoded.id).select('+refreshToken');
  if (!user || user.refreshToken !== token) {
    return res_.error(res, 'Refresh token revoked or invalid', 401);
  }

  const accessToken = signAccessToken(user._id);
  const newRefreshToken = signRefreshToken(user._id);

  user.refreshToken = newRefreshToken;
  await user.save({ validateBeforeSave: false });

  return res_.success(res, { accessToken, refreshToken: newRefreshToken }, 'Token refreshed');
});

// POST /api/auth/logout
export const logout = asyncHandler(async (req, res) => {
  await User.findByIdAndUpdate(req.user._id, { refreshToken: null });
  return res_.success(res, {}, 'Logged out successfully');
});

// GET /api/auth/me — get current user info
export const getProfile = asyncHandler(async (req, res) => {
  return res_.success(res, req.user);
});

import User from '../models/User.js';
import { signToken } from '../utils/token.js';
import { HttpError } from '../utils/httpError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { env } from '../config/env.js';

const setAuthCookie = (res, user) => {
  const token = signToken(user._id);
  res.cookie('access_token', token, {
    httpOnly: true,
    secure: env.nodeEnv === 'production',
    sameSite: env.cookieSameSite,
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
  return token;
};

const send = (res, status, user) => {
  setAuthCookie(res, user);
  res.status(status).json({
    user: { id: user._id, name: user.name, email: user.email, createdAt: user.createdAt },
  });
};

export const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) throw new HttpError(400, 'Name, email and password are required');
  if (password.length < 6) throw new HttpError(400, 'Password must be at least 6 characters');
  const user = await User.create({ name, email, password });
  send(res, 201, user);
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.matchPassword(password || ''))) throw new HttpError(401, 'Invalid email or password');
  send(res, 200, user);
});

export const me = (req, res) => {
  const { _id, name, email, createdAt } = req.user;
  res.json({ user: { id: _id, name, email, createdAt } });
};

export const logout = (_req, res) => {
  res.clearCookie('access_token', {
    httpOnly: true,
    secure: env.nodeEnv === 'production',
    sameSite: env.cookieSameSite,
  });
  res.json({ message: 'Logged out' });
};

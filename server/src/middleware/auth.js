import User from '../models/User.js';
import { verifyToken } from '../utils/token.js';
import { HttpError } from '../utils/httpError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getCookieToken = (cookieHeader = '') => {
  const cookies = cookieHeader.split(';').map((item) => item.trim());
  const match = cookies.find((item) => item.startsWith('access_token='));
  return match ? decodeURIComponent(match.slice(match.indexOf('=') + 1)) : null;
};

export const protect = asyncHandler(async (req, _res, next) => {
  const header = req.headers.authorization || '';
  const bearerToken = header.startsWith('Bearer ') ? header.split(' ')[1] : null;
  const token = req.cookies?.access_token || bearerToken || getCookieToken(req.headers.cookie);
  if (!token) throw new HttpError(401, 'Not authenticated');

  let decoded;
  try {
    decoded = verifyToken(token);
  } catch {
    throw new HttpError(401, 'Invalid or expired token');
  }
  const user = await User.findById(decoded.id);
  if (!user) throw new HttpError(401, 'User no longer exists');
  req.user = user;
  next();
});

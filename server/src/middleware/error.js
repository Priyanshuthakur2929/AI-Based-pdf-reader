export const notFound = (req, _res, next) => {
  const err = new Error(`Route not found: ${req.originalUrl}`);
  err.status = 404;
  next(err);
};

// eslint-disable-next-line no-unused-vars
export const errorHandler = (err, _req, res, _next) => {
  let status = err.status || 500;
  let message = err.message || 'Server error';
  if (err.code === 11000) { status = 409; message = 'Email already registered'; }
  if (err.code === 'LIMIT_FILE_SIZE') { status = 413; message = 'File too large (max 20MB)'; }
  if (err.name === 'ValidationError') status = 400;
  if (status === 500) console.error(err);
  res.status(status).json({ message });
};

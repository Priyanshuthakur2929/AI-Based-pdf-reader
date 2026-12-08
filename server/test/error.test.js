import test from 'node:test';
import assert from 'node:assert/strict';
import { HttpError } from '../src/utils/httpError.js';
import { asyncHandler } from '../src/utils/asyncHandler.js';
import { errorHandler, notFound } from '../src/middleware/error.js';

test('HttpError preserves status and message', () => {
  const error = new HttpError(404, 'Not found');
  assert.equal(error.status, 404);
  assert.equal(error.message, 'Not found');
});

test('asyncHandler forwards rejected promises to next', async () => {
  const failure = new HttpError(401, 'Unauthorized');
  const handler = asyncHandler(async () => {
    throw failure;
  });
  let forwarded;
  await handler({}, {}, (error) => {
    forwarded = error;
  });
  assert.equal(forwarded, failure);
});

test('notFound creates a 404 error', () => {
  let forwarded;
  notFound({ originalUrl: '/missing' }, {}, (error) => {
    forwarded = error;
  });
  assert.equal(forwarded.status, 404);
  assert.equal(forwarded.message, 'Route not found: /missing');
});

test('errorHandler maps validation and file-size errors', () => {
  const cases = [
    { input: { name: 'ValidationError', message: 'Invalid field' }, status: 400, message: 'Invalid field' },
    { input: { code: 'LIMIT_FILE_SIZE', message: 'Too large' }, status: 413, message: 'File too large (max 20MB)' },
  ];

  for (const { input, status, message } of cases) {
    let responseStatus;
    let body;
    const res = {
      status(value) {
        responseStatus = value;
        return this;
      },
      json(value) {
        body = value;
        return this;
      },
    };
    errorHandler(input, {}, res, () => {});
    assert.equal(responseStatus, status);
    assert.equal(body.message, message);
  }
});

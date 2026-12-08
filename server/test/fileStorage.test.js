import test from 'node:test';
import assert from 'node:assert/strict';
import { deletePdfFile, openPdfFile } from '../src/services/fileStorageService.js';

test('GridFS operations reject invalid stored file identifiers', () => {
  assert.throws(() => openPdfFile('not-an-object-id'), /Invalid stored PDF identifier/);
  assert.throws(() => deletePdfFile('not-an-object-id'), /Invalid stored PDF identifier/);
});

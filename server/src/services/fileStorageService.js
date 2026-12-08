import mongoose from 'mongoose';

const getBucket = () => {
  const database = mongoose.connection.db;
  if (!database) throw new Error('MongoDB must be connected before accessing PDF storage');
  return new mongoose.mongo.GridFSBucket(database, { bucketName: 'pdfs' });
};

export const storePdfFile = (buffer, originalName) =>
  new Promise((resolve, reject) => {
    const upload = getBucket().openUploadStream(originalName, {
      contentType: 'application/pdf',
    });
    upload.once('error', reject);
    upload.once('finish', () => resolve(upload.id.toString()));
    upload.end(buffer);
  });

export const openPdfFile = (fileId) => {
  if (!mongoose.mongo.ObjectId.isValid(fileId)) throw new Error('Invalid stored PDF identifier');
  return getBucket().openDownloadStream(new mongoose.mongo.ObjectId(fileId));
};

export const deletePdfFile = (fileId) => {
  if (!mongoose.mongo.ObjectId.isValid(fileId)) throw new Error('Invalid stored PDF identifier');
  return getBucket().delete(new mongoose.mongo.ObjectId(fileId));
};

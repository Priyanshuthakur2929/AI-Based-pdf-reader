import { Pinecone } from '@pinecone-database/pinecone';
import { env } from '../config/env.js';

const pinecone = new Pinecone({ apiKey: env.pinecone.apiKey });
const index = pinecone.index(env.pinecone.index);

export const vectorId = (pdfId, i) => `${pdfId}#${i}`;

export const upsertVectors = async (vectors) => {
  if (!Array.isArray(vectors) || !vectors.length) return;
  await index.upsert(
    vectors.map(({ id, values, metadata }) => ({
      id,
      values,
      metadata,
    }))
  );
};

export const queryVectors = async ({ vector, userId, pdfIds, topK = 6 }) => {
  const selectedPdfIds = pdfIds.map(String);
  const response = await index.query({
    vector,
    topK,
    includeMetadata: true,
    filter: {
      userId: { $eq: String(userId) },
      pdfId: { $in: selectedPdfIds },
    },
  });

  return (response.matches || []).map((match) => ({
    id: match.id,
    score: match.score,
    metadata: match.metadata,
  }));
};

export const deletePdfVectors = (pdfId) =>
  index.deleteMany({
    pdfId: { $eq: String(pdfId) },
  });

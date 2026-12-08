import { embeddings } from '../config/aiProvider.js';

const BATCH = 64;

export const embedTexts = async (texts) => {
  const out = [];
  for (let i = 0; i < texts.length; i += BATCH) {
    out.push(...(await embeddings.embedDocuments(texts.slice(i, i + BATCH))));
  }
  return out;
};

export const embedQuery = (q) => embeddings.embedQuery(q);

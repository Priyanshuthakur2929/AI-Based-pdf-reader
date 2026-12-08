import fs from 'fs/promises';
import { extractPages } from './extractService.js';
import { chunkPages } from './chunkService.js';
import { embedTexts } from './embeddingService.js';
import { upsertVectors, vectorId } from './vectorService.js';

/** Upload pipeline: extract -> chunk -> embed -> store vectors in Pinecone. */
export const ingestPdf = async (pdf, filePath) => {
  const buffer = await fs.readFile(filePath);

  const pages = await extractPages(buffer);
  if (!pages.length) throw new Error('No extractable text found (scanned PDF?)');

  const chunks = await chunkPages(pages);
  const vectors = await embedTexts(chunks.map((c) => c.text));

  await upsertVectors(
    chunks.map((c, i) => ({
      id: vectorId(pdf._id, i),
      values: vectors[i],
      metadata: {
        userId: String(pdf.userId),
        pdfId: String(pdf._id),
        fileName: pdf.originalName,
        page: c.page,
        paragraph: c.paragraph,
        text: c.text,
      },
    }))
  );

  pdf.pages = pages;
  pdf.pageCount = pages.length;
  pdf.chunkCount = chunks.length;
  pdf.status = 'ready';
  await pdf.save();
};

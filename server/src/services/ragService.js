import { embedQuery } from './embeddingService.js';
import { queryVectors } from './vectorService.js';
import { generateAnswer } from './llmService.js';

/** Retrieve relevant chunks across the selected PDFs and generate a grounded answer. */
export const askPdfs = async ({ question, userId, pdfIds, history }) => {
  const vector = await embedQuery(question);
  const matches = await queryVectors({ vector, userId, pdfIds });

  if (!matches.length) {
    return { answer: 'I could not find relevant information in the selected documents.', sources: [] };
  }

  const context = matches
    .map((m, i) => {
      const { fileName, page, paragraph, text } = m.metadata;
      return `[${i + 1}] (${fileName}, Page ${page}, Paragraph ${paragraph})\n${text}`;
    })
    .join('\n\n---\n\n');

  const answer = await generateAnswer({ question, context, history });

  const seen = new Set();
  const sources = matches
    .map((m) => ({
      pdfId: m.metadata.pdfId,
      fileName: m.metadata.fileName,
      page: m.metadata.page,
      paragraph: m.metadata.paragraph,
      snippet: String(m.metadata.text).slice(0, 220),
    }))
    .filter((s) => {
      const key = `${s.pdfId}-${s.page}-${s.paragraph}`;
      return seen.has(key) ? false : seen.add(key);
    });

  return { answer, sources };
};

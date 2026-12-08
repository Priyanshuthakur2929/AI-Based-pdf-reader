import { RecursiveCharacterTextSplitter } from '@langchain/textsplitters';

const splitter = new RecursiveCharacterTextSplitter({
  chunkSize: 1000,
  chunkOverlap: 150,
  separators: ['\n\n', '\n', '. ', ' ', ''],
});

/** Returns [{ text, page, paragraph }] — paragraph = chunk position within the page. */
export const chunkPages = async (pages) => {
  const chunks = [];
  for (const { page, text } of pages) {
    const parts = await splitter.splitText(text);
    parts.forEach((part, i) => chunks.push({ text: part, page, paragraph: i + 1 }));
  }
  return chunks;
};

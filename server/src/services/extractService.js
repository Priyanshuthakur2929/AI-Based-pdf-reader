import pdfParse from 'pdf-parse/lib/pdf-parse.js';

/** Returns [{ page, text }] with paragraph breaks preserved as blank lines. */
export const extractPages = async (buffer) => {
  const pages = [];

  await pdfParse(buffer, {
    pagerender: async (pageData) => {
      const content = await pageData.getTextContent();
      let lastY;
      let text = '';
      for (const item of content.items) {
        const y = item.transform[5];
        if (lastY === undefined || Math.abs(lastY - y) < 2) text += item.str;
        else text += (Math.abs(lastY - y) > 18 ? '\n\n' : '\n') + item.str;
        lastY = y;
      }
      pages.push({ page: pageData.pageIndex + 1, text: text.trim() });
      return text;
    },
  });

  return pages.filter((p) => p.text.length > 0);
};

import api from './axios';

export const fetchPdfs = () => api.get('/pdfs').then((r) => r.data.pdfs);

export const uploadPdf = (file, onProgress) => {
  const form = new FormData();
  form.append('file', file);
  return api
    .post('/pdfs', form, {
      onUploadProgress: (e) => e.total && onProgress?.(Math.round((e.loaded / e.total) * 100)),
    })
    .then((r) => r.data.pdf);
};

export const deletePdf = (id) => api.delete(`/pdfs/${id}`);

/** Fetches the PDF with auth header and returns a blob URL for the viewer. */
export const fetchPdfBlobUrl = async (id) => {
  const res = await api.get(`/pdfs/${id}/file`, { responseType: 'blob' });
  return URL.createObjectURL(res.data);
};

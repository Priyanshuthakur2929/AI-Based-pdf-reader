import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { deletePdf, fetchPdfs, uploadPdf } from '../api/pdfApi';
import { errorMessage } from '../api/axios';
import { useAuth } from './AuthContext';

const PdfContext = createContext(null);

export function PdfProvider({ children }) {
  const { user } = useAuth();
  const [pdfs, setPdfs] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);
  const [uploads, setUploads] = useState([]); // [{ id, name, progress, processing }]

  useEffect(() => {
    if (!user) return;
    fetchPdfs()
      .then((list) => {
        setPdfs(list);
        setSelectedIds(list.filter((p) => p.status === 'ready').map((p) => p._id));
      })
      .catch((e) => toast.error(errorMessage(e)));
  }, [user]);

  const patchUpload = (id, patch) => setUploads((u) => u.map((x) => (x.id === id ? { ...x, ...patch } : x)));

  const upload = useCallback(async (files) => {
    for (const file of files) {
      if (file.type !== 'application/pdf') {
        toast.error(`${file.name} is not a PDF`);
        continue;
      }
      const id = `${file.name}-${Date.now()}`;
      setUploads((u) => [...u, { id, name: file.name, progress: 0, processing: false }]);
      try {
        const pdf = await uploadPdf(file, (p) => patchUpload(id, { progress: p, processing: p === 100 }));
        setPdfs((list) => [pdf, ...list]);
        setSelectedIds((ids) => [...ids, pdf._id]);
        toast.success(`${file.name} is ready`);
      } catch (e) {
        toast.error(errorMessage(e));
        try {
          setPdfs(await fetchPdfs());
        } catch (refreshError) {
          toast.error(`Could not refresh the PDF list: ${errorMessage(refreshError)}`);
        }
      } finally {
        setUploads((u) => u.filter((x) => x.id !== id));
      }
    }
  }, []);

  const remove = useCallback(async (id) => {
    try {
      await deletePdf(id);
      setPdfs((l) => l.filter((p) => p._id !== id));
      setSelectedIds((s) => s.filter((x) => x !== id));
    } catch (e) {
      toast.error(errorMessage(e));
    }
  }, []);

  const toggle = useCallback(
    (id) => setSelectedIds((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id])),
    []
  );

  const value = useMemo(
    () => ({ pdfs, selectedIds, uploads, upload, remove, toggle }),
    [pdfs, selectedIds, uploads, upload, remove, toggle]
  );
  return <PdfContext.Provider value={value}>{children}</PdfContext.Provider>;
}

export const usePdfs = () => useContext(PdfContext);

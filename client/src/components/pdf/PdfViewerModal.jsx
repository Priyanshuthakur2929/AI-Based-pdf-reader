import { useEffect, useState } from 'react';
import { Viewer, Worker } from '@react-pdf-viewer/core';
import '@react-pdf-viewer/core/lib/styles/index.css';
import { fetchPdfBlobUrl } from '../../api/pdfApi';
import { errorMessage } from '../../api/axios';
import toast from 'react-hot-toast';
import Spinner from '../common/Spinner';

const WORKER_URL = 'https://unpkg.com/pdfjs-dist@3.4.120/build/pdf.worker.min.js';

/** target = { pdfId, fileName, page } */
export default function PdfViewerModal({ target, onClose }) {
  const [url, setUrl] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    let blobUrl;
    setUrl(null);
    setError(null);

    fetchPdfBlobUrl(target.pdfId)
      .then((url) => {
        if (!active) {
          URL.revokeObjectURL(url);
          return;
        }
        blobUrl = url;
        setUrl(url);
      })
      .catch((err) => {
        if (!active) return;
        const message = errorMessage(err);
        setError(message);
        toast.error(message);
      });

    return () => {
      active = false;
      if (blobUrl) URL.revokeObjectURL(blobUrl);
    };
  }, [target.pdfId]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="flex h-full max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl bg-white">
        <div className="flex items-center justify-between border-b px-4 py-2">
          <p className="truncate text-sm font-medium">{target.fileName} — Page {target.page}</p>
          <button
            type="button"
            aria-label="Close PDF viewer"
            className="text-xl leading-none text-slate-500 hover:text-slate-800"
            onClick={onClose}
          >
            ×
          </button>
        </div>
        <div className="flex-1 overflow-hidden">
          {url ? (
            <Worker workerUrl={WORKER_URL}>
              <Viewer key={`${target.pdfId}-${target.page}`} fileUrl={url} initialPage={target.page - 1} />
            </Worker>
          ) : error ? (
            <div className="flex h-full items-center justify-center p-4 text-center text-sm text-red-600" role="alert">
              Could not load this PDF: {error}
            </div>
          ) : (
            <div className="flex h-full items-center justify-center"><Spinner /></div>
          )}
        </div>
      </div>
    </div>
  );
}

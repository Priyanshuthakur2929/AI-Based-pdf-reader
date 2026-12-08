import { useRef, useState } from 'react';
import { usePdfs } from '../../context/PdfContext';

export default function UploadDropzone() {
  const { upload, uploads } = usePdfs();
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);

  const handleFiles = (fileList) => fileList.length && upload([...fileList]);

  return (
    <div>
      <div
        onClick={() => inputRef.current.click()}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => { e.preventDefault(); setDragging(false); handleFiles(e.dataTransfer.files); }}
        className={`cursor-pointer rounded-xl border-2 border-dashed p-6 text-center text-sm transition ${
          dragging ? 'border-indigo-500 bg-indigo-50' : 'border-slate-300 hover:bg-slate-50'
        }`}
      >
        <p className="font-medium">Drag & drop PDFs here</p>
        <p className="text-xs text-slate-500">or click to browse (max 20MB each)</p>
        <input ref={inputRef} type="file" accept="application/pdf" multiple hidden
          onChange={(e) => { handleFiles(e.target.files); e.target.value = ''; }} />
      </div>

      {uploads.map((u) => (
        <div key={u.id} className="mt-3 text-xs">
          <div className="mb-1 flex justify-between">
            <span className="truncate">{u.name}</span>
            <span>{u.processing ? 'Processing…' : `${u.progress}%`}</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded bg-slate-200">
            <div
              className={`h-full bg-indigo-600 transition-all ${u.processing ? 'animate-pulse' : ''}`}
              style={{ width: `${u.progress}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

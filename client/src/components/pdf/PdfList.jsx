import { usePdfs } from '../../context/PdfContext';
import PdfItem from './PdfItem';

export default function PdfList({ onView }) {
  const { pdfs, selectedIds, toggle, remove } = usePdfs();

  if (!pdfs.length) return <p className="text-center text-xs text-slate-400">No PDFs yet. Upload one to begin.</p>;

  return (
    <div>
      <p className="mb-2 text-xs font-semibold uppercase text-slate-500">
        Your PDFs ({selectedIds.length} selected for chat)
      </p>
      <ul className="space-y-2">
        {pdfs.map((p) => (
          <PdfItem key={p._id} pdf={p} selected={selectedIds.includes(p._id)}
            onToggle={toggle} onView={(pdf) => onView({ pdfId: pdf._id, fileName: pdf.originalName, page: 1 })} onDelete={remove} />
        ))}
      </ul>
    </div>
  );
}

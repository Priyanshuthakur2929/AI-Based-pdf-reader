const formatSize = (b) => (b > 1048576 ? `${(b / 1048576).toFixed(1)} MB` : `${Math.ceil(b / 1024)} KB`);

export default function PdfItem({ pdf, selected, onToggle, onView, onDelete }) {
  const ready = pdf.status === 'ready';
  return (
    <li className="flex items-center gap-2 rounded-lg border bg-white p-2 text-sm">
      <input type="checkbox" checked={selected} disabled={!ready} onChange={() => onToggle(pdf._id)} />
      <div className="min-w-0 flex-1">
        <p className="truncate font-medium" title={pdf.originalName}>{pdf.originalName}</p>
        <p className="text-xs text-slate-500">
          {formatSize(pdf.fileSize)}
          {ready ? ` · ${pdf.pageCount} pages` : ` · ${pdf.status}`}
        </p>
        {pdf.status === 'failed' && pdf.error && (
          <p className="truncate text-xs text-red-600" title={pdf.error}>{pdf.error}</p>
        )}
      </div>
      {ready && <button className="text-xs text-indigo-600 hover:underline" onClick={() => onView(pdf)}>View</button>}
      <button className="text-xs text-red-500 hover:underline" onClick={() => onDelete(pdf._id)}>Delete</button>
    </li>
  );
}

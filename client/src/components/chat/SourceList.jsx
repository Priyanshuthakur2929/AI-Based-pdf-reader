export default function SourceList({ sources, onView }) {
  if (!sources?.length) return null;
  return (
    <div className="mt-3 border-t pt-2">
      <p className="mb-1 text-xs font-semibold uppercase text-slate-500">Sources</p>
      <ul className="space-y-2">
        {sources.map((s) => (
          <li key={`${s.pdfId}-${s.page}-${s.paragraph}`} className="rounded-lg bg-slate-50 p-2 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="font-medium">
                {s.fileName} · Page {s.page} · Paragraph {s.paragraph}
              </span>
              <button className="shrink-0 rounded bg-indigo-600 px-2 py-1 text-white hover:bg-indigo-700"
                onClick={() => onView({ pdfId: s.pdfId, fileName: s.fileName, page: s.page })}>
                View Source
              </button>
            </div>
            <p className="mt-1 line-clamp-2 text-slate-500">{s.snippet}…</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

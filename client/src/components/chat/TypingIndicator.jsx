export default function TypingIndicator() {
  return (
    <div className="flex w-fit gap-1 rounded-2xl bg-white px-4 py-3 shadow-sm">
      {[0, 150, 300].map((d) => (
        <span key={d} className="h-2 w-2 animate-bounce rounded-full bg-slate-400" style={{ animationDelay: `${d}ms` }} />
      ))}
    </div>
  );
}

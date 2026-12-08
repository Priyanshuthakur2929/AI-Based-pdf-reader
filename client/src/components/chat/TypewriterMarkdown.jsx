import { useEffect, useState } from 'react';
import MarkdownContent from './MarkdownContent';

/** Reveals text progressively, then calls onDone so sources can appear. */
export default function TypewriterMarkdown({ text, onDone }) {
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (shown >= text.length) return onDone?.();
    const step = Math.max(2, Math.ceil(text.length / 200));
    const t = setTimeout(() => setShown((s) => Math.min(s + step, text.length)), 15);
    return () => clearTimeout(t);
  }, [shown, text, onDone]);

  return (
    <div className={shown < text.length ? 'caret' : ''}>
      <MarkdownContent text={text.slice(0, shown)} />
    </div>
  );
}

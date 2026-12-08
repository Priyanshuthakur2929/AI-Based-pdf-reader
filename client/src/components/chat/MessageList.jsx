import { useEffect, useRef } from 'react';
import MessageBubble from './MessageBubble';
import TypingIndicator from './TypingIndicator';

export default function MessageList({ messages, sending, onViewSource }) {
  const endRef = useRef(null);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, sending]);

  return (
    <div className="flex-1 space-y-4 overflow-y-auto p-4">
      {!messages.length && (
        <div className="mt-20 text-center text-slate-400">
          <p className="text-4xl">💬</p>
          <p className="mt-2 text-sm">Select your PDFs and ask a question.</p>
        </div>
      )}
      {messages.map((m) => <MessageBubble key={m.id} message={m} onViewSource={onViewSource} />)}
      {sending && <TypingIndicator />}
      <div ref={endRef} />
    </div>
  );
}

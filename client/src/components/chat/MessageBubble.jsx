import { useState } from 'react';
import MarkdownContent from './MarkdownContent';
import TypewriterMarkdown from './TypewriterMarkdown';
import SourceList from './SourceList';

export default function MessageBubble({ message, onViewSource }) {
  const isUser = message.role === 'user';
  const [done, setDone] = useState(!message.animate);

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[85%] rounded-2xl px-4 py-2 shadow-sm ${
          isUser ? 'bg-indigo-600 text-white' : message.error ? 'bg-red-50 text-red-700' : 'bg-white'
        }`}
      >
        {isUser ? (
          <p className="whitespace-pre-wrap text-sm">{message.content}</p>
        ) : message.animate ? (
          <TypewriterMarkdown text={message.content} onDone={() => setDone(true)} />
        ) : (
          <MarkdownContent text={message.content} />
        )}
        {!isUser && done && <SourceList sources={message.sources} onView={onViewSource} />}
      </div>
    </div>
  );
}

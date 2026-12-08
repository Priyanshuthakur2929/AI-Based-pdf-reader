import { useChat } from '../../context/ChatContext';
import { usePdfs } from '../../context/PdfContext';
import MessageList from './MessageList';
import ChatInput from './ChatInput';
import Button from '../common/Button';

export default function ChatWindow({ onViewSource }) {
  const { messages, sending, send, reset } = useChat();
  const { selectedIds } = usePdfs();

  return (
    <section className="flex h-full min-h-0 flex-1 flex-col">
      <div className="flex items-center justify-between border-b bg-white px-4 py-2">
        <p className="text-sm text-slate-500">Searching {selectedIds.length} PDF(s)</p>
        <Button variant="ghost" onClick={reset} disabled={!messages.length}>New chat</Button>
      </div>
      <MessageList messages={messages} sending={sending} onViewSource={onViewSource} />
      <ChatInput onSend={send} disabled={sending || !selectedIds.length} />
    </section>
  );
}

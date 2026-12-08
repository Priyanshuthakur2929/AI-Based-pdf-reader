import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { askQuestion } from '../api/chatApi';
import { errorMessage } from '../api/axios';
import { usePdfs } from './PdfContext';

const ChatContext = createContext(null);

export function ChatProvider({ children }) {
  const { selectedIds } = usePdfs();
  const [messages, setMessages] = useState([]);
  const [chatId, setChatId] = useState(null);
  const [sending, setSending] = useState(false);

  const send = useCallback(
    async (question) => {
      setMessages((m) => [...m, { id: crypto.randomUUID(), role: 'user', content: question }]);
      setSending(true);
      try {
        const data = await askQuestion({ question, pdfIds: selectedIds, chatId });
        setChatId(data.chatId);
        setMessages((m) => [
          ...m,
          { id: crypto.randomUUID(), role: 'assistant', content: data.answer, sources: data.sources, animate: true },
        ]);
      } catch (e) {
        setMessages((m) => [
          ...m,
          { id: crypto.randomUUID(), role: 'assistant', content: `⚠️ ${errorMessage(e)}`, error: true },
        ]);
      } finally {
        setSending(false);
      }
    },
    [selectedIds, chatId]
  );

  const reset = useCallback(() => {
    setMessages([]);
    setChatId(null);
  }, []);

  const value = useMemo(() => ({ messages, sending, send, reset }), [messages, sending, send, reset]);
  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}

export const useChat = () => useContext(ChatContext);

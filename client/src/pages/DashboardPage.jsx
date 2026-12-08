import { useState } from 'react';
import Navbar from '../components/layout/Navbar';
import UploadDropzone from '../components/pdf/UploadDropzone';
import PdfList from '../components/pdf/PdfList';
import PdfViewerModal from '../components/pdf/PdfViewerModal';
import ChatWindow from '../components/chat/ChatWindow';
import { PdfProvider } from '../context/PdfContext';
import { ChatProvider } from '../context/ChatContext';

export default function DashboardPage() {
  const [viewTarget, setViewTarget] = useState(null);

  return (
    <PdfProvider>
      <ChatProvider>
        <div className="flex h-screen flex-col">
          <Navbar />
          <main className="flex min-h-0 flex-1 flex-col md:flex-row">
            <aside className="w-full space-y-4 overflow-y-auto border-b bg-slate-100 p-4 md:w-80 md:border-b-0 md:border-r">
              <UploadDropzone />
              <PdfList onView={setViewTarget} />
            </aside>
            <ChatWindow onViewSource={setViewTarget} />
          </main>
          {viewTarget && <PdfViewerModal target={viewTarget} onClose={() => setViewTarget(null)} />}
        </div>
      </ChatProvider>
    </PdfProvider>
  );
}

'use client';

import React, { useState } from 'react';
import ChatPanel from '@/components/ChatPanel';
import Website from '@/components/Website';
import SectionModal from '@/components/SectionModal';

export default function Home() {
  const [isPanelHidden, setIsPanelHidden] = useState(false);
  const [websiteContent, setWebsiteContent] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState<{
    title: string;
    content: React.ReactNode;
  }>({ title: '', content: null });

  const handleSectionClick = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (!element) return;

    const title = element.querySelector('h1, h2')?.textContent || sectionId.toUpperCase();
    const content = (
      <div
        className="prose prose-lg max-w-none"
        dangerouslySetInnerHTML={{ __html: element.innerHTML }}
      />
    );

    setModalContent({ title, content });
    setModalOpen(true);
  };

  const togglePanel = () => {
    setIsPanelHidden(!isPanelHidden);
  };

  return (
    <div className="min-h-screen bg-gradient-primary overflow-hidden">
      <div className="flex h-screen relative">
        {/* Chat Panel */}
        <ChatPanel
          isHidden={isPanelHidden}
          websiteContent={websiteContent}
          onSectionClick={handleSectionClick}
        />

        {/* Website Content */}
        <Website onContentChange={setWebsiteContent} />

        {/* Toggle Button */}
        <button
          onClick={togglePanel}
          className="fixed top-5 left-5 w-12 h-12 bg-gradient-primary text-white rounded-full flex items-center justify-center text-2xl shadow-lg hover:scale-110 transition-transform z-50"
        >
          {isPanelHidden ? '💬' : '✕'}
        </button>
      </div>

      {/* Section Modal */}
      <SectionModal
        isOpen={modalOpen}
        title={modalContent.title}
        content={modalContent.content}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}

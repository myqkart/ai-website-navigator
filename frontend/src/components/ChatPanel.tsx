'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Message } from '@/types';
import { chatAPI } from '@/lib/api';
import ChatMessage from './ChatMessage';
import TypingIndicator from './TypingIndicator';

interface ChatPanelProps {
  isHidden: boolean;
  websiteContent: string;
  onSectionClick: (sectionId: string) => void;
}

const ChatPanel: React.FC<ChatPanelProps> = ({ isHidden, websiteContent, onSectionClick }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatAreaRef = useRef<HTMLDivElement>(null);

  const quickQuestions = [
    { text: 'What are your pricing plans?', icon: '💰' },
    { text: 'Tell me about your features', icon: '⚡' },
    { text: 'How do I contact you?', icon: '📧' },
    { text: 'Compare your plans', icon: '📊' },
  ];

  useEffect(() => {
    // Scroll to bottom when new messages arrive
    if (chatAreaRef.current) {
      chatAreaRef.current.scrollTop = chatAreaRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const sendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      const response = await chatAPI.sendMessage({
        message: text,
        website_content: websiteContent,
      });

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: response.response,
        sender: 'ai',
        sections: response.sections,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: "I'm having trouble connecting right now. Please make sure the backend server is running and try again.",
        sender: 'ai',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(inputValue);
  };

  const handleQuickQuestion = (question: string) => {
    sendMessage(question);
  };

  return (
    <div
      className={`w-full md:w-[450px] bg-white flex flex-col shadow-xl transition-transform duration-300 ${
        isHidden ? '-translate-x-full' : 'translate-x-0'
      }`}
    >
      {/* Header */}
      <div className="bg-gradient-primary text-white p-5 flex items-center justify-between">
        <h2 className="text-xl font-semibold flex items-center gap-3">
          <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-lg">
            🤖
          </div>
          AI Assistant
        </h2>
        <div className="flex items-center gap-2 text-sm opacity-90">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse-slow"></div>
          <span>Live AI</span>
        </div>
      </div>

      {/* Chat Area */}
      <div
        ref={chatAreaRef}
        className="flex-1 overflow-y-auto p-5 bg-gray-50"
        style={{ maxHeight: 'calc(100vh - 200px)' }}
      >
        {/* Welcome Message */}
        {messages.length === 0 && (
          <div className="bg-gradient-ai text-white p-5 rounded-xl text-center mb-5 animate-fadeIn">
            <h3 className="text-lg font-semibold mb-2">👋 Welcome to Dynamic AI!</h3>
            <p className="text-sm mb-4">
              I'm powered by Claude AI. Ask me anything about this website - I'll
              intelligently analyze the content and answer your questions!
            </p>
            <div className="grid grid-cols-2 gap-2">
              {quickQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleQuickQuestion(q.text)}
                  className="bg-white/20 border border-white/30 hover:bg-white/30 px-3 py-2 rounded-full text-xs transition-all hover:-translate-y-0.5"
                >
                  {q.icon} {q.text.split(' ').slice(0, 2).join(' ')}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Messages */}
        {messages.map((message) => (
          <ChatMessage
            key={message.id}
            message={message}
            onSectionClick={onSectionClick}
          />
        ))}

        {/* Typing Indicator */}
        {isLoading && <TypingIndicator />}
      </div>

      {/* Input Area */}
      <div className="p-5 bg-white border-t border-gray-200">
        <form onSubmit={handleSubmit} className="flex gap-3">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Ask anything about this website..."
            disabled={isLoading}
            className="flex-1 px-4 py-3 text-black border-2 border-gray-200 rounded-full text-sm outline-none focus:border-primary-500 transition-colors disabled:bg-gray-50 disabled:cursor-not-allowed"
          />
          <button
            type="submit"
            disabled={isLoading || !inputValue.trim()}
            className="w-11 h-11 bg-gradient-primary text-white rounded-full flex items-center justify-center hover:scale-105 transition-transform disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            ➤
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatPanel;

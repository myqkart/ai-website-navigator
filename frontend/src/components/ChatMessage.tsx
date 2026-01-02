import React from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Message } from '@/types'

interface ChatMessageProps {
  message: Message
  onSectionClick: (sectionId: string) => void
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message, onSectionClick }) => {
  const isUser = message.sender === 'user'

  const sectionIcons: Record<string, string> = {
    home: '🏠',
    about: '👋',
    features: '⚡',
    pricing: '💰',
    services: '🛠️',
    contact: '📧',
  }

  return (
    <div className="flex gap-3 mb-4 animate-slideIn">
      <div
        className={`w-9 h-9 rounded-full flex items-center justify-center text-lg flex-shrink-0 ${
          isUser ? 'bg-gradient-primary' : 'bg-gradient-ai'
        }`}
      >
        {isUser ? '👤' : '🤖'}
      </div>

      <div className="flex-1">
        <div
          className={`rounded-xl p-3 shadow-sm ${
            isUser ? 'bg-gradient-primary text-white' : 'bg-white text-gray-800'
          }`}
        >
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            // className="prose prose-sm max-w-none whitespace-pre-wrap leading-relaxed"
          >
            {message.text}
          </ReactMarkdown>
        </div>

        {message.sections?.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-3">
            {message.sections.map(section => (
              <button
                key={section}
                onClick={() => onSectionClick(section)}
                className="bg-gradient-primary text-white px-4 py-2 rounded-full text-sm font-medium hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
              >
                {sectionIcons[section] || '📄'} View{' '}
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default ChatMessage

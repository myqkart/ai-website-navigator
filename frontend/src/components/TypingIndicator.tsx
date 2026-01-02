import React from 'react';

const TypingIndicator: React.FC = () => {
  return (
    <div className="flex gap-3 mb-4 animate-slideIn">
      {/* Avatar */}
      <div className="w-9 h-9 rounded-full flex items-center justify-center text-lg flex-shrink-0 bg-gradient-ai">
        🤖
      </div>

      {/* Typing Animation */}
      <div className="flex-1">
        <div className="rounded-xl p-3 bg-white shadow-sm inline-block">
          <div className="flex gap-1">
            <div className="w-2 h-2 bg-primary-500 rounded-full animate-typing"></div>
            <div className="w-2 h-2 bg-primary-500 rounded-full animate-typing" style={{ animationDelay: '0.2s' }}></div>
            <div className="w-2 h-2 bg-primary-500 rounded-full animate-typing" style={{ animationDelay: '0.4s' }}></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TypingIndicator;

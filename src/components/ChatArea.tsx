import React from 'react';
import '../styles/ChatArea.css';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

interface ChatAreaProps {
  messages?: Message[];
  isEmpty?: boolean;
}

export const ChatArea: React.FC<ChatAreaProps> = ({
  messages = [],
  isEmpty = true,
}) => {
  return (
    <div className="chat-area">
      {isEmpty ? (
        <div className="chat-empty-state">
          <h1>What's on the agenda today?</h1>
        </div>
      ) : (
        <div className="messages-container">
          {messages.map((message) => (
            <div key={message.id} className={`message ${message.role}`}>
              <div className="message-content">
                {message.content}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

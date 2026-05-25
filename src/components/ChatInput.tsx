import React, { useState } from 'react';
import { Send, Mic, ImageIcon, Edit3, Globe, Loader } from 'lucide-react';
import '../styles/ChatInput.css';

interface ChatInputProps {
  onSendMessage?: (message: string) => void;
  disabled?: boolean;
}

export const ChatInput: React.FC<ChatInputProps> = ({
  onSendMessage,
  disabled = false,
}) => {
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (input.trim() && onSendMessage && !disabled) {
      onSendMessage(input);
      setInput('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey && !disabled) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="chat-input-section">
      <div className="action-buttons">
        <button className="action-btn" title="Create an image" disabled={disabled}>
          <ImageIcon size={20} />
          <span>Create an image</span>
        </button>
        <button className="action-btn" title="Write or edit" disabled={disabled}>
          <Edit3 size={20} />
          <span>Write or edit</span>
        </button>
        <button className="action-btn" title="Look something up" disabled={disabled}>
          <Globe size={20} />
          <span>Look something up</span>
        </button>
      </div>

      <div className="input-container">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Ask anything"
          rows={1}
          disabled={disabled}
          className="message-input"
        />
        <div className="input-controls">
          <button className="control-btn" title="Record audio" disabled={disabled}>
            <Mic size={20} />
          </button>
          <button
            className="send-btn"
            onClick={handleSend}
            disabled={!input.trim() || disabled}
            title="Send message"
          >
            {disabled ? <Loader size={20} className="spinner" /> : <Send size={20} />}
          </button>
        </div>
      </div>

      <p className="disclaimer">
        Free Research Preview. ChatGPT can make mistakes. Consider checking important information.
      </p>
    </div>
  );
};

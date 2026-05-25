import React, { useState } from 'react';
import { Plus, Search, MessageCircle, LogOut } from 'lucide-react';
import '../styles/Sidebar.css';

interface SidebarProps {
  onNewChat?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onNewChat }) => {
  const [isOpen] = useState(true);

  const chatHistory = [
    'What is React?',
    'TypeScript basics',
    'Building web apps',
    'CSS styling tips',
  ];

  return (
    <div className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
      <div className="sidebar-header">
        <button className="new-chat-btn" onClick={onNewChat} title="New chat">
          <Plus size={20} />
          <span>New chat</span>
        </button>
      </div>

      <div className="sidebar-search">
        <Search size={18} />
        <input type="text" placeholder="Search chats..." />
      </div>

      <div className="sidebar-content">
        <div className="history-section">
          <h3>Recent</h3>
          {chatHistory.map((chat, index) => (
            <button key={index} className="chat-history-item">
              <MessageCircle size={16} />
              <span>{chat}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="sidebar-footer">
        <button className="sidebar-btn" title="Logout">
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

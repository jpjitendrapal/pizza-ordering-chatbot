import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Bot, User, Loader2, Sparkles } from 'lucide-react';

const App = () => {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hello! I am your premium AI assistant. How can I help you today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('http://localhost:3001/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: input }),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch from server');
      }

      const data = await response.json();
      const assistantMessage = {
        role: 'assistant',
        content: data.reply
      };
      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error("Server Error:", error);
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: `Error: ${error.message || "Something went wrong. Is the server running?"}` 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="chat-container">
      <header>
        <div className="logo">
          <Sparkles className="icon-sparkle" />
          <h1>OpenAI Chat</h1>
        </div>
      </header>

      <main className="messages-area">
        <AnimatePresence>
          {messages.map((msg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className={`message-wrapper ${msg.role}`}
            >
              <div className="avatar">
                {msg.role === 'assistant' ? <Bot size={20} /> : <User size={20} />}
              </div>
              <div className="message-content">
                {msg.content}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        <div ref={messagesEndRef} />
      </main>

      <form className="input-area" onSubmit={handleSend}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          disabled={isLoading}
        />
        <button type="submit" disabled={isLoading || !input.trim()}>
          {isLoading ? <Loader2 className="animate-spin" /> : <Send size={20} />}
        </button>
      </form>

      <style jsx>{`
        .chat-container {
          width: 100%;
          max-width: 800px;
          height: 90vh;
          background: var(--glass);
          backdrop-filter: blur(12px);
          border: 1px solid var(--glass-border);
          border-radius: 24px;
          display: flex;
          flex-direction: column;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
          position: relative;
        }

        header {
          padding: 1.5rem 2rem;
          border-bottom: 1px solid var(--glass-border);
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .icon-sparkle {
          color: var(--primary);
          filter: drop-shadow(0 0 8px var(--primary-glow));
        }

        header h1 {
          font-size: 1.25rem;
          font-weight: 600;
          letter-spacing: -0.025em;
        }

        .messages-area {
          flex: 1;
          overflow-y: auto;
          padding: 2rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .message-wrapper {
          display: flex;
          gap: 1rem;
          max-width: 85%;
        }

        .message-wrapper.user {
          align-self: flex-end;
          flex-direction: row-reverse;
        }

        .avatar {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .assistant .avatar {
          background: var(--primary);
          color: white;
          box-shadow: 0 0 15px var(--primary-glow);
        }

        .user .avatar {
          background: var(--surface);
          border: 1px solid var(--glass-border);
          color: var(--text-muted);
        }

        .message-content {
          padding: 0.75rem 1.25rem;
          border-radius: 18px;
          line-height: 1.5;
          font-size: 0.95rem;
        }

        .assistant .message-content {
          background: var(--surface);
          border: 1px solid var(--glass-border);
          border-top-left-radius: 4px;
        }

        .user .message-content {
          background: var(--primary);
          color: white;
          border-top-right-radius: 4px;
        }

        .input-area {
          padding: 1.5rem 2rem;
          background: rgba(15, 23, 42, 0.5);
          border-top: 1px solid var(--glass-border);
          display: flex;
          gap: 1rem;
          border-bottom-left-radius: 24px;
          border-bottom-right-radius: 24px;
        }

        input {
          flex: 1;
          background: var(--surface);
          border: 1px solid var(--glass-border);
          border-radius: 12px;
          padding: 0.75rem 1.25rem;
          color: var(--text);
          font-family: inherit;
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
        }

        input:focus {
          border-color: var(--primary);
          box-shadow: 0 0 0 3px var(--primary-glow);
        }

        button[type="submit"] {
          background: var(--primary);
          color: white;
          border: none;
          border-radius: 12px;
          width: 48px;
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: transform 0.2s, background 0.2s;
        }

        button[type="submit"]:hover:not(:disabled) {
          transform: translateY(-2px);
          filter: brightness(1.1);
        }

        button[type="submit"]:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .animate-spin {
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default App;

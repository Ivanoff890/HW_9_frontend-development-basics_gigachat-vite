import React, { useState, useCallback, useMemo } from 'react';
import { sendMessageToGigaChat } from '../services/gigachat';

interface Message {
  id: number;
  text: string;
  isUser: boolean;
}

const ChatPage: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSend = useCallback(async () => {
    if (!input.trim() || loading) return;

    const userMessage: Message = {
      id: Date.now(),
      text: input,
      isUser: true
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);
    setError(null);

    try {
      const response = await sendMessageToGigaChat(input);
      const botMessage: Message = {
        id: Date.now() + 1,
        text: response,
        isUser: false
      };
      setMessages(prev => [...prev, botMessage]);
    } catch (err) {
      setError('Не удалось отправить сообщение. Попробуйте снова.');
    } finally {
      setLoading(false);
    }
  }, [input, loading]);

  // Мемоизация списка сообщений (оптимизация)
  const messageList = useMemo(() => {
    return messages.map(msg => (
      <div
        key={msg.id}
        style={{
          padding: '10px',
          margin: '5px',
          backgroundColor: msg.isUser ? '#007bff' : '#e9ecef',
          color: msg.isUser ? 'white' : 'black',
          borderRadius: '10px',
          textAlign: msg.isUser ? 'right' : 'left'
        }}
      >
        {msg.text}
      </div>
    ));
  }, [messages]);

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <h1>Чат с GigaChat</h1>

      <div style={{
        height: '500px',
        overflowY: 'auto',
        border: '1px solid #ccc',
        borderRadius: '8px',
        padding: '10px',
        marginBottom: '20px'
      }}>
        {messageList}
        {loading && <p>Печатает...</p>}
      </div>

      {error && (
        <div style={{ color: 'red', marginBottom: '10px' }}>
          {error}
        </div>
      )}

      <div style={{ display: 'flex', gap: '10px' }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Введите сообщение..."
          style={{
            flex: 1,
            padding: '10px',
            borderRadius: '8px',
            border: '1px solid #ccc'
          }}
        />
        <button
          onClick={handleSend}
          disabled={loading}
          style={{
            padding: '10px 20px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: loading ? 'not-allowed' : 'pointer'
          }}
        >
          Отправить
        </button>
      </div>
    </div>
  );
};

console.log('API URL:', import.meta.env.VITE_GIGACHAT_API_URL);
console.log('API Key exists:', !!import.meta.env.VITE_GIGACHAT_API_KEY);
export default ChatPage;
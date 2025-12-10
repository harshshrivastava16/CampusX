import React, { useState, useEffect, useRef } from 'react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { useUser } from '../contexts/UserContext';
import { chatAPI } from '../services/api';

const ChatPage = () => {
  const { user } = useUser();
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    fetchMessages();
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const fetchMessages = async () => {
    try {
      const response = await chatAPI.getGlobalMessages();
      setMessages(response.data);
    } catch (error) {
      console.error('Error fetching messages:', error);
    } finally {
      setLoading(false);
    }
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    setSending(true);
    try {
      const messageData = {
        message: newMessage.trim(),
      };
      await chatAPI.sendGlobalMessage(messageData);
      setNewMessage('');
      fetchMessages(); // Refresh messages
    } catch (error) {
      console.error('Error sending message:', error);
    } finally {
      setSending(false);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  if (loading) {
    return (
      <div className="flex h-screen bg-sand-fade items-center justify-center">
        <div className="text-gray-600">Loading global chat...</div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-sand-fade">
      {/* Chat main */}
      <main className="flex-1 flex flex-col">
        {/* Chat header */}
        <div className="p-4 bg-white border-b border-gray-200">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center">
              <span className="text-white font-semibold">🌐</span>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Global Chat</h3>
              <p className="text-sm text-gray-500">Chat with all users on the platform</p>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50">
          {messages.length === 0 ? (
            <div className="text-center text-gray-500 mt-20">
              <div className="text-6xl mb-4">💬</div>
              <h3 className="text-xl font-semibold mb-2">Welcome to Global Chat!</h3>
              <p>Be the first to send a message and start the conversation.</p>
            </div>
          ) : (
            messages.map((msg) => (
              <div
                key={msg._id}
                className={`flex items-end gap-3 ${
                  msg.sender._id === user._id ? 'justify-end' : ''
                }`}
              >
                {msg.sender._id !== user._id && (
                  <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center">
                    <span className="text-gray-600 font-semibold text-sm">
                      {msg.sender.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                )}
                <div className={`max-w-md ${msg.sender._id === user._id ? 'text-right' : ''}`}>
                  {msg.sender._id !== user._id && (
                    <div className="text-xs text-gray-500 mb-1">
                      {msg.sender.name}
                    </div>
                  )}
                  <div
                    className={`p-3 rounded-lg shadow-sm ${
                      msg.sender._id === user._id
                        ? 'bg-green-600 text-white rounded-br-none'
                        : 'bg-white rounded-bl-none'
                    }`}
                  >
                    <p className="text-sm">{msg.message}</p>
                  </div>
                  <span className="text-xs text-gray-400 mt-1 block">
                    {formatTime(msg.timestamp)}
                  </span>
                </div>
                {msg.sender._id === user._id && (
                  <div className="w-8 h-8 rounded-full bg-green-600 flex items-center justify-center">
                    <span className="text-white font-semibold text-sm">
                      {user.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                )}
              </div>
            ))
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Message input */}
        <footer className="p-4 bg-white border-t border-gray-200">
          <form onSubmit={sendMessage} className="flex items-center gap-4">
            <Input
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              className="flex-1 bg-gray-100 rounded-lg px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-600 transition"
              placeholder="Type a message to everyone..."
              disabled={sending}
            />
            <Button
              type="submit"
              disabled={!newMessage.trim() || sending}
              className="px-6 py-3 rounded-lg bg-green-600 text-white font-bold hover:bg-green-700 transition disabled:opacity-50"
            >
              {sending ? 'Sending...' : 'Send'}
            </Button>
          </form>
        </footer>
      </main>
    </div>
  );
};

export default ChatPage;

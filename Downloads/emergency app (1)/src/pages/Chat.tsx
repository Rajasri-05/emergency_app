import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Send, ArrowLeft, MoreVertical, Phone, Info, MessageSquare, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import { useAppContext } from '../context/AppContext';

export function Chat() {
  const { userId } = useParams<{ userId: string }>();
  const { user, messages, sendMessage, markMessagesAsRead, allUsers, mockHelpers } = useAppContext();
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const otherUser = allUsers.find(u => u.id === userId) || mockHelpers.find(h => h.id === userId);
  
  const conversation = messages.filter(m => 
    (m.senderId === user?.id && m.receiverId === userId) || 
    (m.senderId === userId && m.receiverId === user?.id)
  ).sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());

  useEffect(() => {
    if (userId) {
      markMessagesAsRead(userId);
    }
    scrollToBottom();
  }, [userId, messages.length]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputText.trim() && userId) {
      sendMessage(userId, inputText.trim());
      setInputText('');
    }
  };

  if (!user) {
    return <div className="p-10 text-center">Please login to chat.</div>;
  }

  if (!otherUser) {
    return <div className="p-10 text-center">User not found.</div>;
  }

  return (
    <div className="flex flex-col h-[calc(100vh-120px)] bg-gray-50 no-select">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-8 border-b border-gray-100 flex items-center gap-6 sticky top-0 z-20 shadow-sm rounded-b-[48px]">
        <button 
          onClick={() => navigate(-1)} 
          className="w-14 h-14 bg-gray-50 rounded-[20px] flex items-center justify-center text-gray-900 shadow-sm border border-gray-100 hover:bg-gray-100 transition-all active:scale-90"
        >
          <ArrowLeft className="w-7 h-7" />
        </button>
        <div className="flex-1 flex items-center gap-5">
          <div className="w-16 h-16 rounded-[24px] overflow-hidden bg-red-50 flex items-center justify-center border border-red-100 shadow-inner">
             {otherUser.image ? (
               <img src={otherUser.image} alt={otherUser.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
             ) : (
               <span className="text-red-600 font-black text-2xl uppercase">{otherUser.name.charAt(0)}</span>
             )}
          </div>
          <div>
            <h3 className="text-base font-black text-gray-900 uppercase tracking-tight leading-none mb-2">{otherUser.name}</h3>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
              <p className="text-[10px] text-green-600 font-black uppercase tracking-[0.2em]">Online Now</p>
            </div>
          </div>
        </div>
        <button className="w-14 h-14 bg-gray-50 rounded-[20px] flex items-center justify-center text-gray-400 hover:text-gray-900 transition-all active:scale-90 border border-gray-100">
          <MoreVertical className="w-6 h-6" />
        </button>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-8 space-y-8">
        {conversation.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center opacity-40 space-y-6">
            <div className="w-24 h-24 bg-white rounded-[32px] flex items-center justify-center shadow-inner border border-dashed border-gray-200">
              <MessageSquare className="w-12 h-12 text-gray-300" />
            </div>
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 max-w-[240px] leading-relaxed">No messages yet. Start the conversation!</p>
          </div>
        ) : (
          conversation.map((msg) => (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              key={msg.id} 
              className={`flex ${msg.senderId === user.id ? 'justify-end' : 'justify-start'}`}
            >
              <div 
                className={`max-w-[85%] px-8 py-6 rounded-[32px] text-sm font-bold leading-relaxed shadow-sm ${
                  msg.senderId === user.id 
                    ? 'bg-red-600 text-white rounded-tr-none shadow-red-600/20' 
                    : 'bg-white text-gray-900 rounded-tl-none border border-gray-100 shadow-inner'
                }`}
              >
                <p className="uppercase tracking-tight">{msg.text}</p>
                <div className={`flex items-center gap-2 mt-3 opacity-50 ${msg.senderId === user.id ? 'justify-end' : 'justify-start'}`}>
                  <Clock className="w-3 h-3" />
                  <p className="text-[9px] font-black uppercase tracking-widest">
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            </motion.div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="bg-white p-8 border-t border-gray-100 shadow-[0_-10px_40px_rgba(0,0,0,0.03)] rounded-t-[48px]">
        <form onSubmit={handleSend} className="flex items-center gap-4">
          <div className="flex-1 relative">
            <input 
              type="text" 
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Type a message..."
              className="w-full bg-gray-50 border border-gray-100 rounded-[24px] px-8 py-6 text-xs font-black uppercase tracking-tight focus:ring-8 focus:ring-red-600/5 focus:border-red-600/20 transition-all outline-none shadow-inner"
            />
          </div>
          <button 
            type="submit"
            disabled={!inputText.trim()}
            className="w-16 h-16 bg-red-600 text-white rounded-[24px] flex items-center justify-center shadow-2xl shadow-red-600/40 active:scale-90 transition-all disabled:opacity-50 disabled:grayscale disabled:scale-100"
          >
            <Send className="w-7 h-7" />
          </button>
        </form>
      </div>
    </div>
  );
}

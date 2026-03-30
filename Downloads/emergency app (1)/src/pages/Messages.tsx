import React from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { MessageSquare, ChevronRight, User, Search, Clock, ArrowLeft } from 'lucide-react';

export function Messages() {
  const { user, messages, allUsers } = useAppContext();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = React.useState('');

  if (!user) {
    navigate('/login');
    return null;
  }

  // Get all unique users the current user has chatted with
  const chatUserIds = Array.from(new Set(
    messages
      .filter(m => m.senderId === user.id || m.receiverId === user.id)
      .map(m => m.senderId === user.id ? m.receiverId : m.senderId)
  ));

  const conversations = chatUserIds.map(userId => {
    const otherUser = allUsers.find(u => u.id === userId);
    const userMessages = messages.filter(m => 
      (m.senderId === user.id && m.receiverId === userId) ||
      (m.senderId === userId && m.receiverId === user.id)
    );
    const lastMessage = userMessages[userMessages.length - 1];
    const unreadCount = userMessages.filter(m => m.receiverId === user.id && !m.read).length;

    return {
      userId,
      user: otherUser,
      lastMessage,
      unreadCount
    };
  }).sort((a, b) => {
    const timeA = a.lastMessage?.timestamp ? new Date(a.lastMessage.timestamp).getTime() : 0;
    const timeB = b.lastMessage?.timestamp ? new Date(b.lastMessage.timestamp).getTime() : 0;
    return timeB - timeA;
  });

  const filteredConversations = conversations.filter(conv => 
    conv.user?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    conv.lastMessage?.text.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-xl mx-auto px-6 pb-32 pt-12 bg-gray-50 min-h-screen no-select">
      <div className="mb-12 flex items-center gap-6">
        <button 
          onClick={() => navigate(-1)}
          className="w-14 h-14 bg-white rounded-[20px] flex items-center justify-center text-gray-900 shadow-sm border border-gray-100 hover:bg-gray-50 transition-all active:scale-90"
        >
          <ArrowLeft className="w-7 h-7" />
        </button>
        <div>
          <h1 className="text-3xl font-black text-gray-900 uppercase tracking-tighter leading-none mb-1">Messages</h1>
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Your conversations</p>
        </div>
      </div>

      {/* Search */}
      <div className="relative mb-12">
        <div className="absolute left-6 top-1/2 -translate-y-1/2 w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center">
          <Search className="w-5 h-5 text-red-600" />
        </div>
        <input 
          type="text"
          placeholder="Search conversations..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-20 pr-8 py-7 bg-white border border-gray-100 rounded-[32px] focus:border-red-600 outline-none font-black text-xs shadow-sm transition-all uppercase tracking-tight"
        />
      </div>

      <div className="space-y-6">
        {filteredConversations.length > 0 ? (
          filteredConversations.map((conv) => (
            <motion.button
              key={conv.userId}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              onClick={() => navigate(`/chat/${conv.userId}`)}
              className="w-full bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm flex items-center gap-6 hover:border-red-200 transition-all active:scale-[0.98] group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gray-50 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700" />
              
              <div className="relative z-10">
                <div className="w-20 h-20 bg-red-50 text-red-600 rounded-[24px] flex items-center justify-center group-hover:scale-105 transition-transform border border-red-100 overflow-hidden shadow-inner">
                  {conv.user?.image ? (
                    <img src={conv.user.image} alt={conv.user.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  ) : (
                    <User className="w-10 h-10" />
                  )}
                </div>
                {conv.unreadCount > 0 && (
                  <span className="absolute -top-2 -right-2 w-8 h-8 bg-red-600 text-white text-[10px] font-black rounded-full border-4 border-white flex items-center justify-center shadow-xl">
                    {conv.unreadCount}
                  </span>
                )}
              </div>

              <div className="flex-1 text-left min-w-0 relative z-10">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-base font-black text-gray-900 uppercase tracking-tight truncate">
                    {conv.user?.name || 'Unknown User'}
                  </h3>
                  {conv.lastMessage && (
                    <span className="text-[8px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-1.5 bg-gray-50 px-3 py-1.5 rounded-xl border border-gray-100">
                      <Clock className="w-3 h-3" />
                      {new Date(conv.lastMessage.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  )}
                </div>
                <p className={`text-[10px] font-bold truncate uppercase tracking-[0.15em] leading-relaxed ${conv.unreadCount > 0 ? 'text-gray-900' : 'text-gray-400'}`}>
                  {conv.lastMessage?.senderId === user.id ? 'You: ' : ''}
                  {conv.lastMessage?.text || 'No messages yet'}
                </p>
              </div>

              <ChevronRight className="w-6 h-6 text-gray-300 group-hover:text-red-600 group-hover:translate-x-1 transition-all relative z-10" />
            </motion.button>
          ))
        ) : (
          <div className="text-center py-32 bg-white rounded-[56px] border border-dashed border-gray-200 shadow-sm">
            <div className="w-24 h-24 bg-gray-50 rounded-[32px] flex items-center justify-center mx-auto mb-8 shadow-inner">
              <MessageSquare className="w-12 h-12 text-gray-200" />
            </div>
            <h3 className="text-lg font-black text-gray-900 uppercase tracking-tighter">No Messages</h3>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mt-4 max-w-[240px] mx-auto leading-relaxed">Start a conversation with a helper or user</p>
          </div>
        )}
      </div>
    </div>
  );
}

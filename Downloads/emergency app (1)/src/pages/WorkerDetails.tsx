import React, { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { Star, MapPin, ShieldCheck, ChevronLeft, CheckCircle2, MessageSquare, Send, Phone, Info } from 'lucide-react';

export function WorkerDetails() {
  const { id } = useParams();
  const { mockHelpers, user } = useAppContext();
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState<'details' | 'chat'>(location.state?.tab || 'details');
  
  // Chat state
  const [chatMessage, setChatMessage] = useState('');
  const [messages, setMessages] = useState<{ id: string, text: string, sender: 'user' | 'worker', timestamp: Date }[]>([
    { id: '1', text: 'Hello! How can I help you today?', sender: 'worker', timestamp: new Date() }
  ]);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const [isCalling, setIsCalling] = useState(false);

  const helper = mockHelpers.find(h => h.id === id);
  const category = location.state?.category || helper?.role || 'General';

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, activeTab]);

  if (!helper) {
    return (
      <div className="p-8 text-center min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <div className="w-20 h-20 bg-white rounded-3xl shadow-sm flex items-center justify-center mb-6">
          <Info className="w-10 h-10 text-gray-300" />
        </div>
        <h2 className="text-xl font-black uppercase tracking-tighter text-gray-900 mb-2">Expert not found</h2>
        <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-6">The profile you're looking for doesn't exist.</p>
        <button 
          onClick={() => navigate(-1)} 
          className="px-8 py-4 bg-red-600 text-white rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-lg shadow-red-600/20 active:scale-95 transition-all"
        >
          Go Back
        </button>
      </div>
    );
  }

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;

    const newMessage = {
      id: Date.now().toString(),
      text: chatMessage,
      sender: 'user' as const,
      timestamp: new Date()
    };

    setMessages([...messages, newMessage]);
    setChatMessage('');

    // Simulate worker reply
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        text: "I've received your message. I'm available to help. Please send a formal request if you'd like to book me!",
        sender: 'worker',
        timestamp: new Date()
      }]);
    }, 1500);
  };

  const handleCall = () => {
    setIsCalling(true);
    setTimeout(() => setIsCalling(false), 3000);
  };

  const handleRequest = () => {
    const roleToCategory: Record<string, string> = {
      'Plumber': 'Plumbing',
      'Electrician': 'Electrical',
      'Gas Specialist': 'Gas',
      'General Handyman': 'Handyman',
      'Locksmith': 'Locksmith',
      'HVAC Technician': 'HVAC'
    };
    const category = roleToCategory[helper.role] || 'Other';
    navigate(`/request?type=${category}&workerId=${helper.id}`);
  };

  return (
    <div className="flex flex-col pb-24 bg-gray-50 min-h-screen">
      {/* Simple Top Bar */}
      <div className="px-6 pt-12 pb-8 flex items-center justify-between bg-white rounded-b-[48px] shadow-sm border-b border-gray-100 relative z-20">
        <div className="flex items-center gap-6">
          <button 
            onClick={() => navigate(-1)}
            className="w-14 h-14 bg-gray-50 rounded-[20px] flex items-center justify-center text-gray-900 shadow-sm border border-gray-100 hover:bg-gray-100 transition-all active:scale-90"
          >
            <ChevronLeft className="w-7 h-7" />
          </button>
          <div>
            <h1 className="text-2xl font-black uppercase tracking-tighter text-gray-900 leading-none mb-1">Expert Profile</h1>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-red-600">{helper.role}</p>
          </div>
        </div>
        <button 
          onClick={handleCall}
          className={`w-14 h-14 rounded-[20px] flex items-center justify-center transition-all active:scale-90 shadow-2xl ${
            isCalling ? 'bg-green-500 text-white animate-pulse' : 'bg-gray-900 text-white hover:bg-gray-800 shadow-gray-900/30'
          }`}
        >
          <Phone className="w-6 h-6" />
        </button>
      </div>

      {/* Tabs */}
      <div className="px-6 mt-10">
        <div className="bg-white p-2.5 rounded-[40px] shadow-sm border border-gray-100 flex gap-2.5">
          <button 
            onClick={() => setActiveTab('details')}
            className={`flex-1 py-5 rounded-[32px] flex items-center justify-center gap-3 text-[10px] font-black uppercase tracking-[0.2em] transition-all ${
              activeTab === 'details' ? 'bg-gray-900 text-white shadow-2xl shadow-gray-900/30' : 'text-gray-400 hover:bg-gray-50'
            }`}
          >
            <Info className="w-4 h-4" />
            Profile
          </button>
          <button 
            onClick={() => navigate(`/chat/${id}`)}
            className={`flex-1 py-5 rounded-[32px] flex items-center justify-center gap-3 text-[10px] font-black uppercase tracking-[0.2em] transition-all ${
              activeTab === 'chat' ? 'bg-gray-900 text-white shadow-2xl shadow-gray-900/30' : 'text-gray-400 hover:bg-gray-50'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            Chat
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'details' ? (
          <motion.div
            key="details"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="px-6 mt-10 space-y-10"
          >
            {/* Profile Header Card */}
            <div className="bg-white rounded-[56px] p-12 shadow-sm border border-gray-100 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-40 h-40 bg-gray-50 rounded-full -mr-20 -mt-20 group-hover:scale-150 transition-transform duration-700" />
              
              <div className="flex flex-col items-center text-center mb-12 relative z-10">
                <div className="relative mb-8">
                  <img 
                    src={helper.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(helper.name)}&background=fee2e2&color=b91c1c`}
                    alt={helper.name}
                    className="w-40 h-40 rounded-[48px] object-cover border-[10px] border-white shadow-2xl"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full border-4 border-white bg-green-500 shadow-xl" />
                </div>
                <h2 className="text-4xl font-black text-gray-900 uppercase tracking-tighter mb-3">{helper.name}</h2>
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2 bg-yellow-50 px-4 py-2 rounded-2xl text-yellow-600 font-black text-xs uppercase tracking-widest border border-yellow-100">
                    <Star className="w-5 h-5 fill-current" />
                    {helper.rating}
                  </div>
                  <span className="text-gray-100 w-px h-6 bg-gray-200" />
                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">{helper.completedJobs || 100}+ Jobs</span>
                </div>
              </div>

              {/* Personal Info Section */}
              <div className="grid grid-cols-1 gap-10 mb-12 relative z-10">
                <div className="space-y-8">
                  <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 border-b border-gray-50 pb-6">Contact Information</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="bg-gray-50 p-8 rounded-[32px] border border-gray-100 shadow-inner">
                      <p className="text-[9px] font-black text-gray-400 uppercase tracking-[0.2em] mb-3">Email Address</p>
                      <p className="text-base font-bold text-gray-900 truncate">{helper.name.toLowerCase().replace(' ', '.')}@example.com</p>
                    </div>
                    <div className="bg-gray-50 p-8 rounded-[32px] border border-gray-100 shadow-inner">
                      <p className="text-[9px] font-black text-gray-400 uppercase tracking-[0.2em] mb-3">Phone Number</p>
                      <p className="text-base font-bold text-gray-900">{helper.phone}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 border-b border-gray-50 pb-6">Service Location</h3>
                  <div className="flex items-center gap-6 p-8 bg-red-50 rounded-[32px] border border-red-100/50 shadow-sm">
                    <div className="w-16 h-16 bg-white rounded-[24px] flex items-center justify-center shadow-md">
                      <MapPin className="w-8 h-8 text-red-600" />
                    </div>
                    <div>
                      <p className="text-[9px] font-black text-red-600/60 uppercase tracking-[0.2em] mb-1.5">Primary Area</p>
                      <p className="text-lg font-bold text-gray-900">{helper.location}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 border-b border-gray-50 pb-6">About the Expert</h3>
                  <div className="bg-gray-50 p-10 rounded-[40px] border border-gray-100 shadow-inner">
                    <p className="text-base text-gray-600 leading-relaxed font-medium italic">
                      "{helper.bio || `Hi 👋, I'm ${helper.name.split(' ')[0]}, a passionate ${helper.role.toLowerCase()} with ${helper.experience || 'years'} of experience in providing intuitive and high-quality services. I am dedicated to crafting seamless and delightful user journeys through my technical expertise.`}"
                    </p>
                  </div>
                </div>
              </div>

              <button 
                onClick={handleRequest}
                className="w-full py-7 bg-red-600 text-white rounded-[32px] font-black uppercase text-xs tracking-[0.3em] shadow-2xl shadow-red-600/40 active:scale-95 transition-all relative z-10"
              >
                Request This Expert
              </button>
            </div>

            {/* Safety & Security */}
            <div className="bg-gray-900 rounded-[56px] p-12 text-white shadow-2xl shadow-gray-900/40 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-80 h-80 bg-red-600/10 rounded-full -mr-40 -mt-40 blur-[100px]" />
              <h2 className="text-2xl font-black uppercase tracking-tighter mb-10 flex items-center gap-5 relative z-10">
                <div className="w-14 h-14 bg-red-600/20 rounded-[20px] flex items-center justify-center">
                  <ShieldCheck className="w-7 h-7 text-red-500" />
                </div>
                Safety Protocol
              </h2>
              <div className="grid grid-cols-1 gap-8 relative z-10">
                <div className="flex items-start gap-6 p-8 bg-white/5 rounded-[32px] border border-white/10 hover:bg-white/[0.08] transition-colors">
                  <div className="w-12 h-12 bg-red-500/20 rounded-2xl flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-6 h-6 text-red-500" />
                  </div>
                  <div>
                    <h4 className="text-sm font-black uppercase tracking-widest mb-2">Verified Expert</h4>
                    <p className="text-[10px] font-bold text-gray-400 leading-relaxed uppercase tracking-widest">Background verified and identity checked by our specialized team.</p>
                  </div>
                </div>
                <div className="flex items-start gap-6 p-8 bg-white/5 rounded-[32px] border border-white/10 hover:bg-white/[0.08] transition-colors">
                  <div className="w-12 h-12 bg-red-500/20 rounded-2xl flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-6 h-6 text-red-500" />
                  </div>
                  <div>
                    <h4 className="text-sm font-black uppercase tracking-widest mb-2">Secure Payments</h4>
                    <p className="text-[10px] font-bold text-gray-400 leading-relaxed uppercase tracking-widest">Payments are held securely and only released after your full satisfaction.</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="chat"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="px-6 mt-8 flex flex-col h-[calc(100vh-420px)]"
          >
            <div className="flex-1 bg-white rounded-[48px] p-8 shadow-sm border border-gray-100 flex flex-col overflow-hidden relative">
              <div className="flex items-center justify-between mb-8 pb-6 border-b border-gray-50 relative z-10">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <div className="w-12 h-12 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center border border-green-100">
                      <div className="w-3 h-3 bg-green-600 rounded-full animate-pulse" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-sm font-black uppercase tracking-widest text-gray-900 leading-none mb-1">{helper.name}</h3>
                    <p className="text-[9px] font-black text-green-600 uppercase tracking-widest">Active Now</p>
                  </div>
                </div>
                <button 
                  onClick={handleCall}
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all active:scale-90 ${
                    isCalling ? 'bg-green-500 text-white animate-pulse' : 'bg-gray-50 text-gray-400 hover:bg-red-50 hover:text-red-600'
                  }`}
                >
                  <Phone className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto space-y-6 pr-2 no-scrollbar relative z-10">
                {messages.map((msg) => (
                  <div 
                    key={msg.id}
                    className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[85%] p-5 rounded-[24px] text-sm font-bold leading-relaxed shadow-sm ${
                      msg.sender === 'user' 
                        ? 'bg-red-600 text-white rounded-tr-none shadow-red-600/10' 
                        : 'bg-gray-50 text-gray-900 rounded-tl-none border border-gray-100'
                    }`}>
                      {msg.text}
                      <p className={`text-[8px] mt-2 font-black uppercase tracking-widest ${msg.sender === 'user' ? 'text-white/60' : 'text-gray-400'}`}>
                        {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                ))}
                <div ref={chatEndRef} />
              </div>

              <form onSubmit={handleSendMessage} className="mt-8 flex gap-3 relative z-10">
                <input
                  type="text"
                  value={chatMessage}
                  onChange={(e) => setChatMessage(e.target.value)}
                  placeholder="Type your message..."
                  className="flex-1 bg-gray-50 border-2 border-transparent rounded-[24px] px-6 py-5 text-sm font-bold focus:bg-white focus:border-red-600 outline-none transition-all"
                />
                <button 
                  type="submit"
                  disabled={!chatMessage.trim()}
                  className="w-16 h-16 bg-red-600 text-white rounded-[24px] flex items-center justify-center shadow-2xl shadow-red-600/30 active:scale-90 transition-all disabled:opacity-50 disabled:scale-100"
                >
                  <Send className="w-6 h-6" />
                </button>
              </form>

              {isCalling && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute inset-0 bg-gray-900/95 backdrop-blur-sm z-50 flex flex-col items-center justify-center p-10 text-center"
                >
                  <div className="w-32 h-32 bg-green-500 rounded-full flex items-center justify-center mb-10 animate-pulse shadow-2xl shadow-green-500/40">
                    <Phone className="w-12 h-12 text-white" />
                  </div>
                  <h2 className="text-2xl font-black text-white uppercase tracking-tighter mb-2">Calling {helper.name}...</h2>
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-12">Establishing secure connection</p>
                  <button 
                    onClick={() => setIsCalling(false)}
                    className="px-12 py-5 bg-red-600 text-white rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-xl shadow-red-600/20 active:scale-95 transition-all"
                  >
                    End Call
                  </button>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style dangerouslySetInnerHTML={{ __html: `
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { MapPin, AlertCircle, CheckCircle2, Loader2, Mic, Image as ImageIcon, Sparkles } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { EmergencyCategory } from '../types';
import { motion, AnimatePresence } from 'motion/react';

export function RequestHelp() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { addRequest, user } = useAppContext();
  const [type, setType] = useState<EmergencyCategory>((searchParams.get('type') as EmergencyCategory) || 'Other');
  const [targetWorkerId] = useState(searchParams.get('workerId') || undefined);
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('Detecting location...');
  const [priority, setPriority] = useState<'Low' | 'Medium' | 'High'>('Medium');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate('/login', { state: { from: '/request' } });
    }
  }, [user, navigate]);

  useEffect(() => {
    const queryType = searchParams.get('type') as EmergencyCategory;
    if (queryType) setType(queryType);
    
    // Simulate location detection
    const timer = setTimeout(() => {
      setLocation('123 Emergency St, Safety City');
    }, 1500);
    return () => clearTimeout(timer);
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    addRequest({ 
      type, 
      description, 
      location, 
      priority,
      targetWorkerId,
      media: [] 
    });
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  const getAiSuggestion = () => {
    switch(type) {
      case 'Plumbing': return "Turn off the main water valve immediately to prevent further flooding.";
      case 'Electrical': return "Avoid touching any wires. Turn off the main circuit breaker if safe.";
      case 'Gas': return "Open all windows, do not use any electrical switches, and leave the premises.";
      default: return "Stay calm. A professional helper is being notified of your situation.";
    }
  };

  if (isSuccess) {
    return (
      <div className="max-w-xl mx-auto px-4 py-10 text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white p-8 rounded-3xl shadow-xl border border-green-100"
        >
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4 text-balance">Request Sent Successfully!</h1>
          <p className="text-gray-600 mb-8">
            Your <strong>{priority}</strong> priority request for <strong>{type}</strong> assistance has been broadcasted to nearby helpers.
          </p>
          <div className="flex flex-col gap-3">
            <button
              onClick={() => navigate('/helpers')}
              className="bg-red-600 text-white px-6 py-4 rounded-2xl font-bold hover:bg-red-700 transition-all shadow-lg shadow-red-100 active:scale-95"
            >
              Track Nearby Helpers
            </button>
            <button
              onClick={() => navigate('/')}
              className="text-gray-500 font-medium py-2 hover:text-gray-900 transition-colors"
            >
              Back to Dashboard
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto px-6 pb-32 pt-12">
      <div className="flex items-center gap-6 mb-12">
        <div>
          <h1 className="text-3xl font-black text-gray-900 uppercase tracking-tighter leading-none mb-1">Emergency SOS</h1>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Requesting immediate help</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-10">
        {/* Selected Type Display */}
        <div className="bg-white p-8 rounded-[40px] shadow-sm border border-gray-100 flex items-center justify-between relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-red-50 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700" />
          <div className="flex items-center gap-6 relative z-10">
            <div className="w-16 h-16 bg-red-600 rounded-[24px] flex items-center justify-center text-white shadow-xl shadow-red-600/30">
              <AlertCircle className="w-8 h-8" />
            </div>
            <div>
              <p className="text-[10px] font-black text-red-600 uppercase tracking-[0.2em] mb-1.5">Emergency Type</p>
              <p className="text-2xl font-black text-gray-900 uppercase tracking-tight">{type}</p>
            </div>
          </div>
          <button 
            type="button"
            onClick={() => navigate('/')}
            className="text-[10px] font-black text-red-600 uppercase tracking-[0.2em] hover:underline relative z-10"
          >
            Change
          </button>
        </div>

        {/* AI Suggestion Box */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gray-900 p-8 rounded-[40px] shadow-2xl shadow-gray-900/20 flex gap-6 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-40 h-40 bg-blue-600/10 rounded-full -mr-20 -mt-20 blur-3xl" />
          <div className="w-12 h-12 bg-blue-600/20 rounded-2xl flex items-center justify-center shrink-0">
            <Sparkles className="w-6 h-6 text-blue-400" />
          </div>
          <div className="relative z-10">
            <p className="text-[10px] font-black text-blue-400 uppercase tracking-[0.2em] mb-2">AI Safety Protocol</p>
            <p className="text-sm text-gray-300 leading-relaxed font-medium italic">"{getAiSuggestion()}"</p>
          </div>
        </motion.div>

        {/* Priority Selector */}
        <div className="space-y-6">
          <label className="block text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 ml-2">Severity Level</label>
          <div className="grid grid-cols-3 gap-4">
            {(['Low', 'Medium', 'High'] as const).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPriority(p)}
                className={`py-6 rounded-[24px] font-black uppercase text-[10px] tracking-[0.2em] border-2 transition-all active:scale-95 ${
                  priority === p 
                    ? 'bg-red-600 border-red-600 text-white shadow-2xl shadow-red-600/40' 
                    : 'bg-white border-gray-100 text-gray-400 hover:border-gray-200'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Location Display */}
        <div className="space-y-6">
          <label className="block text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 ml-2">Location Details</label>
          <div className="relative group">
            <div className="absolute left-6 top-1/2 -translate-y-1/2 w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center">
              <MapPin className="w-5 h-5 text-red-600" />
            </div>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full pl-20 pr-8 py-7 rounded-[32px] border-2 border-gray-50 bg-gray-50 focus:bg-white focus:border-red-600 transition-all outline-none font-bold text-gray-900 shadow-inner"
              required
            />
          </div>
        </div>

        {/* Description & Voice */}
        <div className="space-y-6">
          <label className="block text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 ml-2">Describe the Situation</label>
          <div className="relative">
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What happened? (e.g. Burst pipe in kitchen)"
              className="w-full px-8 py-8 rounded-[40px] border-2 border-gray-50 bg-gray-50 focus:bg-white focus:border-red-600 transition-all outline-none h-48 resize-none font-bold text-gray-900 shadow-inner placeholder:text-gray-300"
            />
            <button 
              type="button"
              className="absolute right-6 bottom-6 w-14 h-14 bg-white rounded-[20px] shadow-xl text-red-600 hover:bg-red-50 transition-all active:scale-90 flex items-center justify-center border border-gray-100"
            >
              <Mic className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Media Upload */}
        <div className="flex gap-4">
          <button 
            type="button"
            className="flex-1 flex items-center justify-center gap-4 py-7 rounded-[32px] border-2 border-dashed border-gray-200 text-gray-400 font-black uppercase text-[10px] tracking-[0.2em] hover:border-red-300 hover:text-red-600 transition-all active:scale-[0.98] bg-white"
          >
            <ImageIcon className="w-6 h-6" />
            Add Visual Evidence
          </button>
        </div>

        {/* Submit Button */}
        <div className="pt-6">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-red-600 text-white py-8 rounded-[32px] font-black uppercase text-sm tracking-[0.4em] hover:bg-red-700 transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-4 shadow-2xl shadow-red-600/40 active:scale-[0.98]"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-6 h-6 animate-spin" />
                Broadcasting SOS...
              </>
            ) : (
              'Initiate Emergency SOS'
            )}
          </button>
        </div>

        <p className="text-center text-[9px] text-gray-400 font-black uppercase tracking-[0.3em] leading-relaxed px-10">
          By initiating, you agree to share your precise location with verified emergency responders.
        </p>
      </form>
    </div>
  );
}

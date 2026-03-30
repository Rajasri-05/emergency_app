import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Droplets, Zap, Flame, HelpCircle, ArrowRight, Star, MapPin, Clock, AlertCircle, History, CheckCircle2, Users } from 'lucide-react';
import { motion } from 'motion/react';
import { useAppContext } from '../context/AppContext';

export function Home() {
  const { requests, user, mockHelpers, systemSettings } = useAppContext();
  const navigate = useNavigate();

  useEffect(() => {
    if (user?.role === 'Worker') {
      navigate('/worker-dashboard');
    } else if (user?.role === 'Admin') {
      navigate('/admin-dashboard');
    }
  }, [user, navigate]);

  const categories = [
    { name: 'Plumbing', icon: Droplets, color: 'text-blue-600', bg: 'bg-blue-50', desc: 'Leaks, pipes & drains' },
    { name: 'Electrical', icon: Zap, color: 'text-yellow-600', bg: 'bg-yellow-50', desc: 'Wiring, power & lights' },
    { name: 'Gas/Heating', icon: Flame, color: 'text-orange-600', bg: 'bg-orange-50', desc: 'Boilers & gas leaks' },
    { name: 'General', icon: HelpCircle, color: 'text-red-600', bg: 'bg-red-50', desc: 'Other home repairs' },
  ];

  return (
    <div className="flex flex-col gap-12 pb-32 pt-4 no-select">
      {/* Hero Section */}
      <section className="px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-red-50 rounded-full -mr-40 -mt-40 blur-[100px] opacity-60" />
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative z-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-red-50 border border-red-100 rounded-full mb-8">
            <span className="w-2 h-2 bg-red-600 rounded-full animate-pulse" />
            <span className="text-[10px] font-black text-red-600 uppercase tracking-[0.2em]">24/7 Emergency Support</span>
          </div>
          <h1 className="text-5xl sm:text-6xl font-black text-gray-900 leading-[0.85] mb-6 uppercase tracking-tighter">
            Home <span className="text-red-600">Emergency</span><br />
            Solved <span className="italic font-serif normal-case tracking-normal">Fast.</span>
          </h1>
          <p className="text-gray-500 text-sm sm:text-base mb-10 leading-relaxed max-w-xs font-medium">
            Connect with verified local experts in minutes. 
            Professional response for your peace of mind.
          </p>
          
          <div className="flex flex-col gap-4">
            <button 
              onClick={() => navigate('/emergency')}
              className="w-full bg-red-600 text-white px-8 py-6 rounded-[32px] font-black text-xs uppercase tracking-[0.2em] hover:bg-red-700 transition-all shadow-2xl shadow-red-600/40 active:scale-95 flex items-center justify-center gap-4 group"
            >
              <AlertCircle className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              Report Emergency Now
            </button>
            <button 
              onClick={() => navigate('/helpers')}
              className="w-full bg-white text-gray-900 border-2 border-gray-100 px-8 py-6 rounded-[32px] font-black text-xs uppercase tracking-[0.2em] hover:border-gray-200 hover:bg-gray-50 transition-all active:scale-95 flex items-center justify-center gap-4"
            >
              <Users className="w-5 h-5" />
              Browse All Helpers
            </button>
          </div>
        </motion.div>
      </section>

      {/* Categories Grid */}
      <section className="px-6">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-2xl font-black text-gray-900 uppercase tracking-tighter">Our Services</h3>
        </div>
        <div className="grid grid-cols-2 gap-5">
          {categories.map((cat, idx) => (
            <motion.button
              key={cat.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * idx }}
              onClick={() => navigate('/emergency', { state: { type: cat.name } })}
              className="flex flex-col items-start p-6 bg-white border border-gray-100 rounded-[40px] shadow-sm hover:shadow-xl transition-all text-left group active:scale-95 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-20 h-20 bg-gray-50 rounded-full -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500" />
              <div className={`w-14 h-14 ${cat.bg} ${cat.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform relative z-10 shadow-inner`}>
                <cat.icon className="w-7 h-7" />
              </div>
              <h4 className="text-sm font-black text-gray-900 uppercase tracking-tight mb-1 relative z-10">{cat.name}</h4>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-tight relative z-10">{cat.desc}</p>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Nearby Helpers Preview */}
      <section className="px-6">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-2xl font-black text-gray-900 uppercase tracking-tighter">Nearby Experts</h3>
          <Link to="/helpers" className="text-[10px] font-black text-red-600 uppercase tracking-[0.2em] flex items-center gap-2 bg-red-50 px-4 py-2 rounded-full border border-red-100">
            See All <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="flex gap-6 overflow-x-auto pb-8 no-scrollbar -mx-6 px-6">
          {mockHelpers.map((helper) => (
            <Link
              key={helper.id}
              to={`/worker/${helper.id}`}
              className="flex-shrink-0 w-80 bg-white border border-gray-100 rounded-[48px] p-8 shadow-sm hover:shadow-xl transition-all active:scale-95 group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gray-50 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700" />
              <div className="flex items-center gap-5 mb-8 relative z-10">
                <div className="relative">
                  <img
                    src={helper.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(helper.name)}&background=fee2e2&color=b91c1c`}
                    alt={helper.name}
                    className="w-20 h-20 rounded-[28px] object-cover border-4 border-white shadow-lg group-hover:scale-105 transition-transform"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 border-4 border-white rounded-full shadow-sm" />
                </div>
                <div className="overflow-hidden">
                  <h4 className="text-xl font-black text-gray-900 truncate uppercase tracking-tight">{helper.name}</h4>
                  <p className="text-[10px] text-red-600 font-black uppercase tracking-[0.2em]">{helper.role}</p>
                </div>
              </div>
              <div className="flex items-center justify-between pt-6 border-t border-gray-50 relative z-10">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5 bg-yellow-50 px-3 py-1.5 rounded-xl border border-yellow-100">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    <span className="text-xs font-black text-yellow-700">{helper.rating}</span>
                  </div>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Rating</span>
                </div>
                <div className="flex items-center gap-2 text-gray-400">
                  <MapPin className="w-4 h-4" />
                  <span className="text-[10px] font-black uppercase tracking-widest">{helper.distance}km away</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Recent Requests */}
      {requests.length > 0 && user?.role !== 'Admin' && (
        <section className="px-6">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl font-black text-gray-900 uppercase tracking-tighter">Recent Activity</h3>
            <Link to="/requests" className="text-[10px] font-black text-red-600 uppercase tracking-[0.2em] flex items-center gap-2 bg-red-50 px-4 py-2 rounded-full border border-red-100">
              History <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="space-y-5">
            {requests.slice(0, 2).map((req) => (
              <div
                key={req.id}
                className="flex items-center gap-5 p-8 bg-white border border-gray-100 rounded-[48px] shadow-sm hover:shadow-xl transition-all active:scale-95 group"
              >
                <div className="w-16 h-16 bg-gray-50 rounded-[24px] flex items-center justify-center text-red-600 shadow-inner group-hover:scale-110 transition-transform">
                  {req.type === 'Plumbing' && <Droplets className="w-8 h-8" />}
                  {req.type === 'Electrical' && <Zap className="w-8 h-8" />}
                  {req.type === 'Gas' && <Flame className="w-8 h-8" />}
                  {req.type === 'Other' && <HelpCircle className="w-8 h-8" />}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-base font-black text-gray-900 truncate uppercase tracking-tight">{req.type} Emergency</h4>
                  <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{new Date(req.timestamp).toLocaleDateString()}</span>
                  </div>
                </div>
                <div className={`px-5 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest border shadow-sm ${
                  req.status === 'Pending' ? 'bg-yellow-50 text-yellow-700 border-yellow-100' :
                  req.status === 'Accepted' ? 'bg-blue-50 text-blue-700 border-blue-100' :
                  'bg-green-50 text-green-700 border-green-100'
                }`}>
                  {req.status}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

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

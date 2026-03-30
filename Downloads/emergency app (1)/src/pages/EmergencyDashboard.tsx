import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Droplets, Zap, Flame, HelpCircle, ChevronRight, Search, Clock, Wrench, Key, Wind, Shield } from 'lucide-react';
import { EMERGENCY_CATEGORIES } from '../constants';
import { motion } from 'motion/react';
import { useAppContext } from '../context/AppContext';

const ICON_MAP: Record<string, any> = {
  Droplets,
  Zap,
  Flame,
  HelpCircle,
  Wrench,
  Key,
  Wind,
};

export function EmergencyDashboard() {
  const { mockHelpers, requests, serviceCategories } = useAppContext();
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState('');

  const activeRequest = requests.find(r => r.status !== 'Paid' && r.status !== 'Rejected');

  const getAvailableCount = (type: string) => {
    const roleMap: Record<string, string> = {
      'Plumbing': 'Plumber',
      'Electrical': 'Electrician',
      'Gas': 'Gas Specialist',
      'Handyman': 'General Handyman',
      'Locksmith': 'Locksmith',
      'HVAC': 'HVAC Technician'
    };
    const targetRole = roleMap[type] || type;
    return mockHelpers.filter(h => h.role === targetRole && h.status === 'Available').length;
  };

  const handleCategoryClick = (type: string) => {
    const roleMap: Record<string, string> = {
      'Plumbing': 'plumber',
      'Electrical': 'electrician',
      'Gas': 'gas specialist',
      'Handyman': 'general handyman',
      'Locksmith': 'locksmith',
      'HVAC': 'hvac technician'
    };
    navigate('/helpers', { state: { category: roleMap[type] || type.toLowerCase() } });
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate('/helpers', { state: { search: searchTerm, category: 'All' } });
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#F8F9FA] pb-32 no-select">
      {/* Active Request Banner */}
      {activeRequest && (
        <section className="px-6 mt-6">
          <button 
            onClick={() => navigate('/requests')}
            className="w-full p-6 bg-red-600 text-white rounded-[32px] flex items-center justify-between shadow-2xl shadow-red-600/30 active:scale-[0.98] transition-all border border-red-500"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                <Clock className="w-7 h-7 animate-pulse" />
              </div>
              <div className="text-left">
                <p className="text-[10px] font-black uppercase tracking-widest text-red-100 mb-1">Active Emergency</p>
                <p className="text-sm font-black uppercase tracking-tight leading-none">{activeRequest.type} - {activeRequest.status}</p>
              </div>
            </div>
            <ChevronRight className="w-6 h-6 text-white" />
          </button>
        </section>
      )}

      {/* Header */}
      <section className="px-6 pt-12 pb-6 flex items-center gap-5">
        <div>
          <h1 className="text-2xl font-black text-gray-900 uppercase tracking-tighter leading-none mb-1">
            Emergency
          </h1>
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Instant Assistance</p>
        </div>
      </section>

      {/* Hero Section */}
      <section className="px-6 pb-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-red-50 rounded-full -mr-32 -mt-32 blur-[80px] opacity-50" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-red-50 border border-red-100 rounded-full mb-8">
            <Shield className="w-3.5 h-3.5 text-red-600" />
            <span className="text-[10px] font-black text-red-600 uppercase tracking-[0.2em]">Verified Experts Only</span>
          </div>
          <h1 className="text-5xl font-black text-gray-900 mb-4 uppercase tracking-tighter leading-[0.85]">
            Need <br /><span className="text-red-600">Help?</span>
          </h1>
          <p className="text-sm font-bold text-gray-400 uppercase tracking-widest leading-relaxed max-w-xs">
            Get instant help for critical home emergencies from our trusted network.
          </p>
        </motion.div>
      </section>

      {/* Search Bar */}
      <section className="px-6 mb-12 relative z-10">
        <form onSubmit={handleSearch} className="relative shadow-2xl shadow-gray-200/60 rounded-[32px] overflow-hidden flex bg-white border border-gray-50 p-2">
          <div className="relative flex-grow">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search issues (e.g. burst pipe)..."
              className="w-full bg-transparent py-6 pl-16 pr-4 text-sm font-bold uppercase tracking-tight focus:outline-none placeholder:text-gray-300"
            />
          </div>
          <button 
            type="submit"
            className="bg-gray-900 text-white px-8 py-5 rounded-[24px] text-xs font-black uppercase tracking-[0.2em] hover:bg-black transition-all active:scale-95 shadow-xl"
          >
            Search
          </button>
        </form>
      </section>

      {/* Issues Grid */}
      <section className="px-6">
        <div className="grid grid-cols-2 gap-5">
          {serviceCategories.map((catName, idx) => {
            const categoryData = EMERGENCY_CATEGORIES.find(c => c.type === catName) || {
              type: catName as any,
              icon: 'HelpCircle',
              description: `Emergency assistance for ${catName}`
            };
            const Icon = ICON_MAP[categoryData.icon] || HelpCircle;
            const availableCount = getAvailableCount(catName);
            
            return (
              <motion.button
                key={catName}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.05 * idx }}
                onClick={() => handleCategoryClick(catName)}
                className="bg-white p-8 rounded-[40px] shadow-sm border border-gray-100 flex flex-col items-start text-left hover:border-red-500 hover:shadow-xl transition-all active:scale-95 group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-20 h-20 bg-gray-50 rounded-full -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500" />
                <div className="w-16 h-16 bg-red-50 text-red-600 rounded-[20px] flex items-center justify-center mb-8 group-hover:bg-red-600 group-hover:text-white transition-all shadow-inner relative z-10">
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-base font-black text-gray-900 mb-2 uppercase tracking-tight relative z-10">{catName}</h3>
                <p className="text-[10px] font-bold text-gray-400 mb-8 line-clamp-2 leading-tight uppercase tracking-widest relative z-10">
                  {categoryData.description}
                </p>
                <div className="mt-auto w-full flex items-center justify-between relative z-10">
                  <div className="text-[9px] font-black text-green-600 bg-green-50 px-3 py-1.5 rounded-full border border-green-100 uppercase tracking-widest flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                    {availableCount} Online
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-red-600 transition-colors" />
                </div>
              </motion.button>
            );
          })}
          
          {/* General SOS Card */}
          <button
            onClick={() => navigate('/request?priority=high')}
            className="col-span-2 bg-gray-900 p-10 rounded-[48px] flex items-center justify-between hover:bg-red-600 transition-all active:scale-95 shadow-2xl shadow-gray-900/30 border border-white/5 group relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -mr-20 -mt-20 group-hover:scale-150 transition-transform duration-700" />
            <div className="flex items-center gap-8 relative z-10">
              <div className="w-20 h-20 bg-white/10 rounded-[28px] flex items-center justify-center text-white shadow-inner group-hover:bg-white/20 transition-colors">
                <HelpCircle className="w-10 h-10" />
              </div>
              <div className="text-left">
                <h3 className="text-2xl font-black text-white uppercase tracking-tighter mb-1">General SOS</h3>
                <p className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em]">Immediate Response Required</p>
              </div>
            </div>
            <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-white relative z-10">
              <ChevronRight className="w-7 h-7" />
            </div>
          </button>
        </div>
      </section>

      {/* Safety Protocols */}
      <section className="px-6 mt-20">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tighter">Safety Protocols</h2>
          <Shield className="w-6 h-6 text-gray-300" />
        </div>
        <div className="grid grid-cols-1 gap-5">
          <div className="flex items-center gap-8 p-8 bg-white rounded-[40px] border border-gray-100 shadow-sm hover:shadow-md transition-shadow group">
            <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-[24px] flex items-center justify-center shrink-0 shadow-inner group-hover:scale-110 transition-transform">
              <Droplets className="w-8 h-8" />
            </div>
            <div>
              <p className="text-base font-black text-gray-900 uppercase tracking-tight mb-1">Water Leaks</p>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-relaxed">Turn off main water valve immediately to prevent damage.</p>
            </div>
          </div>
          <div className="flex items-center gap-8 p-8 bg-white rounded-[40px] border border-gray-100 shadow-sm hover:shadow-md transition-shadow group">
            <div className="w-16 h-16 bg-yellow-50 text-yellow-600 rounded-[24px] flex items-center justify-center shrink-0 shadow-inner group-hover:scale-110 transition-transform">
              <Zap className="w-8 h-8" />
            </div>
            <div>
              <p className="text-base font-black text-gray-900 uppercase tracking-tight mb-1">Electrical Sparks</p>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-relaxed">Switch off main breaker for safety and avoid touching wires.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default EmergencyDashboard;

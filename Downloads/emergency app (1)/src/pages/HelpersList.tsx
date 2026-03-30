import React, { useState, useMemo } from 'react';
import { Star, Search, BadgeCheck, Navigation, ArrowLeft } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { useLocation, useNavigate } from 'react-router-dom';

export function HelpersList() {
  const { mockHelpers } = useAppContext();
  const location = useLocation();
  const navigate = useNavigate();
  
  // Get category and search from navigation state
  const selectedCategory = location.state?.category || 'All';
  const initialSearch = location.state?.search || '';

  const [searchTerm, setSearchTerm] = useState(initialSearch);

  const filteredHelpers = useMemo(() => {
    let result = [...mockHelpers];

    // Category filter (from state)
    if (selectedCategory !== 'All') {
      const roleMap: Record<string, string> = {
        'plumber': 'Plumber',
        'electrician': 'Electrician',
        'gas specialist': 'Gas Specialist',
        'general handyman': 'General Handyman',
        'locksmith': 'Locksmith',
        'hvac technician': 'HVAC Technician'
      };
      const targetRole = roleMap[selectedCategory.toLowerCase()] || selectedCategory;
      result = result.filter(h => h.role.toLowerCase() === targetRole.toLowerCase());
    }

    // ONLY show Available and Approved workers as per requirement
    result = result.filter(h => h.status === 'Available' && h.verified);

    // Search filter
    if (searchTerm) {
      result = result.filter(h => 
        h.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        h.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
        h.bio?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Sort by: 1. Nearest distance, 2. Highest rating
    result.sort((a, b) => {
      const distA = a.distance;
      const distB = b.distance;
      if (distA !== distB) {
        return distA - distB;
      }
      return b.rating - a.rating;
    });

    return result;
  }, [mockHelpers, selectedCategory, searchTerm]);

  const handleRequest = (helper: any) => {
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
    <div className="flex flex-col min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <section className="px-6 pt-12 pb-10 bg-white rounded-b-[48px] shadow-sm border-b border-gray-100 relative z-20">
        <div className="flex items-center gap-6 mb-10">
          <div>
            <h1 className="text-3xl font-black text-gray-900 uppercase tracking-tighter leading-none mb-2">
              {selectedCategory === 'All' ? 'All Experts' : `${selectedCategory} Experts`}
            </h1>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-green-600">
                {filteredHelpers.length} Available Nearby
              </p>
            </div>
          </div>
        </div>

        <div className="relative group">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400 group-focus-within:text-red-600 transition-colors" />
          <input
            type="text"
            placeholder="Filter by name or skill..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-gray-50 border-2 border-transparent rounded-[32px] py-6 pl-16 pr-8 text-sm font-bold focus:bg-white focus:border-red-600 outline-none transition-all shadow-inner"
          />
        </div>
      </section>

      {/* Helpers List */}
      <section className="px-6 mt-10 flex flex-col gap-8">
        <AnimatePresence mode="popLayout">
          {filteredHelpers.length > 0 ? (
            filteredHelpers.map((helper, idx) => (
              <motion.div
                key={helper.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: idx * 0.05, duration: 0.4 }}
                className="bg-white border border-gray-100 rounded-[48px] p-10 shadow-sm hover:shadow-2xl transition-all group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gray-50 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700" />
                
                <div 
                  onClick={() => navigate(`/worker/${helper.id}`)}
                  className="flex items-center gap-6 mb-10 cursor-pointer relative z-10"
                >
                  <div className="relative">
                    <div className="w-24 h-24 bg-white rounded-[32px] flex items-center justify-center text-3xl font-black text-gray-400 overflow-hidden border-4 border-white shadow-xl group-hover:scale-105 transition-transform">
                      {helper.image ? (
                        <img 
                          src={helper.image} 
                          alt={helper.name} 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        helper.name.charAt(0)
                      )}
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full border-4 border-white bg-green-500 shadow-lg" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-2xl font-black text-gray-900 uppercase tracking-tight truncate">{helper.name}</h3>
                      {helper.verified && <BadgeCheck className="w-6 h-6 text-blue-500" />}
                    </div>
                    <div className="flex items-center gap-5 mb-3">
                      <div className="flex items-center gap-1.5 bg-yellow-50 px-3 py-1 rounded-xl text-yellow-600 font-black text-[10px] uppercase tracking-widest border border-yellow-100">
                        <Star className="w-3.5 h-3.5 fill-current" />
                        {helper.rating}
                      </div>
                      <div className="flex items-center gap-1.5 text-gray-400 font-black text-[10px] uppercase tracking-widest">
                        <Navigation className="w-3.5 h-3.5" />
                        {helper.distance} km
                      </div>
                    </div>
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-red-600">{helper.role}</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 relative z-10">
                  <button
                    onClick={() => navigate(`/worker/${helper.id}`, { state: { tab: 'details' } })}
                    className="flex items-center justify-center py-5 bg-gray-50 text-gray-900 rounded-[20px] font-black text-[10px] uppercase tracking-widest hover:bg-gray-100 transition-all active:scale-95 border border-gray-100"
                  >
                    Profile
                  </button>
                  <button
                    onClick={() => navigate(`/worker/${helper.id}`, { state: { tab: 'chat' } })}
                    className="flex items-center justify-center py-5 bg-gray-50 text-gray-900 rounded-[20px] font-black text-[10px] uppercase tracking-widest hover:bg-gray-100 transition-all active:scale-95 border border-gray-100"
                  >
                    Chat
                  </button>
                  <button
                    onClick={() => handleRequest(helper)}
                    className="flex items-center justify-center py-5 bg-red-600 text-white rounded-[20px] font-black text-[10px] uppercase tracking-[0.2em] shadow-2xl shadow-red-600/30 active:scale-95 transition-all"
                  >
                    Request
                  </button>
                </div>
              </motion.div>
            ))
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-40 text-center"
            >
              <div className="w-32 h-32 bg-gray-50 rounded-[48px] flex items-center justify-center mx-auto mb-8 border border-dashed border-gray-200 shadow-inner">
                <Search className="w-12 h-12 text-gray-300" />
              </div>
              <h3 className="text-2xl font-black text-gray-900 uppercase tracking-tighter mb-3">No experts found</h3>
              <p className="text-[10px] text-gray-400 font-black uppercase tracking-[0.2em] leading-relaxed">Try adjusting your search or<br />checking another category.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </div>
  );
}

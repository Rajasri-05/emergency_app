import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { 
  Bell, 
  MapPin, 
  Clock, 
  ChevronLeft, 
  CheckCircle2, 
  XCircle,
  AlertTriangle,
  Timer,
  Power
} from 'lucide-react';

export function IncomingRequests() {
  const { user, requests, acceptRequest, rejectRequest } = useAppContext();
  const navigate = useNavigate();
  const [timers, setTimers] = useState<{ [key: string]: number }>({});

  const incomingRequests = requests.filter(r => 
    r.status === 'Pending' && 
    (
      (r.targetWorkerId === user?.id) || 
      (!r.targetWorkerId && r.type === user?.serviceType)
    )
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setTimers(prev => {
        const next = { ...prev };
        incomingRequests.forEach(req => {
          if (next[req.id] === undefined) {
            next[req.id] = 30; // 30 seconds timer
          } else if (next[req.id] > 0) {
            next[req.id] -= 1;
          }
        });
        return next;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [incomingRequests]);

  if (!user || user.role !== 'Worker') {
    navigate('/');
    return null;
  }

  const handleAccept = (id: string) => {
    acceptRequest(id);
    navigate('/my-jobs');
  };

  const handleReject = (id: string) => {
    rejectRequest(id);
  };

  return (
    <div className="flex flex-col gap-6 pb-24 pt-6 px-4">
      {/* Header */}
      <div className="flex items-center gap-4">
        <div>
          <h1 className="text-xl font-black text-gray-900 uppercase tracking-tighter">Incoming Requests</h1>
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{incomingRequests.length} New Waiting</p>
        </div>
      </div>

      {user.status === 'Offline' && (
        <div className="bg-red-50 border border-red-100 p-6 rounded-[32px] flex items-center gap-4">
          <div className="w-12 h-12 bg-red-600 text-white rounded-2xl flex items-center justify-center shrink-0">
            <Power className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-black text-red-900 uppercase tracking-tight mb-1">You are currently Offline</p>
            <p className="text-[9px] font-black text-red-600 uppercase tracking-widest leading-relaxed">
              Switch to 'Available' in the dashboard to start receiving new emergency requests.
            </p>
          </div>
        </div>
      )}

      <AnimatePresence mode="popLayout">
        {incomingRequests.length > 0 && user.status !== 'Offline' ? (
          incomingRequests.map((req) => (
            <motion.div 
              key={req.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-xl shadow-gray-100/50 relative overflow-hidden"
            >
              {/* Timer Bar */}
              <div className="absolute top-0 left-0 h-1 bg-red-600 transition-all duration-1000" style={{ width: `${(timers[req.id] || 30) / 30 * 100}%` }} />

              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center">
                    <span className="text-lg font-black">{req.userName?.charAt(0)}</span>
                  </div>
                  <div>
                    <h3 className="text-sm font-black text-gray-900 uppercase tracking-tight">{req.userName}</h3>
                    <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">{req.type}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 bg-red-50 text-red-600 px-3 py-1.5 rounded-xl">
                  <Timer className="w-3.5 h-3.5" />
                  <span className="text-[10px] font-black uppercase tracking-widest">{timers[req.id] || 30}s</span>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-4 h-4 text-orange-500 mt-0.5 shrink-0" />
                  <p className="text-xs text-gray-600 leading-relaxed font-medium">{req.description}</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-2 text-gray-400">
                    <MapPin className="w-4 h-4" />
                    <span className="text-[10px] font-black uppercase tracking-widest">{req.distance} km away</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400">
                    <Clock className="w-4 h-4" />
                    <span className="text-[10px] font-black uppercase tracking-widest">{req.timeDuration}</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <button 
                  onClick={() => handleReject(req.id)}
                  className="flex-1 py-4 bg-gray-50 text-gray-400 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-gray-100 hover:text-red-600 transition-all active:scale-95 flex items-center justify-center gap-2"
                >
                  <XCircle className="w-4 h-4" />
                  Reject
                </button>
                <button 
                  onClick={() => handleAccept(req.id)}
                  className="flex-2 py-4 bg-red-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-red-700 transition-all active:scale-95 shadow-lg shadow-red-600/20 flex items-center justify-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Accept Request
                </button>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="bg-gray-50 p-12 rounded-[40px] text-center border border-dashed border-gray-200 flex flex-col items-center gap-4">
            <div className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center text-gray-300">
              <Bell className="w-8 h-8" />
            </div>
            <div>
              <p className="text-sm font-black text-gray-900 uppercase tracking-tight mb-1">No New Requests</p>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">We'll notify you when someone needs help</p>
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

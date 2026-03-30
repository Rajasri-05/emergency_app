import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, PartyPopper, DollarSign } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export function StatusCelebration() {
  const { requests, user } = useAppContext();
  const [show, setShow] = useState<null | 'completed' | 'paid'>(null);
  const [lastStatuses, setLastStatuses] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!user) return;

    const currentStatuses: Record<string, string> = {};
    let triggered: null | 'completed' | 'paid' = null;

    requests.forEach(req => {
      currentStatuses[req.id] = req.status;
      
      const lastStatus = lastStatuses[req.id];
      if (lastStatus && lastStatus !== req.status) {
        // Status changed!
        if (req.status === 'Completed') {
          triggered = 'completed';
        } else if (req.status === 'Paid') {
          triggered = 'paid';
        }
      }
    });

    if (triggered) {
      setShow(triggered);
      setTimeout(() => setShow(null), 4000);
    }

    setLastStatuses(currentStatuses);
  }, [requests, user]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center pointer-events-none"
        >
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
          
          <motion.div
            initial={{ scale: 0.5, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="relative bg-white p-10 rounded-[48px] shadow-2xl flex flex-col items-center text-center max-w-xs mx-auto border border-gray-100"
          >
            <motion.div
              initial={{ rotate: -20, scale: 0 }}
              animate={{ rotate: 0, scale: 1 }}
              transition={{ type: "spring", delay: 0.2 }}
              className={`w-24 h-24 rounded-[32px] flex items-center justify-center mb-6 ${
                show === 'completed' ? 'bg-orange-500' : 'bg-green-500'
              } shadow-xl`}
            >
              {show === 'completed' ? (
                <CheckCircle2 className="w-12 h-12 text-white" />
              ) : (
                <DollarSign className="w-12 h-12 text-white" />
              )}
            </motion.div>

            <h2 className="text-3xl font-black text-gray-900 uppercase tracking-tighter mb-2">
              {show === 'completed' ? 'Job Completed!' : 'Payment Received!'}
            </h2>
            
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-relaxed">
              {show === 'completed' 
                ? 'The expert has finished the work. Please proceed to payment.' 
                : 'Transaction successful. Your earnings have been updated.'}
            </p>

            <div className="absolute -top-4 -right-4">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              >
                <PartyPopper className="w-12 h-12 text-red-500 opacity-20" />
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

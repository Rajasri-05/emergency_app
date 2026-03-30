import React from 'react';
import { Bird, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

export function Maintenance() {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-24 h-24 bg-red-50 text-red-600 rounded-[32px] flex items-center justify-center mb-8"
      >
        <Bird className="w-12 h-12" />
      </motion.div>
      
      <h1 className="text-3xl font-black text-gray-900 uppercase tracking-tighter mb-4">Under Maintenance</h1>
      <p className="text-sm font-bold text-gray-400 uppercase tracking-widest max-w-xs mx-auto leading-relaxed">
        We're currently performing some system updates to serve you better. We'll be back shortly!
      </p>
      
      <div className="mt-12 flex items-center gap-2 text-[10px] font-black text-red-600 uppercase tracking-widest bg-red-50 px-4 py-2 rounded-full">
        <AlertCircle className="w-3 h-3" />
        Estimated time: 2 hours
      </div>
    </div>
  );
}

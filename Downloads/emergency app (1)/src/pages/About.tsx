import React from 'react';
import { motion } from 'motion/react';
import { Shield, Users, Clock, CheckCircle2, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function About() {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col gap-12 pb-24 pt-8 px-6">
      <div className="flex items-center gap-4">
        <button 
          onClick={() => navigate(-1)}
          className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400 hover:text-red-600 transition-all active:scale-90"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-3xl font-black text-gray-900 uppercase tracking-tighter">About Us</h1>
      </div>

      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <p className="text-gray-600 max-w-2xl mx-auto">
          We are dedicated to providing the fastest and most reliable emergency home services. 
          Our platform connects you with verified professionals who are ready to help when you need it most.
        </p>
      </motion.section>

      <section className="grid gap-6">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex gap-4">
          <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center text-red-600 shrink-0">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-1">Verified Professionals</h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              Every helper on our platform undergoes a rigorous verification process to ensure your safety and quality of service.
            </p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex gap-4">
          <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 shrink-0">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-1">15-Minute Response</h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              Our smart dispatch system ensures that a professional reaches your doorstep within 15 minutes of your request.
            </p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex gap-4">
          <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center text-green-600 shrink-0">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-1">Community Focused</h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              We believe in building a safer community by empowering local experts and providing residents with peace of mind.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-gray-900 text-white p-8 rounded-3xl relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            To revolutionize the way home emergencies are handled by providing a seamless, 
            transparent, and ultra-fast connection between homeowners and service providers.
          </p>
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm">
              <CheckCircle2 className="w-5 h-5 text-red-500" />
              <span>Reliability you can trust</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <CheckCircle2 className="w-5 h-5 text-red-500" />
              <span>Transparency in every step</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <CheckCircle2 className="w-5 h-5 text-red-500" />
              <span>Safety as our top priority</span>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/10 rounded-full -mr-16 -mt-16 blur-2xl" />
      </section>
    </div>
  );
}

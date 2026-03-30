import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, MessageCircle, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function Contact() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="flex flex-col gap-12 pb-24 pt-8 px-6">
      <div className="flex items-center gap-4">
        <button 
          onClick={() => navigate(-1)}
          className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400 hover:text-red-600 transition-all active:scale-90"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-3xl font-black text-gray-900 uppercase tracking-tighter">Contact Us</h1>
      </div>

      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <p className="text-gray-600 max-w-2xl mx-auto">
          Have questions or need assistance? Our support team is here to help you 24/7.
        </p>
      </motion.section>

      <section className="grid gap-8">
        <div className="space-y-6">
          <div className="flex items-center gap-4 p-5 bg-white rounded-2xl border border-gray-100 shadow-sm">
            <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center text-red-600 shrink-0">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-900 mb-0.5 uppercase tracking-wider">Call Us</h3>
              <p className="text-base font-bold text-gray-700">+1 (555) 000-0000</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-5 bg-white rounded-2xl border border-gray-100 shadow-sm">
            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 shrink-0">
              <Mail className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-900 mb-0.5 uppercase tracking-wider">Email Us</h3>
              <p className="text-base font-bold text-gray-700">support@emergencyhub.com</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-5 bg-white rounded-2xl border border-gray-100 shadow-sm">
            <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center text-green-600 shrink-0">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-900 mb-0.5 uppercase tracking-wider">Visit Us</h3>
              <p className="text-base font-bold text-gray-700">123 Emergency St, Safety City</p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xl space-y-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Send a Message</h2>
          <div className="grid gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Full Name</label>
              <input 
                type="text" 
                required
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full bg-gray-50 border border-gray-100 rounded-xl py-4 px-5 text-sm focus:border-red-600 focus:ring-1 focus:ring-red-600 outline-none transition-all"
                placeholder="John Doe"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Email Address</label>
              <input 
                type="email" 
                required
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full bg-gray-50 border border-gray-100 rounded-xl py-4 px-5 text-sm focus:border-red-600 focus:ring-1 focus:ring-red-600 outline-none transition-all"
                placeholder="john@example.com"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Subject</label>
              <input 
                type="text" 
                required
                value={formData.subject}
                onChange={(e) => setFormData({...formData, subject: e.target.value})}
                className="w-full bg-gray-50 border border-gray-100 rounded-xl py-4 px-5 text-sm focus:border-red-600 focus:ring-1 focus:ring-red-600 outline-none transition-all"
                placeholder="How can we help?"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Message</label>
              <textarea 
                required
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="w-full bg-gray-50 border border-gray-100 rounded-xl py-4 px-5 text-sm focus:border-red-600 focus:ring-1 focus:ring-red-600 outline-none transition-all resize-none"
                placeholder="Write your message here..."
              />
            </div>
          </div>
          <button 
            type="submit"
            className="w-full bg-red-600 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-red-700 transition-all shadow-lg shadow-red-600/20 active:scale-95"
          >
            <Send className="w-5 h-5" />
            Send Message
          </button>
        </form>
      </section>

      <section className="bg-gray-900 text-white p-8 rounded-3xl text-center">
        <MessageCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
        <h2 className="text-2xl font-bold mb-2">Live Chat Support</h2>
        <p className="text-gray-400 text-sm mb-6">Need immediate help? Start a live chat with our support team.</p>
        <button className="bg-white text-gray-900 px-8 py-3 rounded-xl font-bold hover:bg-gray-100 transition-all active:scale-95">
          Start Chat
        </button>
      </section>
    </div>
  );
}

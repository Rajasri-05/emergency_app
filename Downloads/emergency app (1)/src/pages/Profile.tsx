import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User as UserIcon, Mail, Phone, Shield, Edit2, Save, X, AlertCircle, CheckCircle, LogOut, ChevronRight, Bell, Lock, HelpCircle, History, Settings, CreditCard, Globe, Briefcase, Star, CheckCircle2, Camera } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { User } from '../types';
import { useNavigate, Link, Navigate } from 'react-router-dom';

export function Profile() {
  const { user, setUser, logout, requests, mockHelpers, updateUserSettings, updateProfile } = useAppContext();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (feedbackMessage) {
      const timer = setTimeout(() => setFeedbackMessage(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [feedbackMessage]);
  const [formData, setFormData] = useState<Partial<User>>({});
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
  const [activeSetting, setActiveSetting] = useState<string | null>(null);
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [passwords, setPasswords] = useState({ current: '', new: '', confirm: '' });
  const [newCard, setNewCard] = useState({ number: '', expiry: '', cvc: '' });

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name,
        email: user.email,
        phone: user.phone || '',
        serviceType: user.serviceType,
        location: user.location
      });
    }
  }, [user]);

  if (!user) {
    return <Navigate to="/login" />;
  }

  // Default settings if not present
  const settings = user?.settings || {
    notifications: { emergencyAlerts: true, promotions: false, appUpdates: true },
    privacy: { twoFactorAuth: false },
    language: 'English (US)',
    paymentMethods: [{ id: '1', last4: '4242', expiry: '12/26', isPrimary: true }]
  };

  const handleSave = () => {
    try {
      updateProfile(formData);
      setIsEditing(false);
      setMessage({ type: 'success', text: 'Profile updated successfully!' });
      setTimeout(() => setMessage(null), 3000);
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to update profile. Please try again.' });
    }
  };

  const toggleRole = () => {
    const newRole = user.role === 'User' ? 'Worker' : 'User';
    updateProfile({ role: newRole, isApproved: true });
    
    setMessage({ type: 'success', text: `Switched to ${newRole} mode!` });
    setTimeout(() => setMessage(null), 2000);
  };

  const settingsItems = [
    { icon: Bell, label: 'Notifications', color: 'text-blue-500', bg: 'bg-blue-50', desc: 'Manage your alerts and updates' },
    { icon: Lock, label: 'Privacy & Security', color: 'text-purple-500', bg: 'bg-purple-50', desc: 'Secure your account data' },
    { icon: CreditCard, label: 'Payment Methods', color: 'text-green-500', bg: 'bg-green-50', desc: 'Manage your billing info' },
    { icon: Globe, label: 'Language', color: 'text-cyan-500', bg: 'bg-cyan-50', desc: 'Set your preferred language' },
    { icon: HelpCircle, label: 'Help & Support', color: 'text-orange-500', bg: 'bg-orange-50', desc: 'Get assistance or report issues' },
  ];

  const renderSettingContent = () => {
    if (!activeSetting) return null;
    
    switch (activeSetting) {
      case 'Notifications':
        return (
          <div className="space-y-4">
            {[
              { label: 'Emergency Alerts', key: 'emergencyAlerts', desc: 'Critical updates about your requests', active: settings.notifications.emergencyAlerts },
              { label: 'Promotions', key: 'promotions', desc: 'Special offers and discounts', active: settings.notifications.promotions },
              { label: 'App Updates', key: 'appUpdates', desc: 'New features and improvements', active: settings.notifications.appUpdates }
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between p-6 bg-gray-50 rounded-[32px] border border-gray-100 shadow-inner">
                <div>
                  <p className="text-[10px] font-black text-gray-900 uppercase tracking-[0.2em] mb-1">{item.label}</p>
                  <p className="text-[8px] font-bold text-gray-400 uppercase tracking-[0.2em]">{item.desc}</p>
                </div>
                <button 
                  onClick={() => updateUserSettings({ 
                    notifications: { ...settings.notifications, [item.key]: !item.active } 
                  })}
                  className={`w-14 h-8 rounded-full relative cursor-pointer transition-all duration-300 ${item.active ? 'bg-red-600 shadow-lg shadow-red-600/20' : 'bg-gray-200'}`}
                >
                  <div className={`absolute top-1.5 w-5 h-5 bg-white rounded-full shadow-md transition-all duration-300 ${item.active ? 'right-1.5' : 'left-1.5'}`} />
                </button>
              </div>
            ))}
          </div>
        );
      case 'Privacy & Security':
        return (
          <div className="space-y-4">
            {showPasswordForm ? (
              <div className="p-8 bg-gray-50 rounded-[40px] border border-gray-100 space-y-5 shadow-inner">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-[10px] font-black text-gray-900 uppercase tracking-[0.3em]">Update Password</h4>
                  <button onClick={() => setShowPasswordForm(false)} className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-gray-400 hover:text-red-600 shadow-sm border border-gray-100">
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <input 
                  type="password" 
                  placeholder="Current Password"
                  value={passwords.current}
                  onChange={(e) => setPasswords({...passwords, current: e.target.value})}
                  className="w-full bg-white border border-gray-100 rounded-[24px] px-8 py-5 text-xs font-black uppercase tracking-tight outline-none focus:border-red-600 shadow-sm"
                />
                <input 
                  type="password" 
                  placeholder="New Password"
                  value={passwords.new}
                  onChange={(e) => setPasswords({...passwords, new: e.target.value})}
                  className="w-full bg-white border border-gray-100 rounded-[24px] px-8 py-5 text-xs font-black uppercase tracking-tight outline-none focus:border-red-600 shadow-sm"
                />
                <input 
                  type="password" 
                  placeholder="Confirm New Password"
                  value={passwords.confirm}
                  onChange={(e) => setPasswords({...passwords, confirm: e.target.value})}
                  className="w-full bg-white border border-gray-100 rounded-[24px] px-8 py-5 text-xs font-black uppercase tracking-tight outline-none focus:border-red-600 shadow-sm"
                />
                <button 
                  onClick={() => {
                    if (passwords.new === passwords.confirm && passwords.new.length >= 6) {
                      setFeedbackMessage('Password updated successfully!');
                      setShowPasswordForm(false);
                      setPasswords({ current: '', new: '', confirm: '' });
                    } else {
                      setFeedbackMessage('Passwords must match and be at least 6 characters.');
                    }
                  }}
                  className="w-full py-6 bg-red-600 text-white rounded-[24px] font-black text-[10px] uppercase tracking-[0.3em] shadow-2xl shadow-red-600/30 active:scale-95 transition-all"
                >
                  Update Password
                </button>
              </div>
            ) : (
              <button 
                onClick={() => setShowPasswordForm(true)}
                className="w-full flex items-center justify-between p-7 bg-gray-50 rounded-[32px] border border-gray-100 hover:bg-gray-100 transition-all shadow-inner group"
              >
                <span className="text-[10px] font-black text-gray-900 uppercase tracking-[0.2em]">Change Password</span>
                <ChevronRight className="w-6 h-6 text-gray-300 group-hover:text-red-600 group-hover:translate-x-1 transition-all" />
              </button>
            )}
            <div className="flex items-center justify-between p-7 bg-gray-50 rounded-[32px] border border-gray-100 shadow-inner">
              <div>
                <p className="text-[10px] font-black text-gray-900 uppercase tracking-[0.2em]">Two-Factor Auth</p>
                <p className="text-[8px] font-bold text-gray-400 uppercase tracking-[0.2em]">Extra layer of security</p>
              </div>
              <button 
                onClick={() => updateUserSettings({ 
                  privacy: { ...settings.privacy, twoFactorAuth: !settings.privacy.twoFactorAuth } 
                })}
                className={`w-14 h-8 rounded-full relative cursor-pointer transition-all duration-300 ${settings.privacy.twoFactorAuth ? 'bg-red-600 shadow-lg shadow-red-600/20' : 'bg-gray-200'}`}
              >
                <div className={`absolute top-1.5 w-5 h-5 bg-white rounded-full shadow-md transition-all duration-300 ${settings.privacy.twoFactorAuth ? 'right-1.5' : 'left-1.5'}`} />
              </button>
            </div>
            <button className="w-full flex items-center justify-between p-7 bg-gray-50 rounded-[32px] border border-gray-100 hover:bg-gray-100 transition-all shadow-inner group">
              <span className="text-[10px] font-black text-gray-900 uppercase tracking-[0.2em]">Privacy Policy</span>
              <ChevronRight className="w-6 h-6 text-gray-300 group-hover:text-red-600 group-hover:translate-x-1 transition-all" />
            </button>
          </div>
        );
      case 'Payment Methods':
        return (
          <div className="space-y-4">
            {settings.paymentMethods.map(method => (
              <div key={method.id} className="p-8 bg-gray-900 text-white rounded-[40px] border border-gray-800 flex items-center justify-between shadow-2xl shadow-gray-900/20">
                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 bg-gray-800 rounded-[20px] flex items-center justify-center">
                    <CreditCard className="w-7 h-7 text-red-500" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] mb-1">•••• •••• •••• {method.last4}</p>
                    <p className="text-[8px] font-bold text-gray-500 uppercase tracking-[0.2em]">Expires {method.expiry}</p>
                  </div>
                </div>
                {method.isPrimary && <span className="text-[8px] font-black uppercase tracking-[0.2em] bg-red-600 px-3 py-1 rounded-lg shadow-lg shadow-red-600/20">Primary</span>}
              </div>
            ))}
            {showPaymentForm ? (
              <div className="p-8 bg-gray-50 rounded-[40px] border border-gray-100 space-y-5 shadow-inner">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-[10px] font-black text-gray-900 uppercase tracking-[0.3em]">Add New Card</h4>
                  <button onClick={() => setShowPaymentForm(false)} className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-gray-400 hover:text-red-600 shadow-sm border border-gray-100">
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <input 
                  type="text" 
                  placeholder="Card Number (16 digits)"
                  maxLength={16}
                  value={newCard.number}
                  onChange={(e) => setNewCard({...newCard, number: e.target.value.replace(/\D/g, '')})}
                  className="w-full bg-white border border-gray-100 rounded-[24px] px-8 py-5 text-xs font-black uppercase tracking-tight outline-none focus:border-red-600 shadow-sm"
                />
                <div className="grid grid-cols-2 gap-4">
                  <input 
                    type="text" 
                    placeholder="MM/YY"
                    maxLength={5}
                    value={newCard.expiry}
                    onChange={(e) => setNewCard({...newCard, expiry: e.target.value})}
                    className="bg-white border border-gray-100 rounded-[24px] px-8 py-5 text-xs font-black uppercase tracking-tight outline-none focus:border-red-600 shadow-sm"
                  />
                  <input 
                    type="text" 
                    placeholder="CVC"
                    maxLength={3}
                    value={newCard.cvc}
                    onChange={(e) => setNewCard({...newCard, cvc: e.target.value.replace(/\D/g, '')})}
                    className="bg-white border border-gray-100 rounded-[24px] px-8 py-5 text-xs font-black uppercase tracking-tight outline-none focus:border-red-600 shadow-sm"
                  />
                </div>
                <button 
                  onClick={() => {
                    if (newCard.number.length === 16 && newCard.expiry.includes('/')) {
                      const updatedMethods = [
                        ...settings.paymentMethods,
                        { id: Math.random().toString(), type: 'Visa', last4: newCard.number.slice(-4), expiry: newCard.expiry, isPrimary: false }
                      ];
                      updateUserSettings({ paymentMethods: updatedMethods });
                      setFeedbackMessage('Payment method added!');
                      setShowPaymentForm(false);
                      setNewCard({ number: '', expiry: '', cvc: '' });
                    } else {
                      setFeedbackMessage('Please enter valid card details.');
                    }
                  }}
                  className="w-full py-6 bg-red-600 text-white rounded-[24px] font-black text-[10px] uppercase tracking-[0.3em] shadow-2xl shadow-red-600/30 active:scale-95 transition-all"
                >
                  Save Card
                </button>
              </div>
            ) : (
              <button 
                onClick={() => setShowPaymentForm(true)}
                className="w-full py-7 border-2 border-dashed border-gray-200 rounded-[32px] text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] hover:border-red-200 hover:text-red-600 transition-all active:scale-[0.98]"
              >
                + Add New Card
              </button>
            )}
          </div>
        );
      case 'Language':
        return (
          <div className="space-y-3">
            {['English (US)', 'Spanish', 'French', 'German'].map((lang) => (
              <button 
                key={lang}
                onClick={() => updateUserSettings({ language: lang })}
                className={`w-full flex items-center justify-between p-7 rounded-[32px] transition-all border ${
                  lang === settings.language 
                    ? 'bg-red-50 border-red-100 text-red-600 shadow-lg shadow-red-600/5' 
                    : 'bg-gray-50 border-gray-100 text-gray-900 hover:bg-gray-100 shadow-inner'
                }`}
              >
                <span className="text-[10px] font-black uppercase tracking-[0.2em]">{lang}</span>
                {lang === settings.language && <CheckCircle className="w-6 h-6" />}
              </button>
            ))}
          </div>
        );
      case 'Help & Support':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <a 
                href="tel:+1234567890"
                className="p-8 bg-gray-50 rounded-[40px] border border-gray-100 flex flex-col items-center gap-4 hover:bg-gray-100 transition-all shadow-inner group"
              >
                <div className="w-14 h-14 bg-white rounded-[20px] flex items-center justify-center shadow-sm border border-gray-100 group-hover:scale-110 transition-transform">
                  <Phone className="w-7 h-7 text-red-600" />
                </div>
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-900">Call Us</span>
              </a>
              <a 
                href="mailto:support@emergencyhub.com"
                className="p-8 bg-gray-50 rounded-[40px] border border-gray-100 flex flex-col items-center gap-4 hover:bg-gray-100 transition-all shadow-inner group"
              >
                <div className="w-14 h-14 bg-white rounded-[20px] flex items-center justify-center shadow-sm border border-gray-100 group-hover:scale-110 transition-transform">
                  <Mail className="w-7 h-7 text-blue-600" />
                </div>
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-900">Email</span>
              </a>
            </div>
            <div className="p-8 bg-gray-50 rounded-[40px] border border-gray-100 shadow-inner">
              <p className="text-[10px] font-black text-gray-900 uppercase tracking-[0.3em] mb-6 ml-2">Common Questions</p>
              <div className="space-y-4">
                {['How to request help?', 'What are the service fees?', 'How to become a helper?'].map((q) => (
                  <div key={q} className="flex items-center justify-between p-5 bg-white rounded-[24px] border border-gray-100 shadow-sm hover:translate-x-1 transition-all cursor-pointer group">
                    <span className="text-[9px] font-black text-gray-500 uppercase tracking-[0.2em] group-hover:text-red-600">{q}</span>
                    <ChevronRight className="w-5 h-5 text-gray-200 group-hover:text-red-600" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 1024 * 1024) {
        setFeedbackMessage('Image size must be less than 1MB');
        return;
      }
      
      setIsUploading(true);
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        updateProfile({ image: base64String });
        setIsUploading(false);
        setFeedbackMessage('Profile picture updated!');
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="max-w-xl mx-auto px-6 pb-32 pt-12 bg-gray-50 min-h-screen no-select">
      <div className="mb-10 flex items-center justify-between bg-white p-6 rounded-[40px] border border-gray-100 shadow-sm">
        <div className="flex items-center gap-5">
          <div>
            <h1 className="text-2xl font-black text-gray-900 uppercase tracking-tighter leading-none mb-1">
              Account
            </h1>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Profile & Settings</p>
          </div>
        </div>
        <button 
          onClick={() => setIsEditing(!isEditing)}
          className="w-14 h-14 bg-gray-50 rounded-[20px] flex items-center justify-center text-gray-600 hover:text-red-600 transition-all active:scale-95 border border-gray-100 shadow-sm"
        >
          {isEditing ? <X className="w-6 h-6" /> : <Edit2 className="w-6 h-6" />}
        </button>
      </div>

      {/* Profile Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-[56px] p-10 border border-gray-100 shadow-sm mb-10 relative overflow-hidden group"
      >
        <div className="absolute top-0 right-0 w-40 h-40 bg-red-50/30 rounded-full -mr-20 -mt-20 group-hover:scale-110 transition-transform duration-700 blur-3xl" />
        
        <div className="relative z-10 flex flex-col items-center text-center mb-10">
          <div className="relative mb-6">
            <div className="w-32 h-32 bg-red-600 rounded-[40px] flex items-center justify-center text-white shadow-2xl shadow-red-600/30 overflow-hidden border-[6px] border-white">
              {user.image ? (
                <img src={user.image} alt={user.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              ) : (
                <UserIcon className="w-12 h-12" />
              )}
              {isUploading && (
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center backdrop-blur-sm">
                  <div className="w-8 h-8 border-4 border-white border-t-transparent rounded-full animate-spin" />
                </div>
              )}
            </div>
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="absolute -bottom-2 -right-2 w-12 h-12 bg-white rounded-[16px] shadow-2xl flex items-center justify-center text-gray-900 hover:text-red-600 transition-all border border-gray-100 active:scale-90"
              title="Change Avatar"
            >
              <Camera className="w-6 h-6" />
            </button>
            <input 
              type="file" 
              ref={fileInputRef}
              onChange={handleAvatarChange}
              accept="image/*"
              className="hidden"
            />
          </div>
          
          <h2 className="text-3xl font-black text-gray-900 uppercase tracking-tighter mb-1">{user.name}</h2>
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-6">{user.email}</p>
          
          <div className="flex flex-wrap justify-center gap-2">
            <span className="px-4 py-2 bg-gray-900 text-white rounded-xl text-[9px] font-black uppercase tracking-[0.2em]">
              {user.role}
            </span>
            {user.role === 'Worker' && (
              <span className="px-4 py-2 bg-red-50 text-red-600 rounded-xl text-[9px] font-black uppercase tracking-[0.2em] border border-red-100">
                {user.serviceType}
              </span>
            )}
          </div>
        </div>

        <div className="flex gap-4 mb-10">
          <button 
            onClick={toggleRole}
            className="flex-1 py-5 bg-gray-50 text-gray-900 rounded-[24px] text-[10px] font-black uppercase tracking-[0.2em] hover:bg-gray-100 transition-all active:scale-95 border border-gray-100 shadow-sm"
          >
            Switch to {user.role === 'User' ? 'Worker' : 'User'}
          </button>
          {user.role === 'Worker' && (
            <button
              onClick={() => navigate('/worker-dashboard')}
              className="flex-1 py-5 bg-red-600 text-white rounded-[24px] text-[10px] font-black uppercase tracking-[0.2em] hover:bg-red-700 transition-all active:scale-95 shadow-2xl shadow-red-600/30"
            >
              Dashboard
            </button>
          )}
        </div>

        <AnimatePresence mode="wait">
          {isEditing ? (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-8"
            >
              <div className="space-y-3">
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] ml-2">Full Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-8 py-5 bg-gray-50 border border-gray-100 rounded-[24px] focus:border-red-600 focus:bg-white transition-all outline-none font-black text-xs uppercase tracking-tight shadow-inner"
                />
              </div>
              <div className="space-y-3">
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] ml-2">Phone Number</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-8 py-5 bg-gray-50 border border-gray-100 rounded-[24px] focus:border-red-600 focus:bg-white transition-all outline-none font-black text-xs uppercase tracking-tight shadow-inner"
                />
              </div>
              {user.role === 'Worker' && (
                <>
                  <div className="space-y-3">
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] ml-2">Service Type</label>
                    <select
                      value={formData.serviceType}
                      onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                      className="w-full px-8 py-5 bg-gray-50 border border-gray-100 rounded-[24px] focus:border-red-600 focus:bg-white transition-all outline-none font-black text-xs uppercase tracking-tight appearance-none shadow-inner"
                    >
                      <option value="Plumbing">Plumber</option>
                      <option value="Electrical">Electrician</option>
                      <option value="Gas">Gas Specialist</option>
                      <option value="Handyman">General Handyman</option>
                      <option value="Locksmith">Locksmith</option>
                      <option value="HVAC">HVAC Technician</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div className="space-y-3">
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] ml-2">Location</label>
                    <input
                      type="text"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="w-full px-8 py-5 bg-gray-50 border border-gray-100 rounded-[24px] focus:border-red-600 focus:bg-white transition-all outline-none font-black text-xs uppercase tracking-tight shadow-inner"
                    />
                  </div>
                </>
              )}
              <button
                onClick={handleSave}
                className="w-full bg-gray-900 text-white py-6 rounded-[24px] font-black text-[10px] uppercase tracking-[0.3em] shadow-2xl shadow-gray-900/30 active:scale-95 transition-all"
              >
                Update Profile
              </button>
            </motion.div>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              <div className="p-6 bg-gray-50 rounded-[32px] border border-gray-50 shadow-inner">
                <p className="text-[9px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2">Phone</p>
                <p className="text-sm font-black text-gray-900 uppercase tracking-tight">{user.phone || 'Not set'}</p>
              </div>
              <div className="p-6 bg-gray-50 rounded-[32px] border border-gray-50 shadow-inner">
                <p className="text-[9px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2">
                  {user.role === 'Worker' ? 'Rating' : 'Requests'}
                </p>
                <p className="text-sm font-black text-gray-900 uppercase tracking-tight">
                  {user.role === 'Worker' ? (user.rating || '4.5') : `${requests.length} Total`}
                </p>
              </div>
            </div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Settings Section */}
      <div className="mb-10">
        <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 mb-6 ml-4">Settings & Privacy</h3>
        <div className="bg-white rounded-[48px] border border-gray-100 shadow-sm overflow-hidden">
          {settingsItems.map((item, idx) => (
            <button 
              key={item.label}
              onClick={() => setActiveSetting(item.label)}
              className={`w-full flex items-center justify-between p-7 hover:bg-gray-50 transition-all group ${
                idx !== settingsItems.length - 1 ? 'border-b border-gray-50' : ''
              }`}
            >
              <div className="flex items-center gap-6">
                <div className={`w-14 h-14 ${item.bg} ${item.color} rounded-[20px] flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm`}>
                  <item.icon className="w-7 h-7" />
                </div>
                <div className="text-left">
                  <span className="block text-sm font-black text-gray-900 uppercase tracking-tight mb-1">{item.label}</span>
                  <span className="block text-[9px] font-bold text-gray-400 uppercase tracking-[0.2em]">{item.desc}</span>
                </div>
              </div>
              <ChevronRight className="w-6 h-6 text-gray-200 group-hover:text-red-600 group-hover:translate-x-1 transition-all" />
            </button>
          ))}
        </div>
      </div>

      {/* Logout Button */}
      <button 
        onClick={() => {
          logout();
          navigate('/login', { state: { startView: 'ROLE_SELECTION' } });
        }}
        className="w-full flex items-center justify-center gap-4 py-8 rounded-[40px] bg-red-50 text-red-600 font-black text-[10px] uppercase tracking-[0.3em] hover:bg-red-100 transition-all active:scale-[0.98] border border-red-100/50 shadow-sm"
      >
        <LogOut className="w-6 h-6" />
        Logout Account
      </button>

      {/* Settings Modal */}
      <AnimatePresence>
        {activeSetting && (
          <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center px-4 pb-4 sm:p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveSetting(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-md"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="relative w-full max-w-sm bg-white rounded-[40px] p-8 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-black uppercase tracking-tighter text-gray-900">{activeSetting}</h3>
                <button 
                  onClick={() => setActiveSetting(null)}
                  className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 hover:text-red-600 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="space-y-6 mb-8">
                {renderSettingContent()}
              </div>

              <button
                onClick={() => setActiveSetting(null)}
                className="w-full py-5 bg-gray-900 text-white rounded-2xl font-black text-[9px] uppercase tracking-widest hover:bg-black transition-all active:scale-95 shadow-lg shadow-gray-900/20"
              >
                Got it, thanks!
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
      `}} />
      {/* Feedback Toast */}
      <AnimatePresence>
        {feedbackMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-28 left-6 right-6 z-50"
          >
            <div className="bg-gray-900 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center justify-between border border-white/10">
              <p className="text-xs font-bold uppercase tracking-widest">{feedbackMessage}</p>
              <button onClick={() => setFeedbackMessage(null)} className="text-white/60 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}


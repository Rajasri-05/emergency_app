import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, User as UserIcon, ArrowRight, Shield, ChevronLeft, Briefcase, Settings, Facebook, Twitter, Chrome, AlertCircle, Phone, Calendar, MapPin, Globe, Bird } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { UserRole } from '../types';

type AuthView = 'WELCOME' | 'AUTH' | 'ROLE_SELECTION' | 'FORGOT_PASSWORD' | 'RESET_PASSWORD' | 'ACTIVATE';

export function Login() {
  const location = useLocation();
  const [view, setView] = useState<AuthView>(location.state?.startView || 'WELCOME');
  const [isLogin, setIsLogin] = useState(location.state?.startView !== 'ROLE_SELECTION');
  const [role, setRole] = useState<UserRole>('User');
  const [error, setError] = useState('');
  const [otp, setOtp] = useState(['', '', '', '']);
  
  // Form Fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceType, setServiceType] = useState('Plumbing');
  const [experience, setExperience] = useState('');
  const [userLocation, setUserLocation] = useState('');
  const [image, setImage] = useState('');
  const [idProof, setIdProof] = useState('');

  const navigate = useNavigate();
  const { setUser, systemSettings } = useAppContext();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const storedUsersRaw = JSON.parse(localStorage.getItem('hub_users') || '[]');
    // Ensure master admin is always correct in the local list
    const storedUsers = storedUsersRaw.map((u: any) => 
      u.role === 'Admin' ? { ...u, email: 'admin@gmail.com', password: '1234' } : u
    );

    if (view === 'FORGOT_PASSWORD') {
      const foundUser = storedUsers.find((u: any) => u.email === email);
      if (!foundUser) {
        setError('No account found with this email.');
        return;
      }
      setView('RESET_PASSWORD');
      return;
    }

    if (view === 'RESET_PASSWORD') {
      if (password !== confirmPassword) {
        setError('Passwords do not match.');
        return;
      }
      setView('ACTIVATE');
      return;
    }

    if (view === 'ACTIVATE') {
      // Update password in mock DB
      const updatedUsers = storedUsers.map((u: any) => 
        u.email === email ? { ...u, password } : u
      );
      localStorage.setItem('hub_users', JSON.stringify(updatedUsers));
      setIsLogin(true);
      setView('AUTH');
      return;
    }

      if (isLogin) {
        // SIGN IN LOGIC
        const foundUser = storedUsers.find((u: any) => u.email === email);
        
        if (!foundUser) {
          setError('No account found with this email. Please sign up first.');
          return;
        }

        if (foundUser.password !== password) {
          setError('Incorrect password. Please try again.');
          return;
        }

        // Admin Restriction Check
        if (foundUser.role === 'Admin') {
          if (foundUser.email !== 'admin@gmail.com' || foundUser.password !== '1234') {
            setError('Unauthorized Admin Access. Only the master admin can log in.');
            return;
          }
        }

        setUser(foundUser);
      if (foundUser.role === 'Worker') {
        navigate('/worker-dashboard');
      } else if (foundUser.role === 'Admin') {
        navigate('/admin');
      } else {
        navigate('/');
      }
    } else {
      // SIGN UP LOGIC
      if (password !== confirmPassword) {
        setError('Passwords do not match.');
        return;
      }

      const userExists = storedUsers.some((u: any) => u.email === email);
      if (userExists) {
        setError('An account with this email already exists. Please sign in.');
        return;
      }

      const newUser = {
        id: Math.random().toString(36).substr(2, 9),
        name,
        email,
        password,
        phone,
        role,
        isApproved: role === 'Worker' ? systemSettings.autoApproval : true,
        status: role === 'Worker' ? 'Available' : undefined,
        rating: role === 'Worker' ? 4.5 : undefined,
        earnings: role === 'Worker' ? { daily: 0, weekly: 0, total: 0 } : undefined,
        serviceType: role === 'Worker' ? serviceType : undefined,
        experience: role === 'Worker' ? experience : undefined,
        location: role === 'Worker' ? userLocation : undefined,
        image: role === 'Worker' ? image : undefined,
        idProof: role === 'Worker' ? idProof : undefined
      };

      const updatedUsers = [...storedUsers, newUser];
      localStorage.setItem('hub_users', JSON.stringify(updatedUsers));

      setUser(newUser);
      if (newUser.role === 'Worker') {
        navigate('/worker-dashboard');
      } else if (newUser.role === 'Admin') {
        navigate('/admin');
      } else {
        navigate('/');
      }
    }
  };

  const roles = [
    { id: 'User', title: 'User', icon: UserIcon, desc: 'I need help' },
    { id: 'Worker', title: 'Worker', icon: Briefcase, desc: 'I want to help' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 sm:p-8 relative overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-[440px] bg-white rounded-[40px] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] flex flex-col border border-gray-100 my-auto"
      >
        <AnimatePresence mode="wait">
          {view === 'WELCOME' ? (
            <motion.div
              key="welcome-screen"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex flex-col h-full"
            >
              {/* Top Section with Brand Color */}
              <div className="h-48 bg-red-700 flex flex-col items-center justify-center p-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-red-600 to-red-800 opacity-50"></div>
                <div className="relative z-10 text-white mb-2">
                  <Shield className="w-16 h-16" />
                </div>
                <h2 className="relative z-10 text-white text-lg font-black tracking-widest uppercase">Smart Emergency Hub</h2>
              </div>

              {/* Content Section */}
              <div className="flex-1 flex flex-col items-center px-10 py-12">
                <div className="text-center mb-10">
                  <h3 className="text-2xl font-black text-gray-900 mb-3">Welcome</h3>
                  <p className="text-gray-400 text-xs leading-relaxed max-w-[240px] mx-auto">
                    Your safety is our priority. Access emergency services and community help instantly.
                  </p>
                </div>

                <div className="w-full space-y-4">
                  <button
                    onClick={() => {
                      setIsLogin(true);
                      setView('AUTH');
                    }}
                    className="w-full bg-red-700 text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-red-700/20 active:scale-95 transition-all hover:bg-red-800"
                  >
                    Sign In
                  </button>
                  
                  <button
                    onClick={() => {
                      setIsLogin(false);
                      setView('ROLE_SELECTION');
                    }}
                    className="w-full bg-gray-50 text-gray-900 py-4 rounded-2xl font-black text-xs uppercase tracking-widest border border-gray-100 active:scale-95 transition-all hover:bg-gray-100"
                  >
                    Create Account
                  </button>
                </div>

                <div className="mt-10 flex items-center gap-6">
                  <button className="p-3 rounded-full bg-gray-50 border border-gray-100 text-gray-400 hover:text-red-700 hover:border-red-100 transition-all">
                    <Facebook className="w-4 h-4" />
                  </button>
                  <button className="p-3 rounded-full bg-gray-50 border border-gray-100 text-gray-400 hover:text-red-700 hover:border-red-100 transition-all">
                    <Chrome className="w-4 h-4" />
                  </button>
                  <button className="p-3 rounded-full bg-gray-50 border border-gray-100 text-gray-400 hover:text-red-700 hover:border-red-100 transition-all">
                    <Twitter className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Bottom Dark Section */}
              <div className="py-6 flex flex-col items-center justify-center px-8 bg-red-800/50">
                <p className="text-xs text-white/80">
                  Don't have an account?{' '}
                  <button
                    onClick={() => {
                      setIsLogin(false);
                      setView('ROLE_SELECTION');
                    }}
                    className="text-white font-bold hover:underline"
                  >
                    Create account
                  </button>
                </p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="auth-screens"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex flex-col h-full"
            >
              {/* Top Section with Logo and Title */}
              <div className="h-32 bg-red-700 relative flex flex-col items-center justify-center p-6 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-red-600 to-red-800 opacity-50"></div>
                <button 
                  onClick={() => {
                    if (view === 'AUTH') {
                      if (isLogin) setView('WELCOME');
                      else setView('ROLE_SELECTION');
                    }
                    else if (view === 'ROLE_SELECTION') {
                      setIsLogin(true);
                      setView('AUTH');
                    }
                    else if (view === 'FORGOT_PASSWORD') setView('AUTH');
                    else if (view === 'RESET_PASSWORD') setView('FORGOT_PASSWORD');
                    else if (view === 'ACTIVATE') setView('RESET_PASSWORD');
                    setError('');
                  }}
                  className="absolute top-6 left-6 p-2 text-white/80 hover:text-white transition-colors z-20"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <div className="relative z-10 text-white flex flex-col items-center">
                  <Shield className="w-10 h-10 mb-1" />
                  <h2 className="text-[10px] font-black tracking-[0.2em] uppercase">Smart Emergency Hub</h2>
                </div>
              </div>

              {/* Content Section */}
              <div className="flex-1 bg-white flex flex-col">
                {/* Login/Register Toggle like the image */}
                <div className="px-8 pt-8">
                  <div className="flex p-1 bg-gray-50 rounded-2xl border border-gray-100">
                    <button
                      onClick={() => {
                        setIsLogin(true);
                        setView('AUTH');
                      }}
                      className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                        isLogin ? 'bg-red-700 text-white shadow-lg shadow-red-700/20' : 'text-gray-400 hover:text-gray-600'
                      }`}
                    >
                      Sign In
                    </button>
                    <button
                      onClick={() => {
                        setIsLogin(false);
                        setView('ROLE_SELECTION');
                      }}
                      className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                        !isLogin && view === 'AUTH' ? 'bg-red-700 text-white shadow-lg shadow-red-700/20' : 'text-gray-400 hover:text-gray-600'
                      }`}
                    >
                      Register
                    </button>
                  </div>
                </div>

                <div className="px-8 py-8">
                  <div className="mb-8">
                    <h1 className="text-gray-900 text-2xl font-black mb-2">
                      {view === 'AUTH' ? (isLogin ? 'Welcome Back' : 'Join Us') : 
                       view === 'ROLE_SELECTION' ? 'Select Role' : 
                       view === 'FORGOT_PASSWORD' ? 'Forgot Password' : 
                       view === 'RESET_PASSWORD' ? 'Reset Password' : 'Activate Account'}
                    </h1>
                    <p className="text-gray-400 text-[11px] font-medium uppercase tracking-wider">
                      {view === 'AUTH' ? (isLogin ? 'Sign in to your account' : 'Create your helper profile') : 
                       view === 'ROLE_SELECTION' ? 'How will you use the hub?' : 
                       'Follow the instructions below'}
                    </p>
                  </div>

                  {view === 'AUTH' && isLogin && (
                    <div className="flex justify-center gap-6 mb-8">
                      <button className="p-3 rounded-full bg-gray-50 border border-gray-100 text-gray-400 hover:text-red-700 hover:border-red-100 transition-all">
                        <Facebook className="w-4 h-4" />
                      </button>
                      <button className="p-3 rounded-full bg-gray-50 border border-gray-100 text-gray-400 hover:text-red-700 hover:border-red-100 transition-all">
                        <Chrome className="w-4 h-4" />
                      </button>
                      <button className="p-3 rounded-full bg-gray-50 border border-gray-100 text-gray-400 hover:text-red-700 hover:border-red-100 transition-all">
                        <Twitter className="w-4 h-4" />
                      </button>
                    </div>
                  )}

                  <AnimatePresence mode="wait">
                    {view === 'ROLE_SELECTION' && (
                      <motion.div
                        key="role-selection"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-4"
                      >
                        {roles.map((r) => (
                          <button
                            key={r.id}
                            onClick={() => {
                              setRole(r.id as UserRole);
                              setView('AUTH');
                            }}
                            className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all text-left ${
                              role === r.id 
                                ? 'border-red-700 bg-red-50' 
                                : 'border-gray-100 hover:border-red-200 hover:bg-gray-50'
                            }`}
                          >
                            <div className={`p-2.5 rounded-lg ${role === r.id ? 'bg-red-700 text-white' : 'bg-gray-100 text-gray-400'}`}>
                              <r.icon className="w-4 h-4" />
                            </div>
                            <div>
                              <h4 className="font-bold text-gray-900 text-sm">{r.title}</h4>
                              <p className="text-[10px] text-gray-500">{r.desc}</p>
                            </div>
                          </button>
                        ))}
                      </motion.div>
                    )}

                    {view === 'AUTH' && (
                      <motion.div
                        key="auth-form"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                      >
                        {error && (
                          <div className="mb-6 p-3 bg-red-50 border border-red-100 text-red-600 text-[10px] font-bold rounded-xl flex items-center gap-2">
                            <AlertCircle className="w-3 h-3" />
                            {error}
                          </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6">
                          {!isLogin && (
                            <div className="space-y-10">
                              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl border border-gray-100">
                                <div className="p-2.5 bg-red-700 text-white rounded-xl shadow-md">
                                  {role === 'User' && <UserIcon className="w-5 h-5" />}
                                  {role === 'Worker' && <Briefcase className="w-5 h-5" />}
                                  {role === 'Admin' && <Settings className="w-5 h-5" />}
                                </div>
                                <div>
                                  <p className="text-[10px] text-gray-400 font-black uppercase tracking-[0.15em] mb-0.5">Selected Role</p>
                                  <p className="text-sm font-black text-gray-900">{role}</p>
                                </div>
                                <button 
                                  type="button"
                                  onClick={() => setView('ROLE_SELECTION')}
                                  className="ml-auto text-[10px] font-black text-red-700 hover:text-red-800 uppercase tracking-widest border-b-2 border-red-700/20 hover:border-red-700 transition-all"
                                >
                                  Change
                                </button>
                              </div>

                              <div className="space-y-12">
                                {/* Section: Personal Information */}
                                <div className="space-y-6">
                                  <div className="flex items-center gap-3">
                                    <div className="w-1.5 h-6 bg-red-700 rounded-full" />
                                    <h3 className="text-[14px] font-black text-gray-900 uppercase tracking-[0.25em]">Personal Information</h3>
                                  </div>
                                  <div className="grid grid-cols-1 gap-6">
                                    <div>
                                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2.5 block">Full Name</label>
                                      <input
                                        type="text"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder="John Doe"
                                        className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:border-red-700 focus:bg-white focus:ring-4 focus:ring-red-700/5 outline-none transition-all text-gray-900 text-sm font-medium placeholder:text-gray-300"
                                        required
                                      />
                                    </div>
                                  </div>
                                </div>

                                {/* Section: Contact Details */}
                                <div className="space-y-6">
                                  <div className="flex items-center gap-3">
                                    <div className="w-1.5 h-6 bg-red-700 rounded-full" />
                                    <h3 className="text-[14px] font-black text-gray-900 uppercase tracking-[0.25em]">Contact Details</h3>
                                  </div>
                                  <div className="grid grid-cols-1 gap-6">
                                    <div>
                                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2.5 block">Email Address</label>
                                      <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="support@emergencyhub.com"
                                        className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:border-red-700 focus:bg-white focus:ring-4 focus:ring-red-700/5 outline-none transition-all text-gray-900 text-sm font-medium placeholder:text-gray-300"
                                        required
                                      />
                                    </div>
                                    <div>
                                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2.5 block">Phone Number</label>
                                      <input
                                        type="tel"
                                        value={phone}
                                        onChange={(e) => setPhone(e.target.value)}
                                        placeholder="+1 (800) EMERGENCY"
                                        className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:border-red-700 focus:bg-white focus:ring-4 focus:ring-red-700/5 outline-none transition-all text-gray-900 text-sm font-medium placeholder:text-gray-300"
                                        required
                                      />
                                    </div>
                                  </div>
                                </div>

                                {role === 'Worker' && (
                                  <div className="space-y-6">
                                    <div className="flex items-center gap-3">
                                      <div className="w-1.5 h-6 bg-red-700 rounded-full" />
                                      <h3 className="text-[14px] font-black text-gray-900 uppercase tracking-[0.25em]">Professional Info</h3>
                                    </div>
                                    <div className="grid grid-cols-1 gap-6">
                                      <div>
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2.5 block">Service Type</label>
                                        <div className="relative group">
                                          <select
                                            value={serviceType}
                                            onChange={(e) => setServiceType(e.target.value)}
                                            className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:border-red-700 focus:bg-white focus:ring-4 focus:ring-red-700/5 outline-none transition-all text-gray-900 text-sm font-medium appearance-none cursor-pointer"
                                            required
                                          >
                                            <option value="Plumbing">Plumber</option>
                                            <option value="Electrical">Electrician</option>
                                            <option value="Gas">Gas Specialist</option>
                                            <option value="Handyman">General Handyman</option>
                                            <option value="Locksmith">Locksmith</option>
                                            <option value="HVAC">HVAC Technician</option>
                                            <option value="Other">Other</option>
                                          </select>
                                          <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 group-hover:text-red-700 transition-colors">
                                            <ChevronLeft className="w-4 h-4 rotate-270" />
                                          </div>
                                        </div>
                                      </div>

                                      <div>
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2.5 block">Experience (Years)</label>
                                        <input
                                          type="number"
                                          value={experience}
                                          onChange={(e) => setExperience(e.target.value)}
                                          placeholder="5"
                                          className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:border-red-700 focus:bg-white focus:ring-4 focus:ring-red-700/5 outline-none transition-all text-gray-900 text-sm font-medium placeholder:text-gray-300"
                                          required={role === 'Worker'}
                                        />
                                      </div>

                                      <div>
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2.5 block">Location</label>
                                        <div className="relative">
                                          <input
                                            type="text"
                                            value={userLocation}
                                            onChange={(e) => setUserLocation(e.target.value)}
                                            placeholder="City, Area"
                                            className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:border-red-700 focus:bg-white focus:ring-4 focus:ring-red-700/5 outline-none transition-all text-gray-900 text-sm font-medium placeholder:text-gray-300 pl-12"
                                            required={role === 'Worker'}
                                          />
                                          <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                        </div>
                                      </div>

                                      <div>
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2.5 block">Profile Photo URL</label>
                                        <input
                                          type="url"
                                          value={image}
                                          onChange={(e) => setImage(e.target.value)}
                                          placeholder="https://example.com/photo.jpg"
                                          className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:border-red-700 focus:bg-white focus:ring-4 focus:ring-red-700/5 outline-none transition-all text-gray-900 text-sm font-medium placeholder:text-gray-300"
                                          required={role === 'Worker'}
                                        />
                                      </div>

                                      <div>
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2.5 block">ID Proof (Aadhar / License) URL</label>
                                        <input
                                          type="url"
                                          value={idProof}
                                          onChange={(e) => setIdProof(e.target.value)}
                                          placeholder="https://example.com/id-proof.jpg"
                                          className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:border-red-700 focus:bg-white focus:ring-4 focus:ring-red-700/5 outline-none transition-all text-gray-900 text-sm font-medium placeholder:text-gray-300"
                                          required={role === 'Worker'}
                                        />
                                      </div>
                                    </div>
                                  </div>
                                )}

                                <div className="space-y-6">
                                  <div className="flex items-center gap-3">
                                    <div className="w-1.5 h-6 bg-red-700 rounded-full" />
                                    <h3 className="text-[14px] font-black text-gray-900 uppercase tracking-[0.25em]">Security</h3>
                                  </div>
                                  <div className="grid grid-cols-1 gap-6">
                                    <div>
                                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2.5 block">Password</label>
                                      <input
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="••••••••"
                                        className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:border-red-700 focus:bg-white focus:ring-4 focus:ring-red-700/5 outline-none transition-all text-gray-900 text-sm font-medium placeholder:text-gray-300"
                                        required
                                      />
                                    </div>
                                    <div>
                                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2.5 block">Confirm Password</label>
                                      <input
                                        type="password"
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        placeholder="••••••••"
                                        className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:border-red-700 focus:bg-white focus:ring-4 focus:ring-red-700/5 outline-none transition-all text-gray-900 text-sm font-medium placeholder:text-gray-300"
                                        required
                                      />
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}

                          {isLogin && (
                            <div className="space-y-8">
                              <div>
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2.5 block">Email Address</label>
                                <input
                                  type="email"
                                  value={email}
                                  onChange={(e) => setEmail(e.target.value)}
                                  placeholder="support@emergencyhub.com"
                                  className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:border-red-700 focus:bg-white focus:ring-4 focus:ring-red-700/5 outline-none transition-all text-gray-900 text-sm font-medium placeholder:text-gray-300"
                                  required
                                />
                              </div>

                              <div className="relative">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2.5 block">Password</label>
                                <input
                                  type="password"
                                  value={password}
                                  onChange={(e) => setPassword(e.target.value)}
                                  placeholder="••••••••"
                                  className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:border-red-700 focus:bg-white focus:ring-4 focus:ring-red-700/5 outline-none transition-all text-gray-900 text-sm font-medium placeholder:text-gray-300"
                                  required
                                />
                                <button 
                                  type="button" 
                                  onClick={() => setView('FORGOT_PASSWORD')}
                                  className="absolute right-5 bottom-4.5 text-[10px] font-black text-red-700 hover:text-red-800 uppercase tracking-widest border-b-2 border-red-700/20 hover:border-red-700 transition-all"
                                >
                                  Forgot?
                                </button>
                              </div>
                            </div>
                          )}

                          <div className="pt-6">
                            <button
                              type="submit"
                              className="w-full bg-red-700 text-white py-4 rounded-xl font-bold text-sm shadow-lg active:scale-95 transition-transform"
                            >
                              {isLogin ? 'Sign In' : 'Create account'}
                            </button>
                          </div>
                        </form>
                      </motion.div>
                    )}

                    {view === 'FORGOT_PASSWORD' && (
                      <motion.div
                        key="forgot-password"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                      >
                        <form onSubmit={handleSubmit} className="space-y-8">
                          <div>
                            <label className="text-[10px] font-bold text-gray-900 uppercase tracking-wider mb-1 block">Email Address</label>
                            <input
                              type="email"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              placeholder="Enter your email"
                              className="w-full px-0 py-2 border-b border-gray-100 focus:border-red-700 outline-none transition-all text-gray-900 text-sm placeholder:text-gray-300"
                              required
                            />
                          </div>
                          <button
                            type="submit"
                            className="w-full bg-red-700 text-white py-4 rounded-xl font-bold text-sm shadow-lg active:scale-95 transition-transform"
                          >
                            Send
                          </button>
                        </form>
                      </motion.div>
                    )}

                    {view === 'ACTIVATE' && (
                      <motion.div
                        key="activate"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                      >
                        <form onSubmit={handleSubmit} className="space-y-10">
                          <div className="flex justify-center gap-3">
                            {otp.map((digit, idx) => (
                              <input
                                key={idx}
                                type="text"
                                maxLength={1}
                                value={digit}
                                onChange={(e) => {
                                  const newOtp = [...otp];
                                  newOtp[idx] = e.target.value;
                                  setOtp(newOtp);
                                  if (e.target.value && idx < 3) {
                                    (e.target.nextSibling as HTMLInputElement)?.focus();
                                  }
                                }}
                                className="w-12 h-12 bg-gray-50 border border-gray-100 rounded-lg text-center text-lg font-bold text-gray-900 focus:ring-1 focus:ring-red-700 outline-none transition-all"
                              />
                            ))}
                          </div>
                          <button
                            type="submit"
                            className="w-full bg-red-700 text-white py-4 rounded-xl font-bold text-sm shadow-lg active:scale-95 transition-transform"
                          >
                            Verify
                          </button>
                        </form>
                      </motion.div>
                    )}

                    {view === 'RESET_PASSWORD' && (
                      <motion.div
                        key="reset-password"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                      >
                        <form onSubmit={handleSubmit} className="space-y-6">
                          <div>
                            <label className="text-[10px] font-bold text-gray-900 uppercase tracking-wider mb-1 block">New Password</label>
                            <input
                              type="password"
                              value={password}
                              onChange={(e) => setPassword(e.target.value)}
                              placeholder="Enter new password"
                              className="w-full px-0 py-2 border-b border-gray-100 focus:border-red-700 outline-none transition-all text-gray-900 text-sm placeholder:text-gray-300"
                              required
                            />
                          </div>
                          <div>
                            <label className="text-[10px] font-bold text-gray-900 uppercase tracking-wider mb-1 block">Confirm Password</label>
                            <input
                              type="password"
                              value={confirmPassword}
                              onChange={(e) => setConfirmPassword(e.target.value)}
                              placeholder="Confirm new password"
                              className="w-full px-0 py-2 border-b border-gray-100 focus:border-red-700 outline-none transition-all text-gray-900 text-sm placeholder:text-gray-300"
                              required
                            />
                          </div>
                          <button
                            type="submit"
                            className="w-full bg-red-700 text-white py-4 rounded-xl font-bold text-sm shadow-lg active:scale-95 transition-transform"
                          >
                            Reset Password
                          </button>
                        </form>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Bottom Dark Section for Footer */}
              <div className="py-6 flex flex-col items-center justify-center px-8 bg-red-800/50">
                <p className="text-xs text-white/80">
                  {isLogin ? (
                    <>
                      Don't have an account?{' '}
                      <button
                        onClick={() => {
                          setIsLogin(false);
                          setView('ROLE_SELECTION');
                          setError('');
                        }}
                        className="text-white font-bold hover:underline"
                      >
                        Create account
                      </button>
                    </>
                  ) : (
                    <>
                      Already have an account?{' '}
                      <button
                        onClick={() => {
                          setIsLogin(true);
                          setView('AUTH');
                          setError('');
                        }}
                        className="text-white font-bold hover:underline"
                      >
                        Sign In
                      </button>
                    </>
                  )}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <style dangerouslySetInnerHTML={{ __html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #f1f1f1;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #e5e5e5;
        }
      `}} />
    </div>
  );
}

import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  Shield, Menu, X, LogOut, Bell, Home, AlertCircle, 
  Users, Phone, User, History, MapPin, Briefcase, 
  TrendingUp, Activity, FileText, PieChart, Settings, Clock,
  MessageSquare, ChevronRight, HelpCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAppContext } from '../context/AppContext';

export function Header({ onMenuClick }: { onMenuClick?: () => void }) {
  const [showNotifications, setShowNotifications] = React.useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, notifications, markNotificationAsRead, clearNotifications, messages } = useAppContext();

  const userNotifications = notifications.filter(n => n.userId === user?.id);
  const unreadCount = userNotifications.filter(n => !n.read).length;

  // Do not show header on login, chat, or checkout pages
  const hiddenRoutes = ['/login', '/chat', '/checkout', '/messages'];
  if (hiddenRoutes.some(route => location.pathname.startsWith(route))) {
    return null;
  }

  const isDashboard = [
    '/', '/worker-dashboard', '/admin-dashboard', '/admin',
    '/emergency', '/requests', '/profile',
    '/incoming-requests', '/my-jobs',
    '/admin-users', '/admin-requests', '/admin-settings'
  ].includes(location.pathname);

  return (
    <header className="bg-white/80 backdrop-blur-xl border-b border-gray-100 sticky top-0 z-50 no-select">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Left: Menu or Back or Logo */}
          <div className="flex items-center gap-3">
            {onMenuClick && (
              <button 
                onClick={onMenuClick}
                className="p-2 text-gray-400 hover:text-red-600 transition-colors active:scale-90"
              >
                <Menu className="w-6 h-6" />
              </button>
            )}

            <Link to="/" className="flex items-center gap-2 group">
              <Shield className="w-7 h-7 text-red-600 group-hover:rotate-12 transition-transform" />
              <span className="text-base font-black tracking-tighter text-gray-900 uppercase">
                Emergency Hub
              </span>
            </Link>
          </div>

          {/* Right: Notification + Messages */}
          <div className="flex items-center gap-1">
            {user ? (
              <>
                <button 
                  onClick={() => navigate('/messages')}
                  className="p-2 text-gray-400 hover:text-red-600 transition-colors relative active:scale-90"
                >
                  <MessageSquare className="w-5 h-5" />
                  {messages.filter(m => m.receiverId === user?.id && !m.read).length > 0 && (
                    <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-600 rounded-full border-2 border-white"></span>
                  )}
                </button>
                
                <div className="relative">
                  <button 
                    onClick={() => setShowNotifications(!showNotifications)}
                    className="p-2 text-gray-400 hover:text-red-600 transition-colors relative active:scale-90"
                  >
                    <Bell className="w-5 h-5" />
                    {unreadCount > 0 && (
                      <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-600 rounded-full border-2 border-white"></span>
                    )}
                  </button>

                  <AnimatePresence>
                    {showNotifications && (
                      <>
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          onClick={() => setShowNotifications(false)}
                          className="fixed inset-0 z-[60]"
                        />
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.95 }}
                          className="absolute right-0 mt-2 w-80 bg-white rounded-3xl shadow-2xl border border-gray-100 z-[70] overflow-hidden"
                        >
                          <div className="p-5 border-b border-gray-50 flex items-center justify-between bg-gray-50/50">
                            <h3 className="text-xs font-black text-gray-900 uppercase tracking-widest">Notifications</h3>
                            {unreadCount > 0 && (
                              <span className="text-[10px] font-black text-red-600 bg-red-50 px-2.5 py-1 rounded-full uppercase tracking-widest">
                                {unreadCount} New
                              </span>
                            )}
                          </div>
                          <div className="max-h-[320px] overflow-y-auto">
                            {userNotifications.length > 0 ? (
                              userNotifications.map((notification) => (
                                <div 
                                  key={notification.id}
                                  onClick={() => {
                                    markNotificationAsRead(notification.id);
                                    if (notification.link) {
                                      navigate(notification.link);
                                      setShowNotifications(false);
                                    }
                                  }}
                                  className={`p-5 border-b border-gray-50 hover:bg-gray-50 transition-colors cursor-pointer group ${!notification.read ? 'bg-red-50/30' : ''}`}
                                >
                                  <div className="flex gap-4">
                                    <div className={`w-10 h-10 rounded-2xl flex items-center justify-center transition-all shrink-0 ${
                                      notification.type === 'success' ? 'bg-green-50 text-green-600' :
                                      notification.type === 'warning' ? 'bg-yellow-50 text-yellow-600' :
                                      notification.type === 'error' ? 'bg-red-50 text-red-600' :
                                      'bg-blue-50 text-blue-600'
                                    }`}>
                                      <Bell className="w-5 h-5" />
                                    </div>
                                    <div className="flex-1">
                                      <p className="text-sm font-black text-gray-900 leading-tight uppercase tracking-tight">{notification.title}</p>
                                      <p className="text-xs text-gray-500 mt-1 leading-relaxed">{notification.message}</p>
                                      <p className="text-[10px] font-bold text-gray-400 mt-2 uppercase tracking-widest">{new Date(notification.timestamp).toLocaleTimeString()}</p>
                                    </div>
                                  </div>
                                </div>
                              ))
                            ) : (
                              <div className="p-10 text-center">
                                <Bell className="w-10 h-10 text-gray-100 mx-auto mb-3" />
                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">No notifications yet</p>
                              </div>
                            )}
                          </div>
                          <div className="p-5 bg-gray-50/50 border-t border-gray-50">
                            <button 
                              onClick={() => {
                                clearNotifications();
                                setShowNotifications(false);
                              }}
                              className="w-full py-3.5 bg-gray-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-black transition-all shadow-lg shadow-gray-900/10"
                            >
                              Clear All
                            </button>
                          </div>
                        </motion.div>
                      </>
                    )}
                  </AnimatePresence>
                </div>
              </>
            ) : (
              <button 
                onClick={() => navigate('/login')}
                className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-red-700 transition-all shadow-lg shadow-red-600/20 active:scale-95"
              >
                <User className="w-3.5 h-3.5" />
                Sign In
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export function Sidebar({ isOpen, setIsOpen }: { isOpen: boolean; setIsOpen: (open: boolean) => void }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAppContext();

  // Do not show sidebar on login, chat, or checkout pages
  const hiddenRoutes = ['/login', '/chat', '/checkout', '/messages'];
  if (hiddenRoutes.some(route => location.pathname.startsWith(route))) {
    return null;
  }

  const navLinks = user?.role === 'Admin' ? [
    { name: 'Dashboard', path: '/admin-dashboard', icon: Clock },
    { name: 'User Management', path: '/admin-users', icon: Users },
    { name: 'Worker Management', path: '/admin-workers', icon: Briefcase },
    { name: 'Job Requests', path: '/admin-requests', icon: FileText },
    { name: 'System Analytics', path: '/admin-analytics', icon: PieChart },
    { name: 'Global Settings', path: '/admin-settings', icon: Settings },
    { name: 'My Profile', path: '/profile', icon: User },
  ] : user?.role === 'Worker' ? [
    { name: 'Dashboard', path: '/worker-dashboard', icon: Home },
    { name: 'Incoming Requests', path: '/incoming-requests', icon: Bell },
    { name: 'My Active Jobs', path: '/my-jobs', icon: Briefcase },
    { name: 'Earnings', path: '/earnings', icon: TrendingUp },
    { name: 'Messages', path: '/messages', icon: MessageSquare },
    { name: 'Profile Settings', path: '/profile', icon: User },
  ] : [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Emergency Services', path: '/emergency', icon: AlertCircle },
    { name: 'Request Help', path: '/request', icon: HelpCircle },
    { name: 'Find Helpers', path: '/helpers', icon: Users },
    { name: 'My Requests', path: '/requests', icon: History },
    { name: 'Messages', path: '/messages', icon: MessageSquare },
    { name: 'About Hub', path: '/about', icon: Shield },
    { name: 'Contact Support', path: '/contact', icon: Phone },
    { name: 'My Profile', path: '/profile', icon: User },
  ];

  const SidebarContent = () => (
    <div className="h-full flex flex-col bg-white border-r border-gray-100 no-select">
      <div className="p-8">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-red-600 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-red-600/20 group-hover:rotate-12 transition-transform">
            <Shield className="w-6 h-6" />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-black tracking-tighter text-gray-900 uppercase leading-none">
              Emergency
            </span>
            <span className="text-lg font-black tracking-tighter text-red-600 uppercase leading-none">
              Hub
            </span>
          </div>
        </Link>
      </div>

      <div className="flex-1 overflow-y-auto py-4 px-4 space-y-1">
        <p className="px-4 text-[10px] font-black uppercase tracking-widest text-gray-400 mb-6">Main Menu</p>
        {navLinks.map((link) => {
          const Icon = link.icon;
          const isActive = location.pathname === link.path;
          return (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`flex items-center justify-between px-5 py-4 rounded-2xl text-sm font-black transition-all active:scale-[0.98] group ${
                isActive 
                  ? 'bg-red-600 text-white shadow-xl shadow-red-600/20' 
                  : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <div className="flex items-center gap-4">
                <Icon className={`w-5 h-5 transition-transform group-hover:scale-110 ${isActive ? 'text-white' : 'text-gray-400'}`} />
                <span className="uppercase tracking-tight">{link.name}</span>
              </div>
              {!isActive && <ChevronRight className="w-4 h-4 text-gray-300 opacity-0 group-hover:opacity-100 transition-all" />}
            </Link>
          );
        })}
      </div>

      {user && (
        <div className="p-6 border-t border-gray-50">
          <div className="mb-6 p-4 bg-gray-50 rounded-3xl flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-xl border border-gray-100 flex items-center justify-center text-sm font-black text-red-600 shadow-sm overflow-hidden">
              {user.image ? (
                <img src={user.image} alt={user.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              ) : (
                user.name?.charAt(0) || '?'
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-black text-gray-900 uppercase truncate tracking-tight">{user.name}</p>
              <p className="text-[10px] font-bold text-gray-400 uppercase truncate tracking-widest">{user.role}</p>
            </div>
          </div>
          <button 
            onClick={() => {
              logout();
              navigate('/login', { state: { startView: 'ROLE_SELECTION' } });
            }}
            className="w-full flex items-center justify-center gap-3 py-4 bg-gray-900 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-black transition-all shadow-lg shadow-gray-900/10 active:scale-95"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block fixed inset-y-0 left-0 w-72 z-40">
        <SidebarContent />
      </aside>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[70] lg:hidden"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 w-[300px] bg-white z-[80] shadow-2xl lg:hidden"
            >
              <div className="absolute top-6 right-6">
                <button 
                  onClick={() => setIsOpen(false)}
                  className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 hover:text-gray-900 transition-colors active:scale-90"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <SidebarContent />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export function BottomNav() {
  const { user } = useAppContext();
  const location = useLocation();
  const navigate = useNavigate();

  if (!user) return null;

  const navItems = user.role === 'Admin' ? [
    { name: 'Home', path: '/admin-dashboard', icon: Home },
    { name: 'Users', path: '/admin-users', icon: Users },
    { name: 'Requests', path: '/admin-requests', icon: FileText },
    { name: 'Settings', path: '/admin-settings', icon: Settings },
  ] : user.role === 'Worker' ? [
    { name: 'Home', path: '/worker-dashboard', icon: Home },
    { name: 'Inbox', path: '/incoming-requests', icon: Bell },
    { name: 'Jobs', path: '/my-jobs', icon: Briefcase },
    { name: 'Profile', path: '/profile', icon: User },
  ] : [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Services', path: '/emergency', icon: AlertCircle },
    { name: 'Requests', path: '/requests', icon: History },
    { name: 'Profile', path: '/profile', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-gray-100 px-6 py-3 z-50 flex items-center justify-between pb-safe">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = location.pathname === item.path;
        return (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            className="flex flex-col items-center gap-1 group relative"
          >
            <div className={`p-2 rounded-2xl transition-all duration-300 ${isActive ? 'bg-red-50 text-red-600' : 'text-gray-400 group-active:scale-90'}`}>
              <Icon className="w-6 h-6" />
            </div>
            <span className={`text-[10px] font-black uppercase tracking-widest transition-colors ${isActive ? 'text-red-600' : 'text-gray-400'}`}>
              {item.name}
            </span>
            {isActive && (
              <motion.div 
                layoutId="bottomNavDot"
                className="absolute -top-1 w-1 h-1 bg-red-600 rounded-full"
              />
            )}
          </button>
        );
      })}
    </nav>
  );
}

export function Footer() {
  const location = useLocation();
  
  // Do not show footer on login, profile, chat, messages, or worker-related pages
  const hiddenRoutes = ['/login', '/profile', '/worker-dashboard', '/incoming-requests', '/my-jobs', '/earnings', '/chat', '/messages', '/checkout'];
  if (hiddenRoutes.some(route => location.pathname.startsWith(route))) {
    return null;
  }

  return (
    <footer className="bg-gray-50 border-t border-gray-100 py-16 mt-auto lg:ml-72">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Shield className="w-8 h-8 text-red-600" />
              <span className="text-xl font-black text-gray-900 uppercase tracking-tighter">Emergency Hub</span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed font-medium">
              Connecting you with trusted local experts for all your home emergencies.
              Fast, reliable, and secure 24/7 support across the nation.
            </p>
          </div>
          <div>
            <h3 className="text-[10px] font-black text-gray-900 uppercase tracking-widest mb-8">
              Quick Navigation
            </h3>
            <ul className="space-y-4">
              <li>
                <Link to="/" className="text-sm font-bold text-gray-500 hover:text-red-600 transition-colors uppercase tracking-tight">Home</Link>
              </li>
              <li>
                <Link to="/about" className="text-sm font-bold text-gray-500 hover:text-red-600 transition-colors uppercase tracking-tight">About Us</Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm font-bold text-gray-500 hover:text-red-600 transition-colors uppercase tracking-tight">Contact</Link>
              </li>
              <li>
                <Link to="/emergency" className="text-sm font-bold text-gray-500 hover:text-red-600 transition-colors uppercase tracking-tight">Emergency</Link>
              </li>
              <li>
                <Link to="/helpers" className="text-sm font-bold text-gray-500 hover:text-red-600 transition-colors uppercase tracking-tight">Helpers</Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-[10px] font-black text-gray-900 uppercase tracking-widest mb-8">
              Contact Support
            </h3>
            <ul className="space-y-4 text-sm font-bold text-gray-500 uppercase tracking-tight">
              <li>Email: support@emergencyhub.com</li>
              <li>Phone: +1 (800) EMERGENCY</li>
              <li>Address: 123 Safety St, Springfield</li>
            </ul>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-gray-200 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
            © {new Date().getFullYear()} Emergency Hub. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-[10px] font-black text-gray-400 hover:text-gray-900 uppercase tracking-widest">Privacy Policy</a>
            <a href="#" className="text-[10px] font-black text-gray-400 hover:text-gray-900 uppercase tracking-widest">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}


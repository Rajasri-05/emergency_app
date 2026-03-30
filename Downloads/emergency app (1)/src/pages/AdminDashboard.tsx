import React, { useState, useMemo, useEffect } from 'react';
import { 
  Check, X, User as UserIcon, Shield, AlertCircle, 
  Users, Briefcase, FileText, PieChart, Settings, 
  Trash2, Ban, CheckCircle, Clock, Search,
  TrendingUp, Activity, MapPin, Star, ChevronRight,
  ArrowLeft
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart as RePieChart, Pie, Cell
} from 'recharts';

type AdminTab = 'dashboard' | 'users' | 'workers' | 'requests' | 'analytics' | 'settings';

export function AdminDashboard() {
  const { 
    user, allUsers, requests, deleteUser, toggleUserApproval, deleteRequest,
    systemSettings, updateSystemSetting, serviceCategories, addCategory, removeCategory
  } = useAppContext();
  const location = useLocation();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');
  const [searchTerm, setSearchTerm] = useState('');
  const [newCategoryName, setNewCategoryName] = useState('');
  const [isAddingCategory, setIsAddingCategory] = useState(false);

  // Sync tab with URL
  useEffect(() => {
    const path = location.pathname;
    if (path === '/admin-dashboard') setActiveTab('dashboard');
    else if (path === '/admin-users') setActiveTab('users');
    else if (path === '/admin-workers') setActiveTab('workers');
    else if (path === '/admin-requests') setActiveTab('requests');
    else if (path === '/admin-analytics') setActiveTab('analytics');
    else if (path === '/admin-settings') setActiveTab('settings');
    else if (path === '/admin') setActiveTab('dashboard');
  }, [location.pathname]);

  const handleTabChange = (tab: AdminTab) => {
    setActiveTab(tab);
    if (tab === 'dashboard') navigate('/admin-dashboard');
    else if (tab === 'users') navigate('/admin-users');
    else if (tab === 'workers') navigate('/admin-workers');
    else if (tab === 'requests') navigate('/admin-requests');
    else if (tab === 'analytics') navigate('/admin-analytics');
    else if (tab === 'settings') navigate('/admin-settings');
    else navigate('/admin');
  };

  const filteredRequests = requests.filter(r => 
    r.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Stats Calculations
  const stats = {
    totalUsers: allUsers.filter(u => u.role === 'User').length,
    totalWorkers: allUsers.filter(u => u.role === 'Worker').length,
    activeRequests: requests.filter(r => ['Pending', 'Accepted', 'In Progress'].includes(r.status)).length,
    completedJobs: requests.filter(r => r.status === 'Completed' || r.status === 'Paid').length,
    pendingApprovals: allUsers.filter(u => u.role === 'Worker' && !u.isApproved).length
  };

  // Analytics Data
  const requestsByStatus = useMemo(() => {
    const counts: Record<string, number> = {};
    requests.forEach(r => {
      counts[r.status] = (counts[r.status] || 0) + 1;
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [requests]);

  const requestsByCategory = useMemo(() => {
    const counts: Record<string, number> = {};
    requests.forEach(r => {
      counts[r.type] = (counts[r.type] || 0) + 1;
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [requests]);

  const COLORS = ['#ef4444', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899'];

  const filteredUsers = allUsers.filter(u => 
    (u.name?.toLowerCase() || '').includes(searchTerm.toLowerCase()) || 
    (u.email?.toLowerCase() || '').includes(searchTerm.toLowerCase())
  );

  if (!user || user.role !== 'Admin') {
    return <Navigate to="/" />;
  }

  const renderDashboard = () => (
    <div className="space-y-8">
      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-4">
        {[
          { label: 'Total Users', value: stats.totalUsers, icon: Users, color: 'bg-blue-50 text-blue-600' },
          { label: 'Total Workers', value: stats.totalWorkers, icon: Briefcase, color: 'bg-green-50 text-green-600' },
          { label: 'Active Requests', value: stats.activeRequests, icon: Clock, color: 'bg-red-50 text-red-600' },
          { label: 'Completed Jobs', value: stats.completedJobs, icon: CheckCircle, color: 'bg-purple-50 text-purple-600' },
        ].map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm group hover:scale-[1.02] transition-transform"
          >
            <div className={`w-14 h-14 ${stat.color} rounded-[20px] flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform`}>
              <stat.icon className="w-7 h-7" />
            </div>
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 mb-2 leading-none">{stat.label}</p>
            <h4 className="text-3xl font-black text-gray-900 tracking-tighter">{stat.value}</h4>
          </motion.div>
        ))}
      </div>

      {/* Pending Approvals Alert */}
      {stats.pendingApprovals > 0 && (
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={() => handleTabChange('workers')}
          className="w-full bg-red-600 text-white p-8 rounded-[48px] shadow-2xl shadow-red-600/30 flex items-center justify-between group relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform duration-700 blur-2xl" />
          
          <div className="flex items-center gap-6 text-left relative z-10">
            <div className="w-16 h-16 bg-white/20 rounded-[24px] flex items-center justify-center shadow-inner">
              <AlertCircle className="w-8 h-8" />
            </div>
            <div>
              <h4 className="text-sm font-black uppercase tracking-[0.2em] mb-1">Pending Approvals</h4>
              <p className="text-[10px] font-bold opacity-80 uppercase tracking-[0.3em]">{stats.pendingApprovals} Workers awaiting review</p>
            </div>
          </div>
          <ChevronRight className="w-8 h-8 group-hover:translate-x-2 transition-transform relative z-10" />
        </motion.button>
      )}

      {/* Recent Activity Mini Chart */}
      <div className="bg-white p-10 rounded-[56px] border border-gray-100 shadow-sm relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-48 h-48 bg-red-50/30 rounded-full -mr-24 -mt-24 group-hover:scale-110 transition-transform duration-1000 blur-3xl" />
        
        <div className="flex items-center justify-between mb-10 relative z-10">
          <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">System Activity</h3>
          <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-green-600" />
          </div>
        </div>
        <div className="h-64 w-full relative z-10">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={requestsByCategory}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
              <XAxis dataKey="name" hide />
              <YAxis hide />
              <Tooltip 
                cursor={{ fill: 'rgba(239, 68, 68, 0.05)', radius: 8 }}
                contentStyle={{ 
                  borderRadius: '24px', 
                  border: 'none', 
                  boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', 
                  fontSize: '10px', 
                  fontWeight: '900',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  padding: '16px'
                }}
              />
              <Bar dataKey="value" fill="#ef4444" radius={[8, 8, 0, 0]} barSize={32} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );

  const renderUsers = () => (
    <div className="space-y-8">
      <div className="relative group">
        <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400 group-focus-within:text-red-600 transition-colors" />
        <input 
          type="text" 
          placeholder="Search users..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-white border-2 border-gray-100 rounded-[32px] py-6 pl-16 pr-8 text-sm font-black uppercase tracking-widest focus:border-red-600 outline-none transition-all shadow-sm"
        />
      </div>

      <div className="space-y-4">
        {filteredUsers.filter(u => u.role === 'User').map((u, i) => (
          <motion.div 
            key={u.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm flex items-center justify-between group hover:translate-x-1 transition-all"
          >
            <div className="flex items-center gap-5">
              <div className="w-16 h-16 bg-gray-50 rounded-[20px] flex items-center justify-center text-gray-400 font-black text-xl shadow-inner">
                {u.name?.charAt(0) || '?'}
              </div>
              <div>
                <h4 className="text-base font-black text-gray-900 uppercase tracking-tight mb-1">{u.name || 'Unknown User'}</h4>
                <p className="text-[10px] text-gray-400 font-black uppercase tracking-[0.2em]">{u.email}</p>
              </div>
            </div>
            <button 
              onClick={() => deleteUser(u.id)}
              className="w-12 h-12 bg-gray-50 text-gray-400 rounded-[16px] flex items-center justify-center hover:bg-red-50 hover:text-red-600 transition-all active:scale-90 shadow-sm"
            >
              <Trash2 className="w-6 h-6" />
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );

  const renderWorkers = () => (
    <div className="space-y-8">
      <div className="relative group">
        <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400 group-focus-within:text-red-600 transition-colors" />
        <input 
          type="text" 
          placeholder="Search workers..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-white border-2 border-gray-100 rounded-[32px] py-6 pl-16 pr-8 text-sm font-black uppercase tracking-widest focus:border-red-600 outline-none transition-all shadow-sm"
        />
      </div>

      <div className="space-y-6">
        {filteredUsers.filter(u => u.role === 'Worker').map((u, i) => (
          <motion.div 
            key={u.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm group hover:scale-[1.01] transition-all"
          >
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-6">
                <div className="w-20 h-20 bg-red-50 text-red-600 rounded-[24px] flex items-center justify-center text-2xl font-black shadow-inner overflow-hidden border-2 border-white">
                  {u.image ? (
                    <img src={u.image} alt={u.name || 'Worker'} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  ) : u.name?.charAt(0) || '?'}
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <h4 className="text-lg font-black text-gray-900 uppercase tracking-tight">{u.name || 'Unknown Worker'}</h4>
                    {u.isApproved && <CheckCircle className="w-5 h-5 text-blue-500 fill-blue-50/50" />}
                  </div>
                  <p className="text-[10px] text-gray-400 font-black uppercase tracking-[0.3em] mb-2 leading-none">{u.serviceType}</p>
                  <div className="flex items-center gap-3">
                    <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-[0.2em] ${u.isApproved ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                      {u.isApproved ? 'Approved' : 'Pending'}
                    </span>
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 flex items-center gap-1.5">
                      <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" /> {u.rating || 0}
                    </span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => deleteUser(u.id)}
                className="w-12 h-12 bg-gray-50 text-gray-400 rounded-[16px] flex items-center justify-center hover:bg-red-50 hover:text-red-600 transition-all active:scale-90 shadow-sm"
              >
                <Trash2 className="w-6 h-6" />
              </button>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              {!u.isApproved ? (
                <button
                  onClick={() => toggleUserApproval(u.id, true)}
                  className="col-span-2 flex items-center justify-center gap-3 py-5 bg-green-600 text-white rounded-[24px] font-black text-[10px] uppercase tracking-[0.3em] shadow-2xl shadow-green-600/30 active:scale-[0.98] transition-all"
                >
                  <Check className="w-5 h-5" />
                  Approve Worker
                </button>
              ) : (
                <button
                  onClick={() => toggleUserApproval(u.id, false)}
                  className="col-span-2 flex items-center justify-center gap-3 py-5 bg-gray-100 text-gray-600 rounded-[24px] font-black text-[10px] uppercase tracking-[0.3em] hover:bg-red-50 hover:text-red-600 active:scale-[0.98] transition-all"
                >
                  <Ban className="w-5 h-5" />
                  Revoke Approval
                </button>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );

  const renderRequests = () => (
    <div className="space-y-8">
      <div className="relative group">
        <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400 group-focus-within:text-red-600 transition-colors" />
        <input 
          type="text" 
          placeholder="Search requests..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-white border-2 border-gray-100 rounded-[32px] py-6 pl-16 pr-8 text-sm font-black uppercase tracking-widest focus:border-red-600 outline-none transition-all shadow-sm"
        />
      </div>

      <div className="space-y-4">
        {filteredRequests.map((r, i) => (
          <motion.div 
            key={r.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm group hover:translate-x-1 transition-all"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 bg-red-50 text-red-600 rounded-[20px] flex items-center justify-center shadow-inner">
                  <FileText className="w-7 h-7" />
                </div>
                <div>
                  <h4 className="text-base font-black text-gray-900 uppercase tracking-tight mb-1">{r.type}</h4>
                  <p className="text-[9px] text-gray-400 font-black uppercase tracking-[0.2em]">ID: {r.id.slice(0, 8)}</p>
                </div>
              </div>
              <span className={`px-3 py-1.5 rounded-full text-[9px] font-black uppercase tracking-[0.2em] ${
                r.status === 'Completed' || r.status === 'Paid' ? 'bg-green-100 text-green-700' :
                r.status === 'Rejected' ? 'bg-red-100 text-red-700' :
                'bg-blue-100 text-blue-700'
              }`}>
                {r.status}
              </span>
            </div>
            
            <div className="flex items-center gap-6 mb-8 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-red-600" />
                {r.location}
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-blue-600" />
                {new Date(r.timestamp).toLocaleDateString()}
              </div>
            </div>

            <button 
              onClick={() => deleteRequest(r.id)}
              className="w-full py-5 bg-gray-50 text-gray-400 rounded-[24px] font-black text-[10px] uppercase tracking-[0.3em] hover:bg-red-50 hover:text-red-600 active:scale-[0.98] transition-all flex items-center justify-center gap-3 shadow-sm"
            >
              <Trash2 className="w-5 h-5" />
              Remove Request
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );

  const renderAnalytics = () => (
    <div className="space-y-10 pb-12">
      {/* Requests by Status */}
      <div className="bg-white p-10 rounded-[56px] border border-gray-100 shadow-sm relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-48 h-48 bg-blue-50/30 rounded-full -mr-24 -mt-24 group-hover:scale-110 transition-transform duration-1000 blur-3xl" />
        
        <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 mb-10 relative z-10">Request Status Distribution</h3>
        <div className="h-80 w-full relative z-10">
          <ResponsiveContainer width="100%" height="100%">
            <RePieChart>
              <Pie
                data={requestsByStatus}
                cx="50%"
                cy="50%"
                innerRadius={70}
                outerRadius={100}
                paddingAngle={8}
                dataKey="value"
                stroke="none"
              >
                {requestsByStatus.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  borderRadius: '24px', 
                  border: 'none', 
                  boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', 
                  fontSize: '10px', 
                  fontWeight: '900',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  padding: '16px'
                }}
              />
            </RePieChart>
          </ResponsiveContainer>
        </div>
        <div className="grid grid-cols-2 gap-6 mt-8 relative z-10">
          {requestsByStatus.map((entry, index) => (
            <div key={index} className="flex items-center gap-3 bg-gray-50/50 p-3 rounded-[16px] border border-gray-100">
              <div className="w-4 h-4 rounded-full shadow-sm" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
              <span className="text-[9px] font-black uppercase tracking-[0.2em] text-gray-600">{entry.name}: {entry.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Requests by Category */}
      <div className="bg-white p-10 rounded-[56px] border border-gray-100 shadow-sm relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-48 h-48 bg-green-50/30 rounded-full -mr-24 -mt-24 group-hover:scale-110 transition-transform duration-1000 blur-3xl" />
        
        <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 mb-10 relative z-10">Requests by Category</h3>
        <div className="h-80 w-full relative z-10">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={requestsByCategory} layout="vertical" margin={{ left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f3f4f6" />
              <XAxis type="number" hide />
              <YAxis 
                dataKey="name" 
                type="category" 
                width={100} 
                tick={{ fontSize: 9, fontWeight: '900', fill: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.1em' }} 
                axisLine={false}
                tickLine={false}
              />
              <Tooltip 
                cursor={{ fill: 'rgba(59, 130, 246, 0.05)', radius: 8 }}
                contentStyle={{ 
                  borderRadius: '24px', 
                  border: 'none', 
                  boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', 
                  fontSize: '10px', 
                  fontWeight: '900',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  padding: '16px'
                }}
              />
              <Bar dataKey="value" fill="#3b82f6" radius={[0, 8, 8, 0]} barSize={24} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );

  const renderSettings = () => (
    <div className="space-y-10 pb-12">
      <div className="bg-white p-10 rounded-[56px] border border-gray-100 shadow-sm">
        <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 mb-8">Service Categories</h3>
        <div className="space-y-4">
          {serviceCategories.map((cat, i) => (
            <div key={i} className="flex items-center justify-between p-6 bg-gray-50 rounded-[24px] border border-gray-100 group hover:bg-white hover:shadow-md transition-all">
              <span className="text-sm font-black uppercase tracking-tight text-gray-900">{cat}</span>
              <div className="flex items-center gap-4">
                <span className="px-3 py-1 bg-green-100 text-green-700 text-[9px] font-black uppercase tracking-[0.2em] rounded-full">Active</span>
                <button 
                  onClick={() => removeCategory(cat)}
                  className="w-10 h-10 bg-white text-gray-400 hover:text-red-600 transition-all active:scale-90 rounded-[12px] flex items-center justify-center shadow-sm"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
          
          {isAddingCategory ? (
            <div className="flex gap-3 mt-6">
              <input 
                type="text" 
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
                placeholder="Category name..."
                className="flex-1 bg-gray-50 border-2 border-red-600/20 rounded-[24px] px-6 py-5 text-sm font-black uppercase tracking-widest outline-none focus:border-red-600 focus:bg-white transition-all shadow-inner"
                autoFocus
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && newCategoryName.trim()) {
                    addCategory(newCategoryName.trim());
                    setNewCategoryName('');
                    setIsAddingCategory(false);
                  } else if (e.key === 'Escape') {
                    setIsAddingCategory(false);
                  }
                }}
              />
              <button 
                onClick={() => {
                  if (newCategoryName.trim()) {
                    addCategory(newCategoryName.trim());
                    setNewCategoryName('');
                    setIsAddingCategory(false);
                  }
                }}
                className="w-16 h-16 bg-red-600 text-white rounded-[24px] flex items-center justify-center shadow-2xl shadow-red-600/30 active:scale-90 transition-all"
              >
                <Check className="w-7 h-7" />
              </button>
              <button 
                onClick={() => setIsAddingCategory(false)}
                className="w-16 h-16 bg-gray-100 text-gray-400 rounded-[24px] flex items-center justify-center hover:bg-gray-200 transition-all active:scale-90"
              >
                <X className="w-7 h-7" />
              </button>
            </div>
          ) : (
            <button 
              onClick={() => setIsAddingCategory(true)}
              className="w-full py-6 border-2 border-dashed border-gray-200 rounded-[32px] text-gray-400 font-black text-[10px] uppercase tracking-[0.3em] hover:border-red-600 hover:text-red-600 transition-all flex items-center justify-center gap-3 mt-6"
            >
              <Check className="w-5 h-5" />
              Add New Category
            </button>
          )}
        </div>
      </div>

      <div className="bg-white p-10 rounded-[56px] border border-gray-100 shadow-sm">
        <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 mb-8">System Settings</h3>
        <div className="space-y-8">
          {[
            { label: 'Maintenance Mode', key: 'maintenanceMode', value: systemSettings.maintenanceMode, description: 'Disable all user access for updates' },
            { label: 'Auto-Approval', key: 'autoApproval', value: systemSettings.autoApproval, description: 'Automatically approve new workers' },
          ].map((setting, i) => (
            <div key={i} className="flex items-center justify-between group">
              <div>
                <span className="text-sm font-black uppercase tracking-tight text-gray-900 block mb-1">{setting.label}</span>
                <p className="text-[9px] font-black uppercase tracking-[0.2em] text-gray-400">{setting.description}</p>
              </div>
              <button 
                onClick={() => updateSystemSetting(setting.key, !setting.value)}
                className={`w-16 h-8 rounded-full relative transition-all duration-500 shadow-inner ${setting.value ? 'bg-green-500' : 'bg-gray-200'}`}
              >
                <div className={`absolute top-1.5 w-5 h-5 bg-white rounded-full shadow-lg transition-all duration-500 ${setting.value ? 'right-1.5' : 'left-1.5'}`} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 pb-32 pt-12 px-6 no-select">
      {/* Header */}
      <section className="bg-white p-8 rounded-[40px] shadow-sm border border-gray-100 relative z-10 mb-8 overflow-hidden group">
        <div className="absolute top-0 right-0 w-64 h-64 bg-red-50/30 rounded-full -mr-32 -mt-32 group-hover:scale-110 transition-transform duration-1000 blur-3xl" />
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-red-600 rounded-[24px] flex items-center justify-center text-white shadow-2xl shadow-red-600/30">
              <Shield className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-3xl font-black text-gray-900 uppercase tracking-tighter leading-none mb-2">Admin Panel</h1>
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-red-600 flex items-center gap-2">
                <Activity className="w-3.5 h-3.5" />
                System Control & Analytics
              </p>
            </div>
          </div>
          <button 
            onClick={() => navigate('/profile')}
            className="w-14 h-14 bg-gray-50 rounded-[20px] flex items-center justify-center text-gray-900 shadow-sm border border-gray-100 hover:bg-gray-100 transition-all active:scale-90"
          >
            <Settings className="w-7 h-7" />
          </button>
        </div>
      </section>

      {/* Tab Navigation */}
      <div className="flex overflow-x-auto gap-3 mb-8 no-scrollbar pb-2">
        {[
          { id: 'dashboard', icon: Activity, label: 'Stats' },
          { id: 'users', icon: Users, label: 'Users' },
          { id: 'workers', icon: Briefcase, label: 'Workers' },
          { id: 'requests', icon: FileText, label: 'Orders' },
          { id: 'analytics', icon: PieChart, label: 'Charts' },
          { id: 'settings', icon: Settings, label: 'System' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => handleTabChange(tab.id as AdminTab)}
            className={`flex items-center gap-3 px-6 py-4 rounded-[24px] whitespace-nowrap transition-all active:scale-95 border ${
              activeTab === tab.id 
                ? 'bg-gray-900 text-white border-gray-900 shadow-xl shadow-gray-900/20' 
                : 'bg-white text-gray-400 border-gray-100 hover:border-gray-200'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            <span className="text-[10px] font-black uppercase tracking-widest">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Content Area */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            {activeTab === 'dashboard' && renderDashboard()}
            {activeTab === 'users' && renderUsers()}
            {activeTab === 'workers' && renderWorkers()}
            {activeTab === 'requests' && renderRequests()}
            {activeTab === 'analytics' && renderAnalytics()}
            {activeTab === 'settings' && renderSettings()}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

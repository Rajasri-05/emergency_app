import React from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { 
  Bell, 
  Briefcase, 
  Star, 
  Settings, 
  ChevronRight, 
  Power,
  Clock,
  CheckCircle2,
  TrendingUp,
  MessageSquare
} from 'lucide-react';

export function WorkerDashboard() {
  const { user, requests, updateWorkerStatus } = useAppContext();
  const navigate = useNavigate();

  if (!user || user.role !== 'Worker') {
    navigate('/');
    return null;
  }

  if (!user.serviceType) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
        <div className="bg-white p-8 rounded-[40px] shadow-xl border border-gray-100 text-center max-w-sm">
          <div className="w-20 h-20 bg-red-50 text-red-600 rounded-[32px] flex items-center justify-center mx-auto mb-6">
            <Briefcase className="w-10 h-10" />
          </div>
          <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tighter mb-4">Complete Your Profile</h2>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest leading-relaxed mb-8">
            Please select your professional role to start receiving emergency requests in your area.
          </p>
          <button 
            onClick={() => navigate('/profile')}
            className="w-full py-5 bg-red-600 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-red-600/20 active:scale-95 transition-all"
          >
            Set My Role Now
          </button>
        </div>
      </div>
    );
  }

  const newRequests = requests.filter(r => 
    r.status === 'Pending' && 
    (
      (r.targetWorkerId === user.id) || 
      (!r.targetWorkerId && r.type === user.serviceType)
    )
  );
  const activeJobs = requests.filter(r => r.workerId === user.id && (r.status === 'Accepted' || r.status === 'In Progress' || r.status === 'Completed'));
  const paidJobs = requests.filter(r => r.workerId === user.id && r.status === 'Paid');
  const pendingEarnings = requests.filter(r => r.workerId === user.id && r.status === 'Completed').length * 50;

  const stats = [
    { label: 'New Requests', value: newRequests.length, icon: Bell, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Active Jobs', value: activeJobs.length, icon: Briefcase, color: 'text-orange-600', bg: 'bg-orange-50' },
    { label: 'Pending', value: `$${pendingEarnings}`, icon: Clock, color: 'text-orange-600', bg: 'bg-orange-50' },
  ];

  const toggleStatus = (newStatus: 'Available' | 'Busy' | 'Offline') => {
    updateWorkerStatus(newStatus);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Available': return 'bg-green-600 text-white';
      case 'Busy': return 'bg-orange-500 text-white';
      case 'Offline': return 'bg-gray-500 text-white';
      default: return 'bg-gray-400 text-white';
    }
  };

  const getStatusBg = (status: string) => {
    switch (status) {
      case 'Available': return 'bg-green-50 border-green-100';
      case 'Busy': return 'bg-orange-50 border-orange-100';
      case 'Offline': return 'bg-gray-50 border-gray-100';
      default: return 'bg-gray-50 border-gray-100';
    }
  };

  const getStatusTextColor = (status: string) => {
    switch (status) {
      case 'Available': return 'text-green-700';
      case 'Busy': return 'text-orange-700';
      case 'Offline': return 'text-gray-700';
      default: return 'text-gray-700';
    }
  };

  return (
    <div className="flex flex-col gap-8 pb-32 pt-12 px-6 bg-gray-50 min-h-screen no-select">
      {/* Header */}
      <div className="bg-white p-8 rounded-[48px] border border-gray-100 shadow-sm relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-64 h-64 bg-red-50/30 rounded-full -mr-32 -mt-32 group-hover:scale-110 transition-transform duration-1000 blur-3xl" />
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 bg-red-600 rounded-[28px] flex items-center justify-center text-white shadow-2xl shadow-red-600/30 overflow-hidden border-[6px] border-white">
              {user.image ? (
                <img src={user.image} alt={user.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              ) : (
                <span className="text-2xl font-black">{user.name?.charAt(0) || '?'}</span>
              )}
            </div>
            <div>
              <h1 className="text-3xl font-black text-gray-900 uppercase tracking-tighter leading-none mb-2">
                Hello, {user.name?.split(' ')[0] || 'Worker'}
              </h1>
              <p className="text-[10px] font-black text-red-600 uppercase tracking-[0.3em] flex items-center gap-2">
                <Briefcase className="w-3.5 h-3.5" />
                {user.serviceType || 'Service Provider'}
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
      </div>

      {/* Availability Selector */}
      <div className={`p-8 rounded-[48px] border transition-all duration-500 shadow-sm ${getStatusBg(user.status || 'Available')}`}>
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className={`w-14 h-14 rounded-[20px] flex items-center justify-center transition-all duration-500 shadow-sm ${getStatusColor(user.status || 'Available')}`}>
                <Power className="w-7 h-7" />
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-1">Current Status</p>
                <h2 className={`text-xl font-black uppercase tracking-tight ${getStatusTextColor(user.status || 'Available')}`}>
                  {user.status || 'Available'}
                </h2>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-3">
            {(['Available', 'Busy', 'Offline'] as const).map((status) => (
              <button
                key={status}
                onClick={() => toggleStatus(status)}
                className={`py-4 rounded-[20px] font-black text-[9px] uppercase tracking-[0.2em] transition-all active:scale-95 border ${
                  user.status === status 
                    ? 'bg-gray-900 text-white border-gray-900 shadow-2xl shadow-gray-900/20' 
                    : 'bg-white text-gray-400 border-gray-100 hover:border-gray-200 shadow-sm'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm flex flex-col items-center text-center group">
            <div className={`w-12 h-12 ${stat.bg} ${stat.color} rounded-[16px] flex items-center justify-center mb-3 group-hover:scale-110 transition-transform shadow-sm`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <p className="text-2xl font-black text-gray-900 tracking-tighter">{stat.value}</p>
            <p className="text-[8px] font-black text-gray-400 uppercase tracking-[0.2em] mt-1 leading-none">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-3 gap-4">
        <button 
          onClick={() => navigate('/incoming-requests')}
          className="p-6 bg-gray-900 text-white rounded-[32px] flex flex-col items-center gap-3 hover:bg-black transition-all active:scale-[0.98] shadow-2xl shadow-gray-900/20"
        >
          <div className="w-10 h-10 bg-white/10 rounded-[12px] flex items-center justify-center">
            <Bell className="w-5 h-5 text-white" />
          </div>
          <div className="text-center">
            <p className="text-[9px] font-black uppercase tracking-[0.2em]">Requests</p>
            <p className="text-[8px] text-gray-400 font-bold uppercase tracking-[0.2em] mt-1">{newRequests.length} New</p>
          </div>
        </button>

        <button 
          onClick={() => navigate('/my-jobs')}
          className="p-6 bg-red-600 text-white rounded-[32px] flex flex-col items-center gap-3 hover:bg-red-700 transition-all active:scale-[0.98] shadow-2xl shadow-red-600/30"
        >
          <div className="w-10 h-10 bg-white/10 rounded-[12px] flex items-center justify-center">
            <Briefcase className="w-5 h-5 text-white" />
          </div>
          <div className="text-center">
            <p className="text-[9px] font-black uppercase tracking-[0.2em]">My Jobs</p>
            <p className="text-[8px] text-gray-100 font-bold uppercase tracking-[0.2em] mt-1">{activeJobs.length} Active</p>
          </div>
        </button>

        <button 
          onClick={() => navigate('/profile')}
          className="p-6 bg-blue-600 text-white rounded-[32px] flex flex-col items-center gap-3 hover:bg-blue-700 transition-all active:scale-[0.98] shadow-2xl shadow-blue-600/30"
        >
          <div className="w-10 h-10 bg-white/10 rounded-[12px] flex items-center justify-center">
            <Settings className="w-5 h-5 text-white" />
          </div>
          <div className="text-center">
            <p className="text-[9px] font-black uppercase tracking-[0.2em]">Profile</p>
            <p className="text-[8px] text-gray-100 font-bold uppercase tracking-[0.2em] mt-1">Settings</p>
          </div>
        </button>
      </div>

      {/* Recent Earnings Preview */}
      <div className="bg-white p-8 rounded-[48px] border border-gray-100 shadow-sm relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-green-50/30 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform duration-700 blur-2xl" />
        
        <div className="relative z-10 flex items-center justify-between mb-8">
          <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">Earnings Overview</h3>
          <button 
            onClick={() => navigate('/earnings')}
            className="text-[10px] font-black uppercase tracking-[0.2em] text-red-600 hover:translate-x-1 transition-all flex items-center gap-2"
          >
            View All <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-green-50 text-green-600 rounded-[24px] flex items-center justify-center shadow-sm border border-green-100">
              <TrendingUp className="w-8 h-8" />
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-1">Today's Total</p>
              <h4 className="text-3xl font-black text-gray-900 tracking-tighter">${user.earnings?.daily || 0}</h4>
            </div>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-1">Jobs Done</p>
            <p className="text-xl font-black text-gray-900 tracking-tighter">{paidJobs.length}</p>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="space-y-6">
        <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 ml-4">Recent Activity</h3>
        {paidJobs.length > 0 ? (
          <div className="space-y-4">
            {paidJobs.slice(0, 3).map((job) => (
              <div key={job.id} className="bg-white p-6 rounded-[32px] border border-gray-100 flex items-center justify-between shadow-sm hover:translate-x-1 transition-all group">
                <div className="flex items-center gap-5">
                  <div className="w-12 h-12 bg-gray-50 rounded-[16px] flex items-center justify-center text-gray-400 group-hover:text-green-600 transition-colors shadow-inner">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm font-black text-gray-900 uppercase tracking-tight mb-1">{job.userName}</p>
                    <p className="text-[9px] font-black text-gray-400 uppercase tracking-[0.2em]">{job.type} • Paid</p>
                  </div>
                </div>
                <p className="text-sm font-black text-green-600 tracking-tight">+$50.00</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white p-12 rounded-[48px] text-center border border-dashed border-gray-200">
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="w-8 h-8 text-gray-300" />
            </div>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">No recent activity found</p>
          </div>
        )}
      </div>
    </div>

  );
}

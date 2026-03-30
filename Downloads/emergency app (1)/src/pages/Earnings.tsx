import React from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { 
  TrendingUp, 
  Calendar, 
  DollarSign,
  ArrowUpRight,
  Briefcase,
  History,
  Clock
} from 'lucide-react';

export function Earnings() {
  const { user, requests } = useAppContext();
  const navigate = useNavigate();

  if (!user || user.role !== 'Worker') {
    navigate('/');
    return null;
  }

  const completedJobs = requests.filter(r => r.workerId === user.id && (r.status === 'Completed' || r.status === 'Paid'));
  const pendingEarnings = requests.filter(r => r.workerId === user.id && r.status === 'Completed').length * 50;
  const earnings = user.earnings || { daily: 0, weekly: 0, total: 0 };

  const stats = [
    { label: 'Daily', value: earnings.daily, icon: TrendingUp, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Pending', value: pendingEarnings, icon: Clock, color: 'text-orange-600', bg: 'bg-orange-50' },
    { label: 'Total', value: earnings.total, icon: DollarSign, color: 'text-red-600', bg: 'bg-red-50' },
  ];

  return (
    <div className="flex flex-col gap-6 pb-24 pt-6 px-4">
      {/* Header */}
      <div className="flex items-center gap-4">
        <div>
          <h1 className="text-xl font-black text-gray-900 uppercase tracking-tighter">Earnings</h1>
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Track your income</p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-3">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white p-4 rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center text-center">
            <div className={`w-10 h-10 ${stat.bg} ${stat.color} rounded-xl flex items-center justify-center mb-3`}>
              <stat.icon className="w-5 h-5" />
            </div>
            <p className="text-lg font-black text-gray-900">${stat.value}</p>
            <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Earnings Chart Placeholder */}
      <div className="bg-gray-900 text-white p-8 rounded-[40px] relative overflow-hidden shadow-2xl shadow-gray-900/30">
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-8">
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">Total Balance</p>
              <h2 className="text-4xl font-black">${earnings.total}</h2>
            </div>
            <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
              <ArrowUpRight className="w-6 h-6 text-green-400" />
            </div>
          </div>
          
          <div className="flex items-end gap-2 h-32">
            {[40, 70, 45, 90, 65, 80, 100].map((height, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full bg-white/10 rounded-t-lg transition-all hover:bg-red-500/50 cursor-pointer" style={{ height: `${height}%` }} />
                <span className="text-[8px] font-black text-gray-500 uppercase tracking-widest">
                  {['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/10 rounded-full -mr-32 -mt-32 blur-3xl" />
      </div>

      {/* Job History */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-black uppercase tracking-widest text-gray-900">Job History</h3>
          <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-400">
            <Briefcase className="w-3 h-3" />
            {completedJobs.length} Jobs
          </div>
        </div>
        
        {completedJobs.length > 0 ? (
          completedJobs.map((job) => (
            <div key={job.id} className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-400">
                  <History className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xs font-black text-gray-900 uppercase tracking-tight">{job.userName}</h4>
                  <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">{job.type} • {new Date(job.timestamp).toLocaleDateString()}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`text-sm font-black ${job.status === 'Paid' ? 'text-green-600' : 'text-orange-600'}`}>
                  {job.status === 'Paid' ? '+$50.00' : 'Pending'}
                </p>
                <p className="text-[8px] font-black text-gray-300 uppercase tracking-widest">{job.status}</p>
              </div>
            </div>
          ))
        ) : (
          <div className="bg-gray-50 p-12 rounded-[40px] text-center border border-dashed border-gray-200">
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">No earnings history yet</p>
          </div>
        )}
      </div>
    </div>
  );
}

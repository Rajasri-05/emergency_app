import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { 
  Briefcase, 
  MapPin, 
  Clock, 
  ChevronLeft, 
  CheckCircle2, 
  Play,
  History,
  Phone,
  MessageSquare,
  Lock,
  X
} from 'lucide-react';

export function MyJobs() {
  const { user, requests, startJob, verifyOtpAndCompleteJob } = useAppContext();
  const navigate = useNavigate();
  const [showOtpModal, setShowOtpModal] = React.useState<string | null>(null);
  const [otpValue, setOtpValue] = React.useState('');
  const [otpError, setOtpError] = React.useState('');

  if (!user || user.role !== 'Worker') {
    navigate('/');
    return null;
  }

  const activeJobs = requests.filter(r => r.workerId === user.id && (r.status === 'Accepted' || r.status === 'In Progress' || r.status === 'Completed'));
  const historyJobs = requests.filter(r => r.workerId === user.id && (r.status === 'Paid' || r.status === 'Rejected'));

  const handleStart = (id: string) => {
    startJob(id);
  };

  const handleComplete = (id: string) => {
    setShowOtpModal(id);
    setOtpValue('');
    setOtpError('');
  };

  const handleVerifyOtp = () => {
    if (!showOtpModal) return;
    
    const result = verifyOtpAndCompleteJob(showOtpModal, otpValue);
    if (result.success) {
      setShowOtpModal(null);
    } else {
      setOtpError(result.message);
    }
  };

  return (
    <div className="flex flex-col gap-6 pb-24 pt-6 px-4">
      {/* Header */}
      <div className="flex items-center gap-4">
        <div>
          <h1 className="text-xl font-black text-gray-900 uppercase tracking-tighter">My Jobs</h1>
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{activeJobs.length} Active Jobs</p>
        </div>
      </div>

      {/* Active Jobs Section */}
      <div className="space-y-4">
        <h2 className="text-sm font-black uppercase tracking-widest text-gray-900">Active Now</h2>
        <AnimatePresence mode="popLayout">
          {activeJobs.length > 0 ? (
            activeJobs.map((job) => (
              <motion.div 
                key={job.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-xl shadow-gray-100/50"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center">
                      <span className="text-lg font-black">{job.userName?.charAt(0)}</span>
                    </div>
                    <div>
                      <h3 className="text-sm font-black text-gray-900 uppercase tracking-tight">{job.userName}</h3>
                      <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">{job.type}</p>
                    </div>
                  </div>
                  <span className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest ${
                    job.status === 'In Progress' ? 'bg-green-50 text-green-600' : 
                    job.status === 'Completed' ? 'bg-blue-50 text-blue-600' :
                    'bg-orange-50 text-orange-600'
                  }`}>
                    {job.status === 'Completed' ? 'Done' : job.status}
                  </span>
                </div>

                <div className="space-y-4 mb-8">
                  <div className="flex items-start gap-3">
                    <p className="text-xs text-gray-600 leading-relaxed font-medium">{job.description}</p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-2 text-gray-400">
                      <MapPin className="w-4 h-4" />
                      <span className="text-[10px] font-black uppercase tracking-widest truncate">{job.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400">
                      <Clock className="w-4 h-4" />
                      <span className="text-[10px] font-black uppercase tracking-widest">{job.timeDuration}</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 mb-4">
                  <button className="flex-1 py-4 bg-gray-50 text-gray-600 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-gray-100 transition-all active:scale-95 flex items-center justify-center gap-2">
                    <Phone className="w-4 h-4" />
                    Call
                  </button>
                  <button 
                    onClick={() => navigate(`/chat/${job.userId}`)}
                    className="flex-1 py-4 bg-gray-50 text-gray-600 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-gray-100 transition-all active:scale-95 flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4" />
                    Chat
                  </button>
                </div>

                {job.status === 'Accepted' ? (
                  <button 
                    onClick={() => handleStart(job.id)}
                    className="w-full py-5 bg-gray-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-black transition-all active:scale-95 shadow-lg shadow-gray-900/20 flex items-center justify-center gap-2"
                  >
                    <Play className="w-4 h-4" />
                    Start Job
                  </button>
                ) : job.status === 'In Progress' ? (
                  <button 
                    onClick={() => handleComplete(job.id)}
                    className="w-full py-5 bg-green-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-green-700 transition-all active:scale-95 shadow-lg shadow-green-600/20 flex items-center justify-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Mark as Completed
                  </button>
                ) : (
                  <div className="w-full py-5 bg-blue-50 text-blue-600 rounded-2xl text-[10px] font-black uppercase tracking-widest border border-blue-100 flex items-center justify-center gap-2">
                    <Clock className="w-4 h-4" />
                    Waiting for Payment
                  </div>
                )}
              </motion.div>
            ))
          ) : (
            <div className="bg-gray-50 p-12 rounded-[40px] text-center border border-dashed border-gray-200 flex flex-col items-center gap-4">
              <div className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center text-gray-300">
                <Briefcase className="w-8 h-8" />
              </div>
              <div>
                <p className="text-sm font-black text-gray-900 uppercase tracking-tight mb-1">No Active Jobs</p>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Accept a request to get started</p>
              </div>
            </div>
          )}
        </AnimatePresence>
      </div>

      {/* OTP Verification Modal */}
      <AnimatePresence>
        {showOtpModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowOtpModal(null)}
              className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white w-full max-w-sm rounded-[48px] p-10 relative z-10 shadow-2xl"
            >
              <button 
                onClick={() => setShowOtpModal(null)}
                className="absolute top-8 right-8 w-10 h-10 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-400"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-gray-900 rounded-[32px] flex items-center justify-center mb-8 shadow-xl shadow-gray-900/20">
                  <Lock className="w-10 h-10 text-white" />
                </div>
                
                <h3 className="text-2xl font-black text-gray-900 uppercase tracking-tighter mb-2">Verify Completion</h3>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-10">Enter the 4-digit OTP provided by the user</p>

                <div className="w-full space-y-6">
                  <input 
                    type="text"
                    maxLength={4}
                    value={otpValue}
                    onChange={(e) => {
                      const val = e.target.value.replace(/\D/g, '');
                      setOtpValue(val);
                      if (otpError) setOtpError('');
                    }}
                    placeholder="0 0 0 0"
                    className="w-full py-6 bg-gray-50 rounded-[24px] text-center text-4xl font-black tracking-[0.5em] text-gray-900 border-2 border-transparent focus:border-gray-900 focus:bg-white transition-all outline-none placeholder:text-gray-200"
                  />

                  {otpError && (
                    <p className="text-[10px] font-black text-red-600 uppercase tracking-widest">{otpError}</p>
                  )}

                  <button 
                    onClick={handleVerifyOtp}
                    disabled={otpValue.length !== 4}
                    className="w-full py-6 bg-gray-900 text-white rounded-[24px] font-black uppercase text-xs tracking-[0.2em] shadow-xl shadow-gray-900/20 active:scale-95 transition-all disabled:opacity-50 disabled:scale-100"
                  >
                    Confirm & Complete
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Completed Jobs History */}
      <div className="space-y-4">
        <h2 className="text-sm font-black uppercase tracking-widest text-gray-900">History</h2>
        {historyJobs.length > 0 ? (
          historyJobs.map((job) => (
            <div key={job.id} className="bg-white p-5 rounded-3xl border border-gray-100 flex items-center justify-between opacity-70">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400">
                  <History className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-black text-gray-900 uppercase tracking-tight">{job.userName}</p>
                  <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">{job.type} • {job.status}</p>
                </div>
              </div>
              <p className={`text-xs font-black ${job.status === 'Paid' ? 'text-green-600' : 'text-red-600'}`}>
                {job.status === 'Paid' ? '+$50' : 'Rejected'}
              </p>
            </div>
          ))
        ) : (
          <div className="bg-gray-50 p-8 rounded-[32px] text-center border border-dashed border-gray-200">
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">No history yet</p>
          </div>
        )}
      </div>
    </div>
  );
}

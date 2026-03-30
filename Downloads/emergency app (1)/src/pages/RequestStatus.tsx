import React from 'react';
import { useAppContext } from '../context/AppContext';
import { motion } from 'motion/react';
import { History, Clock, CheckCircle2, AlertCircle, ArrowLeft, MessageSquare, Phone, Play, CreditCard, CheckCircle, Lock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function RequestStatus() {
  const { requests, mockHelpers } = useAppContext();
  const navigate = useNavigate();

  const getWorkerName = (workerId?: string) => {
    if (!workerId) return 'General Help';
    return mockHelpers.find(h => h.id === workerId)?.name || 'Unknown Worker';
  };

  const handleChat = (workerId?: string) => {
    if (workerId) {
      navigate(`/chat/${workerId}`);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 pb-24 no-select">
      {/* Header */}
      <section className="px-6 pt-12 pb-10 bg-white rounded-b-[48px] shadow-sm border-b border-gray-100 relative z-10">
        <div className="flex items-center gap-5">
          <div>
            <h1 className="text-3xl font-black text-gray-900 uppercase tracking-tighter leading-none mb-1.5">
              Active Status
            </h1>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">
              Track your service requests
            </p>
          </div>
        </div>
      </section>

      {/* Requests List */}
      <section className="px-6 mt-10">
        {requests.length > 0 ? (
          <div className="space-y-8">
            {requests.map((req, idx) => (
              <motion.div
                key={req.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm hover:shadow-xl transition-all group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gray-50 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700" />
                
                <div className="flex items-center justify-between mb-8 relative z-10">
                  <div className="flex items-center gap-4">
                    <div className={`w-14 h-14 rounded-[20px] flex items-center justify-center shadow-sm ${
                      req.status === 'Paid' ? 'bg-blue-50 text-blue-600 border border-blue-100' :
                      req.status === 'Completed' ? 'bg-green-50 text-green-600 border border-green-100' : 
                      req.status === 'In Progress' ? 'bg-orange-50 text-orange-600 border border-orange-100' :
                      req.status === 'Accepted' ? 'bg-blue-50 text-blue-600 border border-blue-100' :
                      req.status === 'Rejected' ? 'bg-red-50 text-red-600 border border-red-100' :
                      'bg-yellow-50 text-yellow-600 border border-yellow-100'
                    }`}>
                      {req.status === 'Paid' ? <CheckCircle2 className="w-6 h-6" /> :
                       req.status === 'Completed' ? <CheckCircle2 className="w-6 h-6" /> : 
                       req.status === 'In Progress' ? <Play className="w-6 h-6" /> :
                       req.status === 'Accepted' ? <MessageSquare className="w-6 h-6" /> :
                       req.status === 'Rejected' ? <AlertCircle className="w-6 h-6" /> :
                       <Clock className="w-6 h-6" />}
                    </div>
                    <div>
                      <h4 className="text-base font-black text-gray-900 uppercase tracking-tight mb-1">{req.type}</h4>
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{new Date(req.timestamp).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <span className={`px-3 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest shadow-sm ${
                    req.status === 'Paid' ? 'bg-blue-600 text-white' :
                    req.status === 'Completed' ? 'bg-green-600 text-white' : 
                    req.status === 'In Progress' ? 'bg-orange-500 text-white' :
                    req.status === 'Accepted' ? 'bg-blue-500 text-white' :
                    req.status === 'Rejected' ? 'bg-red-600 text-white' :
                    'bg-yellow-500 text-white'
                  }`}>
                    {req.status}
                  </span>
                </div>
                
                <div className="space-y-4 relative z-10">
                  <div className="flex items-center justify-between py-3 border-b border-gray-50">
                    <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Expert</p>
                    <p className="text-sm font-black text-gray-900 uppercase tracking-tight">{getWorkerName(req.workerId)}</p>
                  </div>
                  <div className="flex items-center justify-between py-3 border-b border-gray-50">
                    <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Duration</p>
                    <p className="text-sm font-black text-gray-900 uppercase tracking-tight">{req.timeDuration || 'N/A'}</p>
                  </div>
                  <div className="flex items-center justify-between py-3">
                    <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Priority</p>
                    <span className={`text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-lg ${
                      req.priority === 'High' ? 'text-red-600 bg-red-50' : 'text-blue-600 bg-blue-50'
                    }`}>
                      {req.priority}
                    </span>
                  </div>
                </div>

                {(req.status === 'Accepted' || req.status === 'In Progress') && req.otp && (
                  <div className="mt-8 p-6 bg-gray-900 rounded-[32px] relative overflow-hidden group shadow-2xl shadow-gray-900/30">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-700" />
                    <div className="relative z-10 flex flex-col items-center text-center">
                      <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center mb-3">
                        <Lock className="w-5 h-5 text-white" />
                      </div>
                      <h5 className="text-[10px] font-black uppercase tracking-[0.2em] text-white/50 mb-4">Completion OTP</h5>
                      <div className="flex gap-2 mb-4">
                        {req.otp.split('').map((digit, i) => (
                          <div key={i} className="w-10 h-14 bg-white/10 rounded-xl flex items-center justify-center border border-white/20 shadow-inner">
                            <span className="text-xl font-black text-white">{digit}</span>
                          </div>
                        ))}
                      </div>
                      <p className="text-[8px] font-bold text-white/30 uppercase tracking-widest leading-relaxed max-w-[200px]">
                        Share with expert only after completion.
                      </p>
                    </div>
                  </div>
                )}

                {(req.status === 'Accepted' || req.status === 'In Progress') && (
                  <div className="mt-10 grid grid-cols-2 gap-4 relative z-10">
                    <button 
                      onClick={() => handleChat(req.workerId)}
                      className="flex items-center justify-center gap-3 py-5 bg-blue-600 text-white rounded-[24px] font-black text-[10px] uppercase tracking-widest shadow-xl shadow-blue-600/20 active:scale-95 transition-all"
                    >
                      <MessageSquare className="w-5 h-5" />
                      Chat
                    </button>
                    <button className="flex items-center justify-center gap-3 py-5 bg-gray-900 text-white rounded-[24px] font-black text-[10px] uppercase tracking-widest shadow-xl shadow-gray-900/20 active:scale-95 transition-all">
                      <Phone className="w-5 h-5" />
                      Call
                    </button>
                  </div>
                )}

                {req.status === 'In Progress' && (
                  <div className="mt-8 space-y-3 relative z-10">
                    <div className="p-5 bg-orange-50 rounded-[24px] flex items-start gap-3 border border-orange-100">
                      <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-sm shrink-0">
                        <Play className="w-4 h-4 text-orange-500" />
                      </div>
                      <div>
                        <h5 className="text-[9px] font-black uppercase tracking-widest text-gray-900 mb-1">Service In Progress</h5>
                        <p className="text-[9px] font-bold text-gray-400 uppercase tracking-wider leading-relaxed">
                          The expert has arrived and is currently working on your request. Please share the OTP once the work is done.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {req.status === 'Completed' && (
                  <div className="mt-8 space-y-3 relative z-10">
                    <div className="p-5 bg-green-50 rounded-[24px] flex items-start gap-3 border border-green-100">
                      <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-sm shrink-0">
                        <CheckCircle2 className="w-4 h-4 text-green-500" />
                      </div>
                      <div>
                        <h5 className="text-[9px] font-black uppercase tracking-widest text-gray-900 mb-1">Job Completed</h5>
                        <p className="text-[9px] font-bold text-gray-400 uppercase tracking-wider leading-relaxed">
                          The expert has finished the job. Please process the payment of $50 to finalize.
                        </p>
                      </div>
                    </div>
                    <button 
                      onClick={() => navigate(`/checkout/${req.id}`)}
                      className="w-full py-5 bg-gray-900 text-white rounded-2xl font-black uppercase text-[10px] tracking-[0.2em] shadow-2xl shadow-gray-900/30 active:scale-95 transition-all flex items-center justify-center gap-2"
                    >
                      <CreditCard className="w-4 h-4" />
                      Pay $50 Now
                    </button>
                  </div>
                )}

                {req.status === 'Paid' && (
                  <div className="mt-8 p-5 bg-blue-50 rounded-[24px] flex items-start gap-3 border border-blue-100 relative z-10">
                    <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-sm shrink-0">
                      <CheckCircle2 className="w-4 h-4 text-blue-500" />
                    </div>
                    <div>
                      <h5 className="text-[9px] font-black uppercase tracking-widest text-gray-900 mb-1">Payment Successful</h5>
                      <p className="text-[9px] font-bold text-gray-400 uppercase tracking-wider leading-relaxed">
                        Thank you! Your payment has been received. The expert has been notified.
                      </p>
                    </div>
                  </div>
                )}

                {req.status === 'Pending' && (
                  <div className="mt-8 p-5 bg-gray-50 rounded-[24px] flex items-start gap-3 border border-gray-100 relative z-10">
                    <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-sm shrink-0">
                      <AlertCircle className="w-4 h-4 text-yellow-500" />
                    </div>
                    <div>
                      <h5 className="text-[9px] font-black uppercase tracking-widest text-gray-900 mb-1">Awaiting Response</h5>
                      <p className="text-[9px] font-bold text-gray-400 uppercase tracking-wider leading-relaxed">
                        An expert is reviewing your request. You'll be notified immediately once they accept.
                      </p>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-24 text-center"
          >
            <div className="w-16 h-16 bg-white rounded-[24px] flex items-center justify-center mx-auto mb-4 shadow-sm border border-gray-100 border-dashed">
              <History className="w-6 h-6 text-gray-200" />
            </div>
            <h3 className="text-base font-black text-gray-900 uppercase tracking-tighter mb-1">No active requests</h3>
            <p className="text-[9px] text-gray-400 font-black uppercase tracking-widest leading-relaxed">You haven't made any emergency<br />requests yet.</p>
          </motion.div>
        )}
      </section>
    </div>
  );
}

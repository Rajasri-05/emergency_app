import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  CreditCard, 
  ShieldCheck, 
  CheckCircle2, 
  Lock,
  Smartphone,
  Wallet,
  ArrowRight
} from 'lucide-react';

export function Checkout() {
  const { requestId } = useParams();
  const { requests, mockHelpers, payRequest } = useAppContext();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'apple' | 'google' | 'cash'>('card');

  const request = requests.find(r => r.id === requestId);
  const worker = mockHelpers.find(h => h.id === request?.workerId);

  if (!request || request.status !== 'Completed') {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-8 text-center">
        <div className="w-20 h-20 bg-white rounded-3xl shadow-sm flex items-center justify-center mb-6">
          <Lock className="w-10 h-10 text-gray-300" />
        </div>
        <h2 className="text-xl font-black uppercase tracking-tighter text-gray-900 mb-2">Invalid Session</h2>
        <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-8">This payment session is no longer active.</p>
        <button 
          onClick={() => navigate('/requests')}
          className="px-8 py-4 bg-gray-900 text-white rounded-2xl font-black uppercase text-[10px] tracking-widest active:scale-95 transition-all"
        >
          Back to Requests
        </button>
      </div>
    );
  }

  const handlePayment = async () => {
    setIsProcessing(true);
    
    // Simulate network delay for online payments, shorter for cash
    const delay = paymentMethod === 'cash' ? 1000 : 2500;
    await new Promise(resolve => setTimeout(resolve, delay));
    
    payRequest(request.id);
    setIsProcessing(false);
    setIsSuccess(true);
    
    // Auto redirect after success
    setTimeout(() => {
      navigate('/requests');
    }, 4000);
  };

  const serviceFee = 45.00;
  const platformFee = 5.00;
  const total = serviceFee + platformFee;

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <section className="px-8 pt-16 pb-10 bg-white rounded-b-[64px] shadow-sm border-b border-gray-100 relative z-10">
        <div className="flex items-center gap-6">
          <button 
            onClick={() => navigate(-1)}
            className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-400 hover:text-red-600 transition-all active:scale-90 shadow-sm border border-gray-100"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div>
            <h1 className="text-3xl font-black text-gray-900 uppercase tracking-tighter leading-none mb-1">
              Checkout
            </h1>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">
              Secure Payment Gateway
            </p>
          </div>
        </div>
      </section>

      <div className="px-6 mt-10 space-y-8">
        {/* Order Summary */}
        <section className="bg-white p-8 rounded-[40px] shadow-sm border border-gray-100">
          <h3 className="text-xs font-black uppercase tracking-widest text-gray-400 mb-6 border-b border-gray-50 pb-4">Order Summary</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-bold text-gray-900 uppercase tracking-tight">{request.type} Service</p>
                <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Expert: {worker?.name}</p>
              </div>
              <p className="text-sm font-black text-gray-900">${serviceFee.toFixed(2)}</p>
            </div>
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Platform Fee</p>
              <p className="text-sm font-black text-gray-900">${platformFee.toFixed(2)}</p>
            </div>
            <div className="pt-4 border-t border-dashed border-gray-100 flex items-center justify-between">
              <p className="text-xs font-black text-gray-900 uppercase tracking-widest">Total Amount</p>
              <p className="text-2xl font-black text-red-600">${total.toFixed(2)}</p>
            </div>
          </div>
        </section>

        {/* Payment Methods */}
        <section className="space-y-4">
          <h3 className="text-xs font-black uppercase tracking-widest text-gray-400 px-2">Select Payment Method</h3>
          <div className="grid grid-cols-1 gap-3">
            <button 
              onClick={() => setPaymentMethod('card')}
              className={`p-6 rounded-[32px] border-2 transition-all flex items-center justify-between ${
                paymentMethod === 'card' ? 'bg-white border-red-600 shadow-xl shadow-red-600/5' : 'bg-white border-transparent shadow-sm grayscale opacity-60'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${paymentMethod === 'card' ? 'bg-red-50 text-red-600' : 'bg-gray-50 text-gray-400'}`}>
                  <CreditCard className="w-6 h-6" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-black text-gray-900 uppercase tracking-tight">Credit / Debit Card</p>
                  <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Visa, Mastercard, Amex</p>
                </div>
              </div>
              {paymentMethod === 'card' && <CheckCircle2 className="w-5 h-5 text-red-600" />}
            </button>

            <button 
              onClick={() => setPaymentMethod('apple')}
              className={`p-6 rounded-[32px] border-2 transition-all flex items-center justify-between ${
                paymentMethod === 'apple' ? 'bg-white border-red-600 shadow-xl shadow-red-600/5' : 'bg-white border-transparent shadow-sm grayscale opacity-60'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${paymentMethod === 'apple' ? 'bg-red-50 text-red-600' : 'bg-gray-50 text-gray-400'}`}>
                  <Smartphone className="w-6 h-6" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-black text-gray-900 uppercase tracking-tight">Apple Pay</p>
                  <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Fast & Secure</p>
                </div>
              </div>
              {paymentMethod === 'apple' && <CheckCircle2 className="w-5 h-5 text-red-600" />}
            </button>

            <button 
              onClick={() => setPaymentMethod('google')}
              className={`p-6 rounded-[32px] border-2 transition-all flex items-center justify-between ${
                paymentMethod === 'google' ? 'bg-white border-red-600 shadow-xl shadow-red-600/5' : 'bg-white border-transparent shadow-sm grayscale opacity-60'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${paymentMethod === 'google' ? 'bg-red-50 text-red-600' : 'bg-gray-50 text-gray-400'}`}>
                  <Wallet className="w-6 h-6" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-black text-gray-900 uppercase tracking-tight">Google Pay (GPay)</p>
                  <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">One-tap payment</p>
                </div>
              </div>
              {paymentMethod === 'google' && <CheckCircle2 className="w-5 h-5 text-red-600" />}
            </button>

            <button 
              onClick={() => setPaymentMethod('cash')}
              className={`p-6 rounded-[32px] border-2 transition-all flex items-center justify-between ${
                paymentMethod === 'cash' ? 'bg-white border-red-600 shadow-xl shadow-red-600/5' : 'bg-white border-transparent shadow-sm grayscale opacity-60'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${paymentMethod === 'cash' ? 'bg-red-50 text-red-600' : 'bg-gray-50 text-gray-400'}`}>
                  <Wallet className="w-6 h-6" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-black text-gray-900 uppercase tracking-tight">Cash / Pay at Location</p>
                  <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Pay directly to the expert</p>
                </div>
              </div>
              {paymentMethod === 'cash' && <CheckCircle2 className="w-5 h-5 text-red-600" />}
            </button>
          </div>
        </section>

        {/* Pay Button */}
        <button 
          onClick={handlePayment}
          disabled={isProcessing || isSuccess}
          className={`w-full py-6 rounded-[32px] font-black uppercase text-xs tracking-[0.2em] shadow-2xl transition-all flex items-center justify-center gap-3 active:scale-95 ${
            isSuccess ? 'bg-green-500 text-white shadow-green-500/30' : 
            isProcessing ? 'bg-gray-900 text-white opacity-80 cursor-wait' : 
            paymentMethod === 'cash' ? 'bg-orange-600 text-white shadow-orange-600/30 hover:bg-orange-700' :
            'bg-gray-900 text-white shadow-gray-900/30 hover:bg-black'
          }`}
        >
          {isProcessing ? (
            <>
              <div className="w-5 h-5 border-4 border-white/30 border-t-white rounded-full animate-spin" />
              {paymentMethod === 'cash' ? 'Processing Cash Entry...' : 'Processing Payment...'}
            </>
          ) : isSuccess ? (
            <>
              <CheckCircle2 className="w-5 h-5" />
              {paymentMethod === 'cash' ? 'Cash Payment Recorded' : 'Payment Successful'}
            </>
          ) : (
            <>
              {paymentMethod === 'cash' ? 'Confirm Cash Payment' : `Pay $${total.toFixed(2)}`}
              <ArrowRight className="w-5 h-5" />
            </>
          )}
        </button>

        {/* Trust Badge */}
        <div className="flex items-center justify-center gap-3 text-[9px] font-black text-gray-400 uppercase tracking-widest">
          <ShieldCheck className="w-4 h-4 text-green-500" />
          SSL Secured & Encrypted Transaction
        </div>
      </div>

      {/* Success Modal Overlay */}
      <AnimatePresence>
        {isSuccess && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-gray-900/95 backdrop-blur-md z-[100] flex flex-col items-center justify-center p-10 text-center"
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", damping: 12 }}
              className={`w-32 h-32 rounded-[40px] flex items-center justify-center mb-10 shadow-2xl ${
                paymentMethod === 'cash' ? 'bg-orange-500 shadow-orange-500/40' : 'bg-green-500 shadow-green-500/40'
              }`}
            >
              <CheckCircle2 className="w-16 h-16 text-white" />
            </motion.div>
            <h2 className="text-4xl font-black text-white uppercase tracking-tighter mb-4">
              {paymentMethod === 'cash' ? 'Cash Recorded!' : 'Payment Confirmed!'}
            </h2>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-12 leading-relaxed">
              {paymentMethod === 'cash' ? (
                <>Please hand the cash to the expert.<br />We've marked this job as paid in the system.</>
              ) : (
                <>Your payment of ${total.toFixed(2)} has been processed.<br />The expert has been notified.</>
              )}
            </p>
            <div className="w-full max-w-xs bg-white/5 border border-white/10 rounded-3xl p-6 mb-12">
              <div className="flex justify-between mb-2">
                <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest">Transaction ID</span>
                <span className="text-[9px] font-black text-white uppercase tracking-widest">#TXN-{Math.random().toString(36).substr(2, 9).toUpperCase()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest">Date</span>
                <span className="text-[9px] font-black text-white uppercase tracking-widest">{new Date().toLocaleDateString()}</span>
              </div>
            </div>
            <p className="text-[10px] font-black text-green-500 uppercase tracking-[0.3em] animate-pulse">Redirecting to status page...</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

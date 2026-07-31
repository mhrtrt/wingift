import React, { useState } from 'react';
import { X, Lock, AlertTriangle, ShieldCheck, ArrowRight } from 'lucide-react';
import { soundFx } from '../utils/audio';

interface WithdrawalModalProps {
  isOpen: boolean;
  onClose: () => void;
  balance: number;
}

export const WithdrawalModal: React.FC<WithdrawalModalProps> = ({
  isOpen,
  onClose,
  balance
}) => {
  const [selectedMethod, setSelectedMethod] = useState<'bkash' | 'nagad' | 'bank'>('bkash');
  const [accountNumber, setAccountNumber] = useState('');

  if (!isOpen) return null;

  const minWithdrawal = 5000;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    soundFx.playFail();
    alert(`দুঃখিত! সর্বনিম্ন উইথড্র পরিমাণ ৳${minWithdrawal} টাকা। আপনার বর্তমান ব্যালেন্স ৳${balance} টাকা। আরও স্পিন করে ৳৫০০০ টাকা পূর্ণ করুন!`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-sm bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 border-2 border-amber-500/40 rounded-3xl p-5 shadow-2xl text-white overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800">
          <div className="flex items-center gap-2 text-amber-400">
            <ShieldCheck size={20} />
            <h3 className="font-extrabold text-base">ক্যাশ উইথড্র (টাকা তুলুন)</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Current Balance Banner */}
        <div className="p-3.5 rounded-2xl bg-amber-950/40 border border-amber-500/30 text-center space-y-1 mb-4">
          <span className="text-xs text-amber-300 font-semibold">আপনার মোট উপার্জন:</span>
          <p className="text-3xl font-black text-amber-400">৳{balance} টাকা</p>
        </div>

        {/* Withdrawal Method Selector */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-2">
              পেমেন্ট মাধ্যম সিলেক্ট করুন:
            </label>
            <div className="grid grid-cols-3 gap-2">
              
              {/* bKash */}
              <button
                type="button"
                onClick={() => setSelectedMethod('bkash')}
                className={`py-2 px-1 rounded-xl border flex flex-col items-center justify-center gap-1 font-bold text-xs transition-all cursor-pointer ${
                  selectedMethod === 'bkash'
                    ? 'bg-pink-950/60 border-pink-500 text-pink-300 shadow-md scale-105'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-pink-500" />
                <span>বিকাশ (bKash)</span>
              </button>

              {/* Nagad */}
              <button
                type="button"
                onClick={() => setSelectedMethod('nagad')}
                className={`py-2 px-1 rounded-xl border flex flex-col items-center justify-center gap-1 font-bold text-xs transition-all cursor-pointer ${
                  selectedMethod === 'nagad'
                    ? 'bg-orange-950/60 border-orange-500 text-orange-300 shadow-md scale-105'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-orange-500" />
                <span>নগদ (Nagad)</span>
              </button>

              {/* Bank */}
              <button
                type="button"
                onClick={() => setSelectedMethod('bank')}
                className={`py-2 px-1 rounded-xl border flex flex-col items-center justify-center gap-1 font-bold text-xs transition-all cursor-pointer ${
                  selectedMethod === 'bank'
                    ? 'bg-blue-950/60 border-blue-500 text-blue-300 shadow-md scale-105'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-blue-500" />
                <span>ব্যাংক ট্রান্সফার</span>
              </button>

            </div>
          </div>

          {/* Account Number Input */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">
              আপনার {selectedMethod === 'bkash' ? 'বিকাশ' : selectedMethod === 'nagad' ? 'নগদ' : 'ব্যাংক'} নম্বর:
            </label>
            <input
              type="tel"
              required
              value={accountNumber}
              onChange={(e) => setAccountNumber(e.target.value)}
              placeholder="017XXXXXXXX"
              className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-amber-300 placeholder-slate-500 focus:outline-none focus:border-amber-500 font-mono"
            />
          </div>

          {/* Withdrawal Locked Warning (Exact request: hidden style with minimum 5000tk rule) */}
          <div className="p-3 rounded-xl bg-red-950/60 border border-red-800/60 space-y-1 text-center">
            <div className="flex items-center justify-center gap-1.5 text-red-400 font-bold text-xs">
              <Lock size={14} />
              <span>উইথড্র লক করা আছে!</span>
            </div>
            <p className="text-[11px] text-slate-300 leading-relaxed font-semibold">
              ⚠️ সর্বনিম্ন উইথড্র পরিমাণ <strong className="text-amber-300">৳৫০০০ টাকা</strong>। আপনার ব্যালেন্সে এখনও ৳{minWithdrawal - balance} টাকা বাকি রয়েছে।
            </p>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-slate-950 font-extrabold text-sm shadow-lg active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>টাকা তুলুন (Withdraw Request)</span>
            <ArrowRight size={16} />
          </button>
        </form>

      </div>
    </div>
  );
};

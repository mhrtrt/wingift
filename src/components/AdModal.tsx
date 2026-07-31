import React, { useEffect } from 'react';
import { Gift, Frown, ShieldAlert } from 'lucide-react';
import confetti from 'canvas-confetti';
import { AdConfig } from '../types';
import { soundFx } from '../utils/audio';

interface AdModalProps {
  isOpen: boolean;
  type: 'ad_cancelled' | 'ad_sorry' | 'extra_spins';
  adConfig: AdConfig;
  onClose: () => void;
  onClaimExtraSpins: () => void;
}

export const AdModal: React.FC<AdModalProps> = ({
  isOpen,
  type,
  onClose,
  onClaimExtraSpins
}) => {
  useEffect(() => {
    if (!isOpen) return;

    if (type === 'extra_spins') {
      soundFx.playFanfare();
      
      // Fire confetti burst
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
      return;
    }

    soundFx.playFail();
  }, [isOpen, type]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      
      {/* Modal Container */}
      <div className="relative w-full max-w-sm bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 border-2 border-amber-500/40 rounded-3xl p-6 shadow-2xl text-center text-white overflow-hidden">
        
        {/* Background Decorative Pattern */}
        <div className="absolute -top-12 -left-12 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-red-500/10 rounded-full blur-2xl pointer-events-none" />

        <div className="space-y-5">
          
          {/* ICON & TITLE BY TYPE */}
          {type === 'ad_cancelled' && (
            <>
              <div className="w-16 h-16 mx-auto rounded-full bg-red-500/20 border-2 border-red-500 flex items-center justify-center text-red-400 animate-pulse">
                <ShieldAlert size={36} />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-red-400 mb-2">
                  পুরস্কার বাতিল করা হয়েছে!
                </h3>
                <div className="p-4 rounded-2xl bg-red-950/60 border border-red-800/60 text-slate-200 text-xs sm:text-sm font-medium leading-relaxed text-center">
                  "দুঃখিত, আপনি বিজ্ঞাপন পুরো না দেখে কেটে দেওয়ার জন্য পুরস্কারটি বাতিল হয়েছে। আবার ট্রাই করুন।"
                </div>
              </div>
              <button
                onClick={onClose}
                className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-extrabold text-sm shadow-lg shadow-red-900/50 active:scale-95 transition-all cursor-pointer"
              >
                আবার চেষ্টা করুন (২য় স্পিন)
              </button>
            </>
          )}

          {type === 'ad_sorry' && (
            <>
              <div className="w-16 h-16 mx-auto rounded-full bg-slate-700/40 border-2 border-slate-500 flex items-center justify-center text-slate-300">
                <Frown size={36} />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-slate-300 mb-2">
                  দুঃখিত!
                </h3>
                <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 text-slate-200 text-xs sm:text-sm font-medium leading-relaxed text-center">
                  "দুঃখিত, আপনি এবার কোনো পুরস্কার জিতেন নি। পরবর্তী স্পিন করুন"
                </div>
              </div>
              <button
                onClick={onClose}
                className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-slate-950 font-extrabold text-sm shadow-lg active:scale-95 transition-all cursor-pointer"
              >
                পরবর্তী স্পিন করুন (৩য় স্পিন)
              </button>
            </>
          )}

          {type === 'extra_spins' && (
            <>
              <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center text-emerald-400 animate-bounce">
                <Gift size={36} />
              </div>
              <div>
                <h3 className="text-2xl font-extrabold text-emerald-300 mb-2">
                  অভিনন্দন! 🎉
                </h3>
                <div className="p-4 rounded-2xl bg-emerald-950/70 border border-emerald-700/60 text-emerald-100 text-xs sm:text-sm font-semibold leading-relaxed text-center">
                  অভিনন্দন! আপনি জিতেছেন আরও ৩ বার স্পিন করার দারুণ সুযোগ! 🎁
                </div>
              </div>
              <button
                onClick={() => {
                  onClaimExtraSpins();
                  onClose();
                }}
                className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-extrabold text-base shadow-xl shadow-emerald-900/60 active:scale-95 transition-all cursor-pointer"
              >
                স্পিন গ্রহণ করুন (+৩ স্পিন)
              </button>
            </>
          )}

        </div>

      </div>
    </div>
  );
};

import React, { useEffect } from 'react';
import { Gift, Frown, Sparkles, AlertCircle, Coins } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundFx } from '../utils/audio';

interface AdModalProps {
  isOpen: boolean;
  type: 'win_cash' | 'ad_sorry' | 'extra_spins';
  amount?: number;
  bonusSpinsCount?: number;
  directLinkUrl?: string;
  onClose: () => void;
  onClaimExtraSpins: () => void;
}

export const AdModal: React.FC<AdModalProps> = ({
  isOpen,
  type,
  amount = 0,
  bonusSpinsCount = 3,
  directLinkUrl = '',
  onClose,
  onClaimExtraSpins
}) => {
  useEffect(() => {
    if (!isOpen) return;

    if (type === 'win_cash' || type === 'extra_spins') {
      soundFx.playFanfare();
      confetti({
        particleCount: 90,
        spread: 80,
        origin: { y: 0.6 }
      });
    } else {
      soundFx.playFail();
    }

    // Trigger Adsterra / global ad functions if present
    try {
      const w = window as any;
      if (typeof w.show_socialbar === 'function') {
        w.show_socialbar();
      }
    } catch {
      // Ignore
    }
  }, [isOpen, type]);

  if (!isOpen) return null;

  const DEFAULT_SMARTLINK = 'https://www.effectivecpmnetwork.com/paxgaj399v?key=0807d1e8c875efe9d4992330155e1ec0';

  const handleModalButtonClick = (actionCallback: () => void) => {
    // Open Adsterra Smartlink URL in a new tab upon modal action
    const targetUrl = (directLinkUrl && directLinkUrl.trim().length > 0) ? directLinkUrl.trim() : DEFAULT_SMARTLINK;
    try {
      window.open(targetUrl, '_blank');
    } catch {
      // Ignore
    }

    // Dispatch body click to ensure Adsterra / pop triggers work smoothly
    try {
      const event = new MouseEvent('click', {
        bubbles: true,
        cancelable: true,
        view: window
      });
      document.body.dispatchEvent(event);
    } catch {
      // Ignore
    }

    actionCallback();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      {/* Modal Container */}
      <div className="relative w-full max-w-sm bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 border-2 border-amber-500/40 rounded-3xl p-6 shadow-2xl text-center text-white overflow-hidden">
        
        {/* Background Decorative Pattern */}
        <div className="absolute -top-12 -left-12 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

        <div className="space-y-5">
          
          {/* WIN CASH */}
          {type === 'win_cash' && (
            <>
              <div className="w-16 h-16 mx-auto rounded-full bg-amber-500/20 border-2 border-amber-400 flex items-center justify-center text-amber-400 animate-bounce">
                <Coins size={38} />
              </div>
              <div>
                <h3 className="text-2xl font-extrabold text-amber-300 mb-1 flex items-center justify-center gap-1.5">
                  <Sparkles size={20} className="text-yellow-400" />
                  <span>অভিনন্দন! 🎉</span>
                </h3>
                <p className="text-3xl font-black text-amber-400 my-2 drop-shadow-md">
                  ৳{amount} টাকা
                </p>
                <div className="p-3.5 rounded-2xl bg-amber-950/60 border border-amber-700/60 text-amber-100 text-xs sm:text-sm font-semibold leading-relaxed text-center">
                  আপনার ব্যালেন্সে ৳{amount} টাকা জমা হয়েছে! প্রত্যাহার করতে ব্যালেন্স বক্সে ক্লিক করুন।
                </div>
              </div>
              <button
                onClick={() => handleModalButtonClick(onClose)}
                className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-slate-950 font-extrabold text-base shadow-xl shadow-amber-900/60 active:scale-95 transition-all cursor-pointer"
              >
                পরবর্তী স্পিন করুন 🎰
              </button>
            </>
          )}

          {/* SORRY */}
          {type === 'ad_sorry' && (
            <>
              <div className="w-16 h-16 mx-auto rounded-full bg-slate-700/40 border-2 border-slate-500 flex items-center justify-center text-slate-300">
                <Frown size={36} />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-slate-300 mb-2">
                  দুঃখিত! 😔
                </h3>
                <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 text-slate-200 text-xs sm:text-sm font-medium leading-relaxed text-center">
                  "দুঃখিত, আপনি এবার কোনো টাকা জিতেন নি। আবার স্পিন করুন!"
                </div>
              </div>
              <button
                onClick={() => handleModalButtonClick(onClose)}
                className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-slate-950 font-extrabold text-sm shadow-lg active:scale-95 transition-all cursor-pointer"
              >
                আবার স্পিন করুন 🎰
              </button>
            </>
          )}

          {/* EXTRA SPINS */}
          {type === 'extra_spins' && (
            <>
              <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center text-emerald-400 animate-bounce">
                <Gift size={36} />
              </div>
              <div>
                <h3 className="text-2xl font-extrabold text-emerald-300 mb-2">
                  বোনাস স্পিন! 🎉
                </h3>
                <div className="p-4 rounded-2xl bg-emerald-950/70 border border-emerald-700/60 text-emerald-100 text-xs sm:text-sm font-semibold leading-relaxed text-center">
                  অভিনন্দন! আপনি জিতেছেন আরও {bonusSpinsCount} টি ফ্রি স্পিন! 🎁
                </div>
              </div>
              <button
                onClick={() =>
                  handleModalButtonClick(() => {
                    onClaimExtraSpins();
                    onClose();
                  })
                }
                className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-extrabold text-base shadow-xl shadow-emerald-900/60 active:scale-95 transition-all cursor-pointer"
              >
                স্পিন গ্রহণ করুন (+{bonusSpinsCount} স্পিন)
              </button>
            </>
          )}

        </div>
      </div>
    </div>
  );
};

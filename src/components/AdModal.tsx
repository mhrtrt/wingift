import React, { useEffect } from 'react';
import { Gift, Frown } from 'lucide-react';
import confetti from 'canvas-confetti';
import { AdConfig } from '../types';
import { soundFx } from '../utils/audio';

interface AdModalProps {
  isOpen: boolean;
  type: 'ad_sorry' | 'extra_spins';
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
    } else {
      soundFx.playFail();
    }

    // Backup original functions to restore later
    const origWindowOpen = window.open;
    const origAnchorClick = HTMLAnchorElement.prototype.click;
    const origFormSubmit = HTMLFormElement.prototype.submit;

    // Completely neuter window.open while modal is active
    window.open = function () {
      console.log('[AdModal] Blocked popunder window.open');
      return null;
    };

    // Neuter dynamic anchor clicks for external/ad tabs
    HTMLAnchorElement.prototype.click = function (this: HTMLAnchorElement) {
      if (this.target === '_blank' || (this.href && !this.href.startsWith(window.location.origin))) {
        console.log('[AdModal] Blocked popunder anchor click:', this.href);
        return;
      }
      return origAnchorClick.call(this);
    };

    // Neuter form submissions
    HTMLFormElement.prototype.submit = function (this: HTMLFormElement) {
      if (this.target === '_blank') {
        console.log('[AdModal] Blocked popunder form submit');
        return;
      }
      return origFormSubmit.call(this);
    };

    // Capture phase event listener on window to prevent ad scripts from intercepting clicks inside modal
    const blockAdCapture = (e: Event) => {
      const modalEl = document.getElementById('ad-modal-container');
      if (modalEl && modalEl.contains(e.target as Node)) {
        e.stopPropagation();
      }
    };

    const eventTypes = ['click', 'pointerdown', 'pointerup', 'mousedown', 'mouseup', 'touchstart', 'touchend'];
    eventTypes.forEach((evt) => {
      window.addEventListener(evt, blockAdCapture, true);
    });

    return () => {
      eventTypes.forEach((evt) => {
        window.removeEventListener(evt, blockAdCapture, true);
      });

      // Maintain protection buffer after modal closes to prevent delayed click triggers
      setTimeout(() => {
        window.open = origWindowOpen;
        HTMLAnchorElement.prototype.click = origAnchorClick;
        HTMLFormElement.prototype.submit = origFormSubmit;
      }, 2000);
    };
  }, [isOpen, type]);

  if (!isOpen) return null;

  const handleAction = (e: React.MouseEvent, action: () => void) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.nativeEvent) {
      e.nativeEvent.stopImmediatePropagation?.();
    }

    // Remove monetag script if present to prevent popunder triggers on modal button clicks
    const existingScript = document.getElementById('monetag-tag-script');
    if (existingScript) {
      existingScript.remove();
    }

    action();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn"
    >
      
      {/* Modal Container */}
      <div
        id="ad-modal-container"
        className="relative w-full max-w-sm bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 border-2 border-amber-500/40 rounded-3xl p-6 shadow-2xl text-center text-white overflow-hidden"
      >
        
        {/* Background Decorative Pattern */}
        <div className="absolute -top-12 -left-12 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-red-500/10 rounded-full blur-2xl pointer-events-none" />

        <div className="space-y-5">
          
          {/* ICON & TITLE BY TYPE */}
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
                onClick={(e) => handleAction(e, onClose)}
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
                onClick={(e) => handleAction(e, () => {
                  onClaimExtraSpins();
                  onClose();
                })}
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

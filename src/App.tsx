import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Trophy, Sparkles, Coins, Gift, Flame, ArrowUpRight, Lock } from 'lucide-react';
import { LuckyWheel } from './components/LuckyWheel';
import { AdModal } from './components/AdModal';
import { AdSettingsModal } from './components/AdSettingsModal';
import { GithubDeployGuideModal } from './components/GithubDeployGuideModal';
import { WithdrawalModal } from './components/WithdrawalModal';
import { LiveWinnersTicker } from './components/LiveWinnersTicker';
import { CASH_WHEEL_SEGMENTS } from './data/wheelSegments';
import { AdConfig } from './types';
import { soundFx } from './utils/audio';

export default function App() {
  // Cash balance state & spin state
  const [balance, setBalance] = useState<number>(0);
  const [spinsLeft, setSpinsLeft] = useState<number>(50); // Starts with 50 spins as requested
  const [totalSpinAttempts, setTotalSpinAttempts] = useState<number>(0);
  const [isSpinning, setIsSpinning] = useState<boolean>(false);
  const [currentTargetIndex, setCurrentTargetIndex] = useState<number | null>(null);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  // Modals state
  const [modalType, setModalType] = useState<'win_cash' | 'ad_sorry' | 'extra_spins' | null>(null);
  const [lastWonAmount, setLastWonAmount] = useState<number>(0);
  const [lastBonusSpins, setLastBonusSpins] = useState<number>(0);
  const [isWithdrawalOpen, setIsWithdrawalOpen] = useState<boolean>(false);
  const [isAdSettingsOpen, setIsAdSettingsOpen] = useState<boolean>(false);
  const [isDeployGuideOpen, setIsDeployGuideOpen] = useState<boolean>(false);

  const DEFAULT_SMARTLINK = 'https://www.effectivecpmnetwork.com/paxgaj399v?key=0807d1e8c875efe9d4992330155e1ec0';

  const [adConfig, setAdConfig] = useState<AdConfig>(() => {
    try {
      const saved = localStorage.getItem('monetag_config');
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          directLinkUrl: parsed.directLinkUrl || DEFAULT_SMARTLINK
        };
      }
    } catch {
      // Ignore
    }
    return {
      directLinkUrl: DEFAULT_SMARTLINK
    };
  });

  const handleSaveAdConfig = (newConfig: AdConfig) => {
    setAdConfig(newConfig);
    try {
      localStorage.setItem('monetag_config', JSON.stringify(newConfig));
    } catch {
      // Ignore
    }
  };

  // Secret route listener (/11111111 or /setting)
  useEffect(() => {
    const checkSecretRoute = () => {
      const url = window.location.href.toLowerCase();
      if (url.includes('11111111') || url.includes('/setting')) {
        setIsAdSettingsOpen(true);
      }
    };

    checkSecretRoute();
    window.addEventListener('hashchange', checkSecretRoute);
    window.addEventListener('popstate', checkSecretRoute);

    return () => {
      window.removeEventListener('hashchange', checkSecretRoute);
      window.removeEventListener('popstate', checkSecretRoute);
    };
  }, []);

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    soundFx.enabled = next;
  };

  // Spin Handler: 5, 10, 20, 25, 30 tk cash prizes, bonus spins & sorry
  const handleSpinStart = () => {
    if (isSpinning || spinsLeft <= 0) return;

    setIsSpinning(true);
    setSpinsLeft((prev) => Math.max(0, prev - 1));

    // Array of segment indices:
    // 0: ৳5, 1: sorry, 2: ৳10, 3: +20 spins, 4: ৳20, 5: sorry, 6: ৳25, 7: +30 spins, 8: ৳30, 9: ৳200
    // Weighted cycle distribution so user lands on 5, 10, 20, 25, 30 cash & spin boosts frequently
    const sequence = [0, 2, 3, 4, 1, 6, 7, 8, 5, 0, 2, 7, 4, 6, 8];
    const targetIdx = sequence[totalSpinAttempts % sequence.length];

    setCurrentTargetIndex(targetIdx);
  };

  // Spin Completion Handler
  const handleSpinComplete = () => {
    setIsSpinning(false);
    if (currentTargetIndex === null) return;

    const landed = CASH_WHEEL_SEGMENTS[currentTargetIndex];

    if (landed.type === 'cash') {
      setBalance((prev) => prev + landed.amount);
      setLastWonAmount(landed.amount);
      setModalType('win_cash');
    } else if (landed.type === 'bonus_spins') {
      setLastBonusSpins(landed.amount);
      setModalType('extra_spins');
    } else {
      setModalType('ad_sorry');
    }

    setTotalSpinAttempts((prev) => prev + 1);
  };

  const handleClaimExtraSpins = () => {
    setSpinsLeft((prev) => prev + (lastBonusSpins || 20));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-between font-sans selection:bg-amber-500 selection:text-slate-950 overflow-x-hidden">
      
      {/* Mobile Wrapper */}
      <div className="w-full max-w-md mx-auto min-h-screen flex flex-col justify-between px-3 py-3 sm:px-4">
        
        {/* ================= HEADER BAR ================= */}
        <header className="flex items-center justify-between pb-2 border-b border-slate-800/80">
          
          {/* Logo Badge */}
          <div className="flex items-center gap-2 select-none">
            <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-amber-500 via-yellow-400 to-amber-600 flex items-center justify-center text-slate-950 font-black shadow-lg shadow-amber-900/40">
              <Trophy size={20} />
            </div>
            <div>
              <h1 className="font-extrabold text-sm sm:text-base text-amber-400 leading-tight flex items-center gap-1">
                মেগা ক্যাশ স্পিন
                <Sparkles size={14} className="text-yellow-300" />
              </h1>
              <span className="text-[10px] text-slate-400 font-medium">অফিশিয়াল গিভওয়ে ২০২৬</span>
            </div>
          </div>

          {/* Sound Toggle */}
          <button
            onClick={toggleSound}
            className="p-2 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-300 hover:text-amber-400 transition-colors cursor-pointer"
            title={soundEnabled ? 'সাউন্ড বন্ধ করুন' : 'সাউন্ড চালু করুন'}
          >
            {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </button>

        </header>

        {/* ================= CASH BALANCE BOX (CLICKABLE WITHDRAW) ================= */}
        <div className="my-2 w-full p-3 rounded-2xl bg-gradient-to-r from-amber-950/80 via-slate-900 to-amber-950/80 border-2 border-amber-500/50 flex items-center justify-between shadow-xl">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-400 animate-pulse">
              <Coins size={24} />
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold tracking-wider text-amber-300 flex items-center gap-1">
                আপনার ব্যালেন্স (Balance)
              </span>
              <p className="text-2xl font-black text-amber-400 leading-none">
                ৳{balance} <span className="text-xs font-bold text-slate-300">টাকা</span>
              </p>
            </div>
          </div>

          {/* Withdraw Button */}
          <button
            onClick={() => setIsWithdrawalOpen(true)}
            className="py-2 px-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-xs shadow-lg flex items-center gap-1 cursor-pointer active:scale-95 transition-all"
          >
            <span>উইথড্র</span>
            <ArrowUpRight size={14} />
          </button>
        </div>

        {/* ================= MAIN CONTENT ================= */}
        <main className="flex-1 flex flex-col items-center justify-center my-1 space-y-3">
          
          {/* Main Headline */}
          <div className="text-center space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-amber-500/20 via-yellow-500/20 to-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-bold shadow-sm animate-pulse">
              <Flame size={14} className="text-amber-400" />
              <span>ডেইলি স্পিন স্পেশাল গিভওয়ে</span>
            </div>

            <h2 className="text-xl sm:text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-amber-300 to-yellow-100 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] tracking-tight px-2">
              স্পিন করে নগদ টাকা ও বোনাস স্পিন জিতুন
            </h2>
          </div>

          {/* Spins Remaining Badge */}
          <div className="flex items-center gap-3 px-4 py-1.5 rounded-full bg-slate-900 border border-amber-500/40 text-amber-300 font-extrabold text-xs sm:text-sm shadow-md">
            <Gift size={16} className="text-yellow-400" />
            <span>অবশিষ্ট স্পিন: <strong className="text-white text-base ml-1">{spinsLeft}</strong> টি</span>
          </div>

          {/* LUCKY WHEEL COMPONENT */}
          <LuckyWheel
            segments={CASH_WHEEL_SEGMENTS}
            isSpinning={isSpinning}
            targetIndex={currentTargetIndex}
            onSpinStart={handleSpinStart}
            onSpinComplete={handleSpinComplete}
            disabled={spinsLeft <= 0}
            spinsLeft={spinsLeft}
          />

          {/* No Spins Warning / Get Extra Spins */}
          {spinsLeft <= 0 && !isSpinning && (
            <div className="p-3 rounded-2xl bg-red-950/80 border border-red-800 text-center space-y-2 animate-bounce">
              <p className="text-xs text-red-200 font-bold">
                আপনার স্পিন শেষ হয়ে গেছে! ফ্রি ২০টি স্পিন পেতে নিচের বাটনে ক্লিক করুন।
              </p>
              <button
                onClick={() => setSpinsLeft(20)}
                className="py-2 px-5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 font-black text-xs shadow-lg cursor-pointer hover:scale-105 transition-transform"
              >
                ফ্রি ২০টি স্পিন নিন (+২০)
              </button>
            </div>
          )}

          {/* LIVE WINNERS TICKER */}
          <LiveWinnersTicker />

          {/* CASH PRIZES HIGHLIGHT GRID */}
          <div className="w-full mt-2 p-3.5 rounded-2xl bg-slate-900/80 border border-amber-500/30 space-y-2.5 shadow-xl">
            <div className="flex items-center justify-between text-xs text-amber-400 font-bold px-1">
              <span className="flex items-center gap-1.5">
                <Sparkles size={14} className="text-yellow-300" />
                ক্যাশ পুরস্কার ও বোনাস সমূহ:
              </span>
              <span className="text-[10px] text-emerald-400 bg-emerald-950/80 border border-emerald-500/40 px-2 py-0.5 rounded-full font-semibold">
                ইনস্ট্যান্ট ক্যাশ
              </span>
            </div>

            <div className="grid grid-cols-5 gap-1.5 text-center text-[10px]">
              <div className="p-2 rounded-xl bg-slate-950 border border-amber-500/30 flex flex-col items-center">
                <span className="font-extrabold text-amber-300 text-xs">৳৫</span>
                <span className="text-[9px] text-slate-400">ক্যাশ</span>
              </div>
              <div className="p-2 rounded-xl bg-slate-950 border border-amber-500/30 flex flex-col items-center">
                <span className="font-extrabold text-amber-300 text-xs">৳১০</span>
                <span className="text-[9px] text-slate-400">ক্যাশ</span>
              </div>
              <div className="p-2 rounded-xl bg-slate-950 border border-amber-500/30 flex flex-col items-center">
                <span className="font-extrabold text-amber-300 text-xs">৳২০</span>
                <span className="text-[9px] text-slate-400">ক্যাশ</span>
              </div>
              <div className="p-2 rounded-xl bg-slate-950 border border-amber-500/30 flex flex-col items-center">
                <span className="font-extrabold text-amber-300 text-xs">৳২৫</span>
                <span className="text-[9px] text-slate-400">ক্যাশ</span>
              </div>
              <div className="p-2 rounded-xl bg-slate-950 border border-amber-500/30 flex flex-col items-center">
                <span className="font-extrabold text-amber-300 text-xs">৳৩০</span>
                <span className="text-[9px] text-slate-400">ক্যাশ</span>
              </div>
            </div>
          </div>

        </main>

        {/* ================= FOOTER ================= */}
        <footer className="pt-2 pb-1 border-t border-slate-800/80 text-center space-y-1 text-[11px] text-slate-500">
          <p>© 2026 মেগা ক্যাশ স্পিন অফার। সর্বস্বত্ব সংরক্ষিত।</p>
        </footer>

      </div>

      {/* ================= MODALS ================= */}
      <AdModal
        isOpen={modalType !== null}
        type={modalType || 'ad_sorry'}
        amount={lastWonAmount}
        bonusSpinsCount={lastBonusSpins}
        directLinkUrl={adConfig.directLinkUrl}
        onClose={() => setModalType(null)}
        onClaimExtraSpins={handleClaimExtraSpins}
      />

      <WithdrawalModal
        isOpen={isWithdrawalOpen}
        onClose={() => setIsWithdrawalOpen(false)}
        balance={balance}
      />

      <AdSettingsModal
        isOpen={isAdSettingsOpen}
        onClose={() => setIsAdSettingsOpen(false)}
        config={{ directLinkUrl: adConfig.directLinkUrl, bannerScriptCode: '', autoOpenTab: false, simulatedAdSeconds: 3 }}
        onSaveConfig={(cfg) => handleSaveAdConfig({ directLinkUrl: cfg.directLinkUrl })}
        onOpenDeployGuide={() => setIsDeployGuideOpen(true)}
      />

      <GithubDeployGuideModal
        isOpen={isDeployGuideOpen}
        onClose={() => setIsDeployGuideOpen(false)}
      />

    </div>
  );
}

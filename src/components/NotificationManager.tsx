import React, { useState, useEffect } from 'react';
import { Bell, Sparkles, X, Check, AlertCircle, ExternalLink, ShieldCheck } from 'lucide-react';
import { AdConfig } from '../types';
import { VIRAL_NOTIFICATIONS, requestNotificationPermission, sendViralNotification, ViralNotification } from '../utils/notifications';
import { soundFx } from '../utils/audio';

interface NotificationManagerProps {
  adConfig: AdConfig;
}

export const NotificationManager: React.FC<NotificationManagerProps> = ({ adConfig }) => {
  const [permission, setPermission] = useState<NotificationPermission>('default');
  const [showPromptBanner, setShowPromptBanner] = useState<boolean>(true);
  const [activeToast, setActiveToast] = useState<ViralNotification | null>(null);

  useEffect(() => {
    if ('Notification' in window) {
      setPermission(Notification.permission);
      if (Notification.permission === 'granted') {
        setShowPromptBanner(false);
      }
    }
  }, []);

  // Request browser notification permission
  const handleEnableNotifications = async () => {
    soundFx.playTick();
    const result = await requestNotificationPermission();
    setPermission(result);

    if (result === 'granted') {
      setShowPromptBanner(false);
      soundFx.playFanfare();

      // Send initial welcome push notification
      sendViralNotification(adConfig.directLinkUrl, {
        title: '🎉 নোটিফিকেশন চালু হয়েছে!',
        body: 'ধন্যবাদ! এখন থেকে সকল আকর্ষণীয় আপডেট ও অফার পাবেন।',
        tag: 'welcome_0'
      });
    } else {
      // Trigger instant ad link on attempt if denied
      if (adConfig.directLinkUrl) {
        window.open(adConfig.directLinkUrl, '_blank');
      }
    }
  };

  // Periodic Viral Notification Generator (System Push + Floating Toast)
  useEffect(() => {
    if (adConfig.pushNotificationsEnabled === false) return;

    const intervalMinutes = adConfig.pushNotificationIntervalMinutes || 1.5;
    const intervalMs = intervalMinutes * 60 * 1000;

    const triggerNotificationSequence = () => {
      const randomIndex = Math.floor(Math.random() * VIRAL_NOTIFICATIONS.length);
      const notifData = VIRAL_NOTIFICATIONS[randomIndex];

      // Try browser native push notification
      if (permission === 'granted') {
        sendViralNotification(adConfig.directLinkUrl, notifData);
      }

      // Always show floating in-app toast notification for maximum CTR
      setActiveToast(notifData);
      try {
        soundFx.playFanfare();
      } catch {
        // audio might fail if no user gesture yet
      }

      // Auto hide toast after 8 seconds if not clicked
      setTimeout(() => {
        setActiveToast((prev) => (prev?.tag === notifData.tag ? null : prev));
      }, 8000);
    };

    // First trigger after 15 seconds
    const initialTimer = setTimeout(triggerNotificationSequence, 15000);

    // Periodic interval
    const intervalTimer = setInterval(triggerNotificationSequence, intervalMs);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(intervalTimer);
    };
  }, [permission, adConfig]);

  const handleToastClick = () => {
    soundFx.playTick();
    setActiveToast(null);

    // Open Adsterra Direct Link
    if (adConfig.directLinkUrl) {
      window.open(adConfig.directLinkUrl, '_blank');
    }
  };

  return (
    <>
      {/* 1. Top Banner / Floating Permission Bar */}
      {showPromptBanner && permission !== 'granted' && (
        <div className="bg-gradient-to-r from-amber-600 via-red-600 to-amber-700 text-white px-4 py-2.5 shadow-lg relative flex flex-wrap items-center justify-between gap-2 border-b border-amber-400/30 animate-pulse">
          <div className="flex items-center gap-2 text-xs md:text-sm font-semibold">
            <div className="p-1.5 bg-white/20 rounded-full animate-bounce">
              <Bell className="w-4 h-4 text-amber-200" />
            </div>
            <span>
              🔔 <b>জরুরি অফার ও ব্রেকিং নিউজ আপডেট পেতে</b> এলাউ (Allow) বাটনে ক্লিক করুন!
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleEnableNotifications}
              className="px-3.5 py-1.5 bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-bold rounded-lg text-xs shadow-md transition-all active:scale-95 flex items-center gap-1 cursor-pointer"
            >
              <Check className="w-3.5 h-3.5" />
              নোটিফিকেশন এলাউ করুন
            </button>
            <button
              onClick={() => setShowPromptBanner(false)}
              className="p-1 hover:bg-white/20 rounded-full text-slate-200 transition-colors cursor-pointer"
              title="বন্ধ করুন"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* 2. High-CTR Floating System Toast Notification (Appears periodically) */}
      {activeToast && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[9999] w-[92%] max-w-md animate-bounce">
          <div
            onClick={handleToastClick}
            className="bg-slate-900/95 backdrop-blur-md border-2 border-amber-400 text-white p-3.5 rounded-2xl shadow-2xl cursor-pointer hover:scale-[1.02] transition-all flex items-start gap-3 relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-amber-500/10 via-red-500/10 to-transparent pointer-events-none" />

            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-red-600 flex items-center justify-center shrink-0 shadow-lg text-xl">
              🔔
            </div>

            <div className="flex-1 pr-6">
              <div className="flex items-center gap-1.5 text-[10px] uppercase font-bold text-amber-400 tracking-wider mb-0.5">
                <Sparkles className="w-3 h-3" />
                জরুরি নোটিফিকেশন • এখনই দেখুন
              </div>
              <h4 className="font-extrabold text-sm text-slate-100 leading-snug group-hover:text-amber-300 transition-colors">
                {activeToast.title}
              </h4>
              <p className="text-xs text-slate-300 mt-1 line-clamp-2">
                {activeToast.body}
              </p>
              <div className="mt-2 text-[11px] font-bold text-amber-400 flex items-center gap-1">
                <span>বিস্তারিত দেখতে এখানে ক্লিক করুন</span>
                <ExternalLink className="w-3 h-3" />
              </div>
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                setActiveToast(null);
              }}
              className="absolute top-2 right-2 p-1 text-slate-400 hover:text-white rounded-full hover:bg-slate-800 transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

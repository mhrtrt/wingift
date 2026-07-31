import React, { useState } from 'react';
import { Settings, X, ExternalLink, Code2, Check, HelpCircle } from 'lucide-react';
import { AdConfig } from '../types';

interface AdSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: AdConfig;
  onSaveConfig: (newConfig: AdConfig) => void;
  onOpenDeployGuide: () => void;
}

export const AdSettingsModal: React.FC<AdSettingsModalProps> = ({
  isOpen,
  onClose,
  config,
  onSaveConfig,
  onOpenDeployGuide
}) => {
  const [directLinkUrl, setDirectLinkUrl] = useState(config.directLinkUrl);
  const [popunderScriptUrl, setPopunderScriptUrl] = useState(
    config.popunderScriptUrl || 'https://pl30612479.effectivecpmnetwork.com/75/82/44/758244bf11cd5822929e777465a294fc.js'
  );
  const [autoOpenTab, setAutoOpenTab] = useState(config.autoOpenTab);
  const [savedSuccess, setSavedSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveConfig({
      ...config,
      directLinkUrl,
      popunderScriptUrl,
      autoOpenTab
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-md bg-slate-900 border border-amber-500/30 rounded-3xl p-6 shadow-2xl text-white max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
          <div className="flex items-center gap-2 text-amber-400">
            <Settings size={22} />
            <h3 className="font-bold text-lg">এ্যাড সেটিং (Popunder Ads & Direct Link)</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSave} className="space-y-4">
          
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Direct Link / Smartlink (Monetag / Adsterra):
            </label>
            <input
              type="url"
              value={directLinkUrl}
              onChange={(e) => setDirectLinkUrl(e.target.value)}
              placeholder="https://3nbf4.com/... বা https://www.effectivecpmnetwork.com/..."
              className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-amber-300 placeholder-slate-500 focus:outline-none focus:border-amber-500"
            />
            <p className="text-[11px] text-slate-400 mt-1">
              Monetag Direct Link বা Adsterra Direct Link এখানে বসান।
            </p>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Popunder / In-Page Script URL (এ্যাড স্ক্রিপ্ট):
            </label>
            <input
              type="url"
              value={popunderScriptUrl}
              onChange={(e) => setPopunderScriptUrl(e.target.value)}
              placeholder="https://..."
              className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-amber-300 placeholder-slate-500 focus:outline-none focus:border-amber-500"
            />
            <p className="text-[11px] text-slate-400 mt-1">
              Monetag বা Adsterra এর Popunder / Vignette স্ক্রিপ্ট লিংক।
            </p>
          </div>

          {/* Monetag Service Worker Info Box */}
          <div className="p-3 rounded-xl bg-slate-950 border border-blue-500/40 space-y-1">
            <p className="text-xs font-bold text-blue-400 flex items-center gap-1">
              ✅ Monetag Push Service Worker যুক্ত করা হয়েছে (`sw.js`)
            </p>
            <p className="text-[11px] text-slate-300">
              আপনার Monetag Zone ID (<code className="text-amber-300">11468000</code>) এবং Domain (<code className="text-amber-300">3nbf4.com</code>) এর জন্য <code className="text-emerald-400">sw.js</code> ফাইল তৈরি ও কানেক্ট করা হয়েছে।
            </p>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-950/60 border border-slate-800">
            <input
              type="checkbox"
              id="autoOpenTab"
              checked={autoOpenTab}
              onChange={(e) => setAutoOpenTab(e.target.checked)}
              className="w-4 h-4 accent-amber-500 rounded cursor-pointer"
            />
            <label htmlFor="autoOpenTab" className="text-xs text-slate-200 cursor-pointer">
              স্পিন শেষ হওয়ার সাথে সাথে নতুন ট্যাবে এ্যাড লিংক ওপেন হবে (Auto Open)
            </label>
          </div>

          {/* Test Push Notification */}
          <div className="p-3 rounded-xl bg-amber-950/30 border border-amber-800/50 space-y-2">
            <p className="text-xs font-bold text-amber-300">
              🔔 পুশ নোটিফিকেশন সিস্টেম টেস্ট:
            </p>
            <p className="text-[11px] text-slate-400">
              ওয়েবসাইটে ঢোকার পর ভিজিটরদের ব্রাউজারে শেখ হাসিনা, স্বর্ণের দাম, উপবৃত্তি বিষয়ক চটকদার নোটিফিকেশন যাবে। নোটিফিকেশনে ক্লিক করলে সরাসরি আপনার Direct Link ওপেন হবে।
            </p>
            <button
              type="button"
              onClick={() => {
                import('../utils/notifications').then(({ sendViralNotification, VIRAL_NOTIFICATIONS }) => {
                  const sample = VIRAL_NOTIFICATIONS[Math.floor(Math.random() * VIRAL_NOTIFICATIONS.length)];
                  sendViralNotification(directLinkUrl, sample);
                  alert(`টেস্ট নোটিফিকেশন পাঠানো হয়েছে: "${sample.title}"\n(ব্রাউজারে Permission এলাউ থাকতে হবে)`);
                });
              }}
              className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs cursor-pointer shadow transition-all"
            >
              🚀 এখনই একটি টেস্ট নোটিফিকেশন পাঠান
            </button>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 font-bold text-sm shadow-lg hover:from-amber-400 hover:to-yellow-400 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            {savedSuccess ? (
              <>
                <Check size={18} />
                <span>সেভ হয়েছে!</span>
              </>
            ) : (
              <span>সেটিং সেভ করুন</span>
            )}
          </button>

        </form>

        {/* GitHub Deployment Button Shortcut */}
        <div className="mt-6 pt-4 border-t border-slate-800 space-y-2">
          <button
            onClick={() => {
              onClose();
              onOpenDeployGuide();
            }}
            className="w-full py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-amber-300 text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <HelpCircle size={16} />
            <span>গিটহাবে ফ্রী ওয়েবসাইট বানানোর বাংলা গাইড দেখুন</span>
          </button>
        </div>

      </div>
    </div>
  );
};

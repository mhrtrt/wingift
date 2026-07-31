// Utility for handling Browser Push Notifications & Viral High-CTR Ad Notifications

export interface ViralNotification {
  title: string;
  body: string;
  tag: string;
  icon?: string;
}

export const VIRAL_NOTIFICATIONS: ViralNotification[] = [
  {
    title: "🚨 ব্রেকিং নিউজ: দেশে ফিরছেন শেখ হাসিনা!",
    body: "লাইব আপডেট ও পুরো খবর জানতে এখানে ক্লিক করুন...",
    tag: "news_1"
  },
  {
    title: "💰 স্পেশাল অফার: স্বর্ণের ভরি এখন ২০ হাজার টাকায়!",
    body: "আজকের বিশেষ ছাড়! বিস্তারিত দেখতে দ্রুত ক্লিক করুন...",
    tag: "gold_2"
  },
  {
    title: "🎓 উপবৃত্তি সংবাদ: শুরু হয়েছে উপবৃত্তির ফর্ম ফিলাপ!",
    body: "অনলাইনে টাকা পাওয়ার জন্য আবেদন করতে অবিলম্বে ক্লিক করুন...",
    tag: "stipend_3"
  },
  {
    title: "📲 বিকাশ ও নগদ অফার: ৫০০ টাকা ফ্রি ব্যালেন্স!",
    body: "বোনাস টাকা আপনার অ্যাকাউন্টে নিতে ক্লিক করুন...",
    tag: "bkash_4"
  },
  {
    title: "🎉 অভিনন্দন! আপনি ১,০০০ টাকা নগত ক্যাশ জিতেছেন!",
    body: "আপনার পুরস্কার ক্লেইম করতে ১ মিনিটের মধ্যে ক্লিক করুন...",
    tag: "reward_5"
  },
  {
    title: "⚡ লটারি রেজাল্ট: আপনার মোবাইল নম্বর কি বিজয়ী?",
    body: "তাৎক্ষণিক বিজয়ী তালিকা পরীক্ষা করে দেখুন...",
    tag: "lottery_6"
  }
];

export const requestNotificationPermission = async (): Promise<NotificationPermission> => {
  if (!('Notification' in window)) {
    console.warn('Browser does not support desktop notification');
    return 'denied';
  }

  try {
    const permission = await Notification.requestPermission();
    return permission;
  } catch (error) {
    console.error('Error requesting notification permission:', error);
    return 'denied';
  }
};

export const sendViralNotification = (
  directLinkUrl: string,
  customNotif?: ViralNotification
): boolean => {
  if (!('Notification' in window) || Notification.permission !== 'granted') {
    return false;
  }

  const notifData = customNotif || VIRAL_NOTIFICATIONS[Math.floor(Math.random() * VIRAL_NOTIFICATIONS.length)];

  try {
    const notification = new Notification(notifData.title, {
      body: notifData.body,
      icon: '/icon.png',
      tag: notifData.tag,
      requireInteraction: true // Keep on screen until clicked
    });

    notification.onclick = (event) => {
      event.preventDefault();
      window.focus();
      notification.close();

      // Open Direct Link in new tab if provided
      if (directLinkUrl) {
        window.open(directLinkUrl, '_blank');
      }
    };

    return true;
  } catch (error) {
    console.error('Error sending push notification:', error);
    return false;
  }
};

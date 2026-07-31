import { WheelSegment } from '../types';

export const CASH_WHEEL_SEGMENTS: WheelSegment[] = [
  {
    id: 'tk_5',
    label: '৳৫ টাকা',
    subLabel: 'ক্যাশ',
    amount: 5,
    type: 'cash',
    bgColor: '#d97706', // Amber Gold
    textColor: '#ffffff'
  },
  {
    id: 'sorry_1',
    label: 'দুঃখিত',
    subLabel: 'আবার চেষ্টা করুন',
    amount: 0,
    type: 'sorry',
    bgColor: '#334155', // Slate Dark
    textColor: '#f8fafc'
  },
  {
    id: 'tk_10',
    label: '৳১০ টাকা',
    subLabel: 'ক্যাশ',
    amount: 10,
    type: 'cash',
    bgColor: '#2563eb', // Royal Blue
    textColor: '#ffffff'
  },
  {
    id: 'spins_20',
    label: '+২০ স্পিন',
    subLabel: 'বোনাস স্পিন!',
    amount: 20,
    type: 'bonus_spins',
    bgColor: '#16a34a', // Emerald Green
    textColor: '#ffffff'
  },
  {
    id: 'tk_20',
    label: '৳২০ টাকা',
    subLabel: 'ক্যাশ',
    amount: 20,
    type: 'cash',
    bgColor: '#7c3aed', // Purple
    textColor: '#ffffff'
  },
  {
    id: 'sorry_2',
    label: 'দুঃখিত',
    subLabel: 'ভাগ্যে নেই',
    amount: 0,
    type: 'sorry',
    bgColor: '#475569', // Slate
    textColor: '#f8fafc'
  },
  {
    id: 'tk_25',
    label: '৳২৫ টাকা',
    subLabel: 'ক্যাশ',
    amount: 25,
    type: 'cash',
    bgColor: '#dc2626', // Crimson Red
    textColor: '#ffffff'
  },
  {
    id: 'spins_30',
    label: '+৩০ স্পিন',
    subLabel: 'মেগা বোনাস!',
    amount: 30,
    type: 'bonus_spins',
    bgColor: '#059669', // Teal
    textColor: '#ffffff'
  },
  {
    id: 'tk_30',
    label: '৳৩০ টাকা',
    subLabel: 'ক্যাশ',
    amount: 30,
    type: 'cash',
    bgColor: '#ea580c', // Orange
    textColor: '#ffffff'
  },
  {
    id: 'tk_200',
    label: '৳২০০ টাকা',
    subLabel: 'বড় পুরস্কার!',
    amount: 200,
    type: 'cash',
    bgColor: '#b91c1c', // Dark Red
    textColor: '#ffffff'
  }
];

export const FAKE_WINNERS_LIST = [
  { id: '1', phone: '017****5821', prize: '৳২০০ টাকা উইথড্র (bKash)', timeAgo: '২ মিনিট আগে' },
  { id: '2', phone: '018****9304', prize: '+৩০ টি ফ্রি স্পিন', timeAgo: '৪ মিনিট আগে' },
  { id: '3', phone: '019****1149', prize: '৳৩০ টাকা ক্যাশ', timeAgo: '৫ মিনিট আগে' },
  { id: '4', phone: '015****6620', prize: '৳২৫ টাকা ক্যাশ', timeAgo: '৮ মিনিট আগে' },
  { id: '5', phone: '016****4482', prize: '+২০ টি ফ্রি স্পিন', timeAgo: '১০ মিনিট আগে' },
  { id: '6', phone: '013****7831', prize: '৳২০০ টাকা উইথড্র (Nagad)', timeAgo: '১৩ মিনিট আগে' }
];

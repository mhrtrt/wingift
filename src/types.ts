export interface WheelSegment {
  id: string;
  label: string;
  subLabel?: string;
  amount: number; // cash amount won or 0 for sorry or extra spin count
  type: 'cash' | 'sorry' | 'bonus_spins';
  bgColor: string;
  textColor: string;
}

export interface AdConfig {
  directLinkUrl: string;
}

export interface FakeWinner {
  id: string;
  phone: string;
  prize: string;
  timeAgo: string;
}

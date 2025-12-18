
export enum TrialStatus {
  AVAILABLE = 'AVAILABLE',
  PENDING_PICKUP = 'PENDING_PICKUP',
  PENDING_EVALUATION = 'PENDING_EVALUATION',
  COMPLETED = 'COMPLETED'
}

export interface Question {
  id: string;
  type: 'SELECT' | 'TEXT';
  label: string;
  options?: string[];
}

export interface TrialItem {
  id: string;
  brand: string;
  productName: string;
  imageUrl: string;
  category: string;
  stock: number;
  description: string;
  pointsReward: number;
  status?: TrialStatus;
  questions?: Question[]; // 品牌定义的自定义问卷
}

export interface EvaluationData {
  trialId: string;
  rating: number;
  usageExperience: string;
  repurchaseIntent: 'HIGH' | 'MEDIUM' | 'LOW';
  ageGroup: string;
  familyStructure: string;
  customAnswers?: Record<string, string>;
}

export interface Gift {
  id: string;
  name: string;
  pointsCost: number;
  imageUrl: string;
  stock: number;
}

export interface ReferralInfo {
  referralCode: string;
  invitedCount: number; // 一级邀请人数
  isRewardUnlocked: boolean; // 是否邀请满6人解锁免费小样
}

export interface Prize {
  id: number;
  name: string;
  type: 'GIFT' | 'POINTS' | 'NONE';
  value?: string | number;
}

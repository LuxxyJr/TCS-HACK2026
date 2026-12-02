export type PageRoute = 'home' | 'allocations' | 'faculty' | 'weights';

export type MatchStatus = 'top' | 'moderate' | 'weak';

export type AllocationFilter = 'all' | 'top' | 'weak';

export interface FacultyGuide {
  id: string;
  name: string;
  expertise: string;
  keywords: string[];
  domainGroup: string;
  baseMaxCapacity: number;
  maxCapacity: number;
}

export interface StudentProfile {
  id: number;
  name: string;
  cgpa: number;
  interests: string;
  interestKeywords: string[];
  domainGroup: string;
  choices: [string, string, string];
}

export interface ScoreBreakdown {
  interest: number;
  preference: number;
  balance: number;
  choices: [string, string, string];
}

export interface AllocationRecord {
  id: number;
  student: string;
  cgpa: string;
  interests: string;
  domainGroup: string;
  guide: string;
  assignedGuideName: string | null;
  choiceRank: string;
  guideSlots: string;
  score: number;
  status: MatchStatus;
  reason: string;
  isManualOverride?: boolean;
  isSlotResolved?: boolean;
  breakdown: ScoreBreakdown;
}

export interface FairnessWeights {
  interest: number;
  preference: number;
  balance: number;
}

export interface CohortKPIs {
  totalStudents: number;
  placedCount: number;
  allocationRate: string;
  topTwoCount: number;
  preferenceSatisfaction: string;
  workloadBalance: string;
  overLimitCount: number;
  flaggedCount: number;
  totalSlotsUsed: number;
  totalSlotsAvailable: number;
}

export interface DomainDemandSummary {
  domain: string;
  requested: number;
  slots: number;
  guideCount: number;
  isOversubscribed: boolean;
  unplacedCount: number;
}

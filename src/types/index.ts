export interface Candidate {
  id: string;
  firstName: string;
  lastName: string;
  title: string;
  cvScore: number;
  skills: string[];
  availability: string;
  tjm: number;
  source: 'linkedin' | 'community';
  interviewDate?: string;
  interviewDuration?: number;
  techScore?: number;
  communicationScore?: number;
  problemSolvingScore?: number;
  leadershipScore?: number;
  radarData?: {
    python: number;
    sql: number;
    cloud: number;
    dataEngineering: number;
    communication: number;
    problemSolving: number;
  };
  aiInsights?: string[];
  vigilancePoint?: string;
  verbatims?: { timestamp: string; text: string }[];
  recommendation?: 'highly_recommended' | 'recommended' | 'with_reservations';
  stars?: number;
}

export interface DemoState {
  currentStep: number;
  missionName: string;
  clientName: string;
  isSetupComplete: boolean;
  stepStates: {
    sourcing: 'idle' | 'running' | 'complete';
    cvAnalysis: 'idle' | 'running' | 'complete';
    interviews: 'idle' | 'running' | 'complete';
    detailedAnalysis: 'idle' | 'running' | 'complete';
    report: 'idle' | 'complete';
  };
  allCandidates: Candidate[];
  selectedCandidates: string[];
  interviewedCandidates: string[];
}

export const STEPS = [
  { id: 1, name: 'Sourcing', shortName: 'Sourcing', icon: 'Search' },
  { id: 2, name: 'Analyse CV', shortName: 'CV', icon: 'FileText' },
  { id: 3, name: 'Interviews', shortName: 'Interviews', icon: 'Mic' },
  { id: 4, name: 'Analyse Détaillée', shortName: 'Analyse', icon: 'BarChart3' },
  { id: 5, name: 'Rapport Client', shortName: 'Rapport', icon: 'FileCheck' },
] as const;

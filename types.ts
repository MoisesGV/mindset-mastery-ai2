
export enum MindsetCategory {
  FIXED = 'FIJA',
  MIXED = 'MIXTA',
  GROWTH = 'CRECIMIENTO'
}

export interface Question {
  text: string;
  opts: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
}

export interface ScorePattern {
  A: number;
  B: number;
  C: number;
  D: number;
}

export interface UserData {
  name: string;
  email: string;
  phone: string;
}

export interface AnalysisResult {
  score: number;
  category: MindsetCategory;
  narrative: string;
  actionPlan: string;
  brutalTruth: string;
  p3Count: number;
  p2Count: number;
  p1Count: number;
}

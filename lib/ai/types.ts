/* ─────────────────────────────────────────────
   Shared AI types used across lib/ai, API routes,
   and UI components.
───────────────────────────────────────────── */

export interface ExtractedSymptoms {
  location: string;
  type: string;
  duration?: string;
  frequency?: string;
  intensity?: string;
  timePattern?: string;
  triggers?: string;
  additionalDetails?: string;
}

export interface AICondition {
  name: string;
  confidence: 'high' | 'medium' | 'low';
  confidenceScore: number;
  reason: string;
  specialty: string;
}

export interface AIYogaItem {
  name: string;
  description: string;
  benefit: string;
}

export interface AIResults {
  conditions: AICondition[];
  lifestyle: string[];
  yoga: AIYogaItem[];
  redFlags: string[];
  whenToSeeDoctor: string;
}

export interface InitialAnalysisResponse {
  extractedSymptoms: ExtractedSymptoms;
  firstQuestion: string;
  confidenceScore: number;
}

export type FollowUpAction =
  | { action: 'question'; question: string; confidenceScore: number }
  | { action: 'complete'; confidenceScore: number; results: AIResults };

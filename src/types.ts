/**
 * Shared Type Definitions for PrePG.AI
 */

export interface AssessmentAnswers {
  currentStage: string;
  targetRank: string;
  resources: string;
  studyHours: string;
  gtFrequency: string;
  revisionStrategy: string;
  weakSubjects: string;
  strongSubjects: string;
  challenges: string;
}

export interface MetricCard {
  label: string;
  value: string;
  category: string; // e.g., INTENSITY, ECOSYSTEM, RETENTION, ASSESSMENT
}

export interface PrepProfile {
  studyStyle: string;
  strengths: string[];
  weaknesses: string[];
  currentWorkflow: string;
  opportunityAreas: string[];
  metrics: {
    studyVolume: MetricCard;
    primarySource: MetricCard;
    revisionCycle: MetricCard;
    mockGtFrequency: MetricCard;
  };
}

export interface RecommendationItem {
  id: string;
  title: string;
  explanation: string;
}

export interface ImprovementPlan {
  title: string;
  subtitle: string;
  recommendations: RecommendationItem[];
}

export interface MissionTask {
  id: string;
  text: string;
  done: boolean;
}

export interface DailyMission {
  theme: string; // e.g., "Conquer Cardiovascular Medicine"
  tasks: MissionTask[];
}

export interface ReadinessStrengthWeakness {
  title: string;
  description: string;
}

export interface PreparationReadiness {
  readinessScore: number;
  trackTier: string; // e.g. "Top 15k"
  strength: ReadinessStrengthWeakness;
  weakness: ReadinessStrengthWeakness;
}

export interface AnalysisResponse {
  profile: PrepProfile;
  improvementPlan: ImprovementPlan;
  dailyMission: DailyMission;
  readiness: PreparationReadiness;
}

export interface Question {
  id: keyof AssessmentAnswers;
  text: string;
  subtext: string;
  placeholder: string;
  options?: string[];
  multiSelect?: boolean;
}

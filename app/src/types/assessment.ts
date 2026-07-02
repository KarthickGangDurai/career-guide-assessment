export interface PersonalInfo {
  fullName: string;
  age: string;
  sex: string;
  email: string;
  phone: string;
  educationStatus: string;
  schoolName: string;
  city: string;
}

export interface HollandCodeAnswer {
  realistic: number;
  investigative: number;
  artistic: number;
  social: number;
  enterprising: number;
  conventional: number;
}

export interface PersonalityAnswer {
  extrovertIntrovert: string;
  sensingIntuition: string;
  thinkingFeeling: string;
  judgingPerceiving: string;
}

export interface AntiListAnswer {
  deskWork: boolean;
  outdoorHeat: boolean;
  customerService: boolean;
  physicalLabor: boolean;
  repetitiveTasks: boolean;
  strictSchedule: boolean;
  soloWork: boolean;
  teamWork: boolean;
  mathHeavy: boolean;
  creativeWork: boolean;
  fastPaced: boolean;
  slowPaced: boolean;
}

export interface CareerGoalAnswer {
  shortTermGoal: string;
  summerJobPriority: string[];
  careerInterestLevel: string;
  exposureAreas: string[];
  networkingComfort: string;
}

export interface SkillsExperienceAnswer {
  lifeExperiences: string[];
  bestSkills: string[];
  leadershipExperience: string;
  problemSolvingStyle: string;
  communicationComfort: string;
  techComfort: string;
}

export interface BehavioralPsychologyAnswer {
  flowActivities: string[];
  mindsetType: string;
  motivationPrimary: string;
  motivationSecondary: string;
  stressCoping: string;
  feedbackResponse: string;
  autonomyNeed: string;
  masteryDrive: string;
  purposeImportance: string;
  biggestFear: string;
}

export interface ReflectionActionAnswer {
  ikigaiLove: string;
  ikigaiGoodAt: string;
  ikigaiWorldNeeds: string;
  ikigaiPaidFor: string;
  twoYearVision: string;
  idealWeekDay: string;
  successDefinition: string;
  supportNeeded: string[];
  readyToCommit: string;
}

export interface AssessmentData {
  id: string;
  submittedAt: string;
  personalInfo: PersonalInfo;
  hollandCode: HollandCodeAnswer;
  personality: PersonalityAnswer;
  antiList: AntiListAnswer;
  careerGoal: CareerGoalAnswer;
  skillsExperience: SkillsExperienceAnswer;
  behavioralPsychology: BehavioralPsychologyAnswer;
  reflectionAction: ReflectionActionAnswer;
}

export type SectionKey =
  | 'personal'
  | 'holland'
  | 'personality'
  | 'antilist'
  | 'careergoal'
  | 'skills'
  | 'behavioral'
  | 'reflection';

export interface Section {
  key: SectionKey;
  title: string;
  description: string;
  icon: string;
}

export interface MCQOption {
  value: string;
  label: string;
  description?: string;
}

export interface MCQQuestion {
  key: string;
  question: string;
  type: 'single' | 'multi' | 'scale';
  options: MCQOption[];
  maxScale?: number;
}

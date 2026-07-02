import { useState, useCallback } from 'react';
import type {
  PersonalInfo, HollandCodeAnswer, PersonalityAnswer, AntiListAnswer,
  CareerGoalAnswer, SkillsExperienceAnswer, BehavioralPsychologyAnswer,
  ReflectionActionAnswer, AssessmentData
} from '@/types/assessment';
import { saveAssessment } from '@/utils/storage';

const emptyPersonal: PersonalInfo = {
  fullName: '', age: '', sex: '', email: '', phone: '',
  educationStatus: '', schoolName: '', city: ''
};

const emptyHolland: HollandCodeAnswer = {
  realistic: 0, investigative: 0, artistic: 0,
  social: 0, enterprising: 0, conventional: 0
};

const emptyPersonality: PersonalityAnswer = {
  extrovertIntrovert: '', sensingIntuition: '', thinkingFeeling: '', judgingPerceiving: ''
};

const emptyAntiList: AntiListAnswer = {
  deskWork: false, outdoorHeat: false, customerService: false,
  physicalLabor: false, repetitiveTasks: false, strictSchedule: false,
  soloWork: false, teamWork: false, mathHeavy: false,
  creativeWork: false, fastPaced: false, slowPaced: false
};

const emptyCareerGoal: CareerGoalAnswer = {
  shortTermGoal: '', summerJobPriority: [], careerInterestLevel: '',
  exposureAreas: [], networkingComfort: ''
};

const emptySkills: SkillsExperienceAnswer = {
  lifeExperiences: [], bestSkills: [], leadershipExperience: '',
  problemSolvingStyle: '', communicationComfort: '', techComfort: ''
};

const emptyBehavioral: BehavioralPsychologyAnswer = {
  flowActivities: [], mindsetType: '', motivationPrimary: '',
  motivationSecondary: '', stressCoping: '', feedbackResponse: '',
  autonomyNeed: '', masteryDrive: '', purposeImportance: '', biggestFear: ''
};

const emptyReflection: ReflectionActionAnswer = {
  ikigaiLove: '', ikigaiGoodAt: '', ikigaiWorldNeeds: '',
  ikigaiPaidFor: '', twoYearVision: '', idealWeekDay: '',
  successDefinition: '', supportNeeded: [], readyToCommit: ''
};

export function useAssessment() {
  const [personalInfo, setPersonalInfo] = useState<PersonalInfo>(emptyPersonal);
  const [hollandCode, setHollandCode] = useState<HollandCodeAnswer>(emptyHolland);
  const [personality, setPersonality] = useState<PersonalityAnswer>(emptyPersonality);
  const [antiList, setAntiList] = useState<AntiListAnswer>(emptyAntiList);
  const [careerGoal, setCareerGoal] = useState<CareerGoalAnswer>(emptyCareerGoal);
  const [skillsExperience, setSkillsExperience] = useState<SkillsExperienceAnswer>(emptySkills);
  const [behavioralPsychology, setBehavioralPsychology] = useState<BehavioralPsychologyAnswer>(emptyBehavioral);
  const [reflectionAction, setReflectionAction] = useState<ReflectionActionAnswer>(emptyReflection);
  const [currentSection, setCurrentSection] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const updatePersonal = useCallback((field: keyof PersonalInfo, value: string) => {
    setPersonalInfo(prev => ({ ...prev, [field]: value }));
  }, []);

  const updateHolland = useCallback((field: keyof HollandCodeAnswer, value: number) => {
    setHollandCode(prev => ({ ...prev, [field]: value }));
  }, []);

  const updatePersonality = useCallback((field: keyof PersonalityAnswer, value: string) => {
    setPersonality(prev => ({ ...prev, [field]: value }));
  }, []);

  const updateAntiList = useCallback((field: keyof AntiListAnswer, value: boolean) => {
    setAntiList(prev => ({ ...prev, [field]: value }));
  }, []);

  const updateCareerGoal = useCallback((field: keyof CareerGoalAnswer, value: string | string[]) => {
    setCareerGoal(prev => ({ ...prev, [field]: value }));
  }, []);

  const updateSkills = useCallback((field: keyof SkillsExperienceAnswer, value: string | string[]) => {
    setSkillsExperience(prev => ({ ...prev, [field]: value }));
  }, []);

  const updateBehavioral = useCallback((field: keyof BehavioralPsychologyAnswer, value: string | string[]) => {
    setBehavioralPsychology(prev => ({ ...prev, [field]: value }));
  }, []);

  const updateReflection = useCallback((field: keyof ReflectionActionAnswer, value: string | string[]) => {
    setReflectionAction(prev => ({ ...prev, [field]: value }));
  }, []);

  const validateSection = useCallback((sectionIndex: number): boolean => {
    if (sectionIndex === 0) {
      return !!(personalInfo.fullName.trim() && personalInfo.age.trim() &&
        personalInfo.sex.trim() && personalInfo.email.trim() &&
        personalInfo.educationStatus.trim() && personalInfo.city.trim());
    }
    return true;
  }, [personalInfo]);

  const submitAssessment = useCallback((): boolean => {
    const assessment: AssessmentData = {
      id: crypto.randomUUID(),
      submittedAt: new Date().toISOString(),
      personalInfo,
      hollandCode,
      personality,
      antiList,
      careerGoal,
      skillsExperience,
      behavioralPsychology,
      reflectionAction
    };
    saveAssessment(assessment);
    setIsSubmitted(true);
    return true;
  }, [personalInfo, hollandCode, personality, antiList, careerGoal, skillsExperience, behavioralPsychology, reflectionAction]);

  const resetAssessment = useCallback(() => {
    setPersonalInfo(emptyPersonal);
    setHollandCode(emptyHolland);
    setPersonality(emptyPersonality);
    setAntiList(emptyAntiList);
    setCareerGoal(emptyCareerGoal);
    setSkillsExperience(emptySkills);
    setBehavioralPsychology(emptyBehavioral);
    setReflectionAction(emptyReflection);
    setCurrentSection(0);
    setIsSubmitted(false);
  }, []);

  return {
    personalInfo, hollandCode, personality, antiList,
    careerGoal, skillsExperience, behavioralPsychology, reflectionAction,
    currentSection, isSubmitted,
    updatePersonal, updateHolland, updatePersonality, updateAntiList,
    updateCareerGoal, updateSkills, updateBehavioral, updateReflection,
    setCurrentSection, submitAssessment, validateSection, resetAssessment
  };
}

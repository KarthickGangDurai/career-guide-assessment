import type { AssessmentData } from '@/types/assessment';

const STORAGE_KEY = 'career_assessments_v2';
const MENTOR_PASSWORD_KEY = 'mentor_auth';
const MENTOR_PASSWORD = 'careermentor2024';

export function saveAssessment(data: AssessmentData): void {
  const assessments = getAllAssessments();
  assessments.push(data);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(assessments));
}

export function getAllAssessments(): AssessmentData[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function getAssessmentById(id: string): AssessmentData | null {
  const assessments = getAllAssessments();
  return assessments.find(a => a.id === id) || null;
}

export function deleteAssessment(id: string): void {
  const assessments = getAllAssessments().filter(a => a.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(assessments));
}

export function exportToJSON(): string {
  const assessments = getAllAssessments();
  return JSON.stringify(assessments, null, 2);
}

export function exportToCSV(): string {
  const assessments = getAllAssessments();
  if (assessments.length === 0) return '';

  const headers = [
    'ID', 'Submitted At', 'Full Name', 'Age', 'Sex', 'Email', 'Phone',
    'Education Status', 'School Name', 'City',
    'Holland_R', 'Holland_I', 'Holland_A', 'Holland_S', 'Holland_E', 'Holland_C',
    'MBTI_EI', 'MBTI_SN', 'MBTI_TF', 'MBTI_JP',
    'ShortTermGoal', 'SummerJobPriority', 'CareerClarity', 'ExposureAreas', 'NetworkingComfort',
    'LifeExperiences', 'BestSkills', 'Leadership', 'ProblemSolving', 'Communication', 'TechComfort',
    'FlowActivities', 'Mindset', 'PrimaryMotivation', 'SecondaryMotivation',
    'StressCoping', 'FeedbackResponse', 'AutonomyNeed', 'MasteryDrive', 'PurposeImportance', 'BiggestFear',
    'Ikigai_Love', 'Ikigai_GoodAt', 'Ikigai_WorldNeeds', 'Ikigai_PaidFor',
    'TwoYearVision', 'IdealWorkday', 'SuccessDefinition', 'SupportNeeded', 'ReadyToCommit'
  ];

  const rows = assessments.map(a => [
    a.id, a.submittedAt, a.personalInfo.fullName, a.personalInfo.age,
    a.personalInfo.sex, a.personalInfo.email, a.personalInfo.phone,
    a.personalInfo.educationStatus, a.personalInfo.schoolName, a.personalInfo.city,
    a.hollandCode.realistic, a.hollandCode.investigative, a.hollandCode.artistic,
    a.hollandCode.social, a.hollandCode.enterprising, a.hollandCode.conventional,
    a.personality.extrovertIntrovert, a.personality.sensingIntuition,
    a.personality.thinkingFeeling, a.personality.judgingPerceiving,
    a.careerGoal.shortTermGoal, a.careerGoal.summerJobPriority.join('; '),
    a.careerGoal.careerInterestLevel, a.careerGoal.exposureAreas.join('; '),
    a.careerGoal.networkingComfort,
    a.skillsExperience.lifeExperiences.join('; '), a.skillsExperience.bestSkills.join('; '),
    a.skillsExperience.leadershipExperience, a.skillsExperience.problemSolvingStyle,
    a.skillsExperience.communicationComfort, a.skillsExperience.techComfort,
    a.behavioralPsychology.flowActivities.join('; '), a.behavioralPsychology.mindsetType,
    a.behavioralPsychology.motivationPrimary, a.behavioralPsychology.motivationSecondary,
    a.behavioralPsychology.stressCoping, a.behavioralPsychology.feedbackResponse,
    a.behavioralPsychology.autonomyNeed, a.behavioralPsychology.masteryDrive,
    a.behavioralPsychology.purposeImportance, a.behavioralPsychology.biggestFear,
    a.reflectionAction.ikigaiLove, a.reflectionAction.ikigaiGoodAt,
    a.reflectionAction.ikigaiWorldNeeds, a.reflectionAction.ikigaiPaidFor,
    a.reflectionAction.twoYearVision, a.reflectionAction.idealWeekDay,
    a.reflectionAction.successDefinition, a.reflectionAction.supportNeeded.join('; '),
    a.reflectionAction.readyToCommit
  ]);

  const escapeCSV = (value: string | number) => {
    const str = String(value).replace(/"/g, '""');
    if (str.includes(',') || str.includes('"') || str.includes('\n')) return `"${str}"`;
    return str;
  };

  return [headers.join(','), ...rows.map(r => r.map(escapeCSV).join(','))].join('\n');
}

export function verifyMentorPassword(password: string): boolean {
  return password === MENTOR_PASSWORD;
}

export function isMentorAuthenticated(): boolean {
  return localStorage.getItem(MENTOR_PASSWORD_KEY) === 'true';
}

export function setMentorAuthenticated(): void {
  localStorage.setItem(MENTOR_PASSWORD_KEY, 'true');
}

export function clearMentorAuthentication(): void {
  localStorage.removeItem(MENTOR_PASSWORD_KEY);
}

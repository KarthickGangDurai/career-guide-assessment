import { useState, useEffect, useRef } from 'react';
import { useAssessment } from '@/hooks/useAssessment';
import { useLanguage } from '@/i18n/LanguageContext';
import { getQuestions } from '@/i18n/questionTranslations';
import type { MCQQuestion } from '@/types/assessment';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { MentorDashboard } from '@/sections/MentorDashboard';
import {
  User, Compass, Brain, Ban, Target, Lightbulb, Heart, Sparkles,
  ChevronRight, ChevronLeft, Send, CheckCircle, Shield, Menu, X, Globe
} from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  User: <User className="w-5 h-5" />,
  Compass: <Compass className="w-5 h-5" />,
  Brain: <Brain className="w-5 h-5" />,
  Ban: <Ban className="w-5 h-5" />,
  Target: <Target className="w-5 h-5" />,
  Lightbulb: <Lightbulb className="w-5 h-5" />,
  Heart: <Heart className="w-5 h-5" />,
  Sparkles: <Sparkles className="w-5 h-5" />
};

// ─── MCQ Components ───────────────────────────────────────────────

function ScaleQuestion({ question, value, onChange }: {
  question: MCQQuestion; value: number; onChange: (v: number) => void;
}) {
  return (
    <div className="space-y-4">
      <h3 className="text-base font-semibold text-slate-800">{question.question}</h3>
      <div className="grid gap-2">
        {question.options.map((opt) => {
          const num = parseInt(opt.value);
          const isSelected = value === num;
          return (
            <button
              key={opt.value}
              onClick={() => onChange(num)}
              className={`flex items-center gap-4 p-4 rounded-xl border-2 text-left transition-all ${
                isSelected ? 'border-teal-500 bg-teal-50 shadow-sm' : 'border-slate-100 bg-white hover:border-slate-200 hover:bg-slate-50'
              }`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${
                isSelected ? 'bg-teal-600 text-white' : 'bg-slate-100 text-slate-500'
              }`}>{opt.value}</div>
              <div>
                <div className="font-medium text-slate-800 text-sm">{opt.label}</div>
                {opt.description && <div className="text-xs text-slate-500 mt-0.5">{opt.description}</div>}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function SingleQuestion({ question, value, onChange }: {
  question: MCQQuestion; value: string; onChange: (v: string) => void;
}) {
  return (
    <div className="space-y-4">
      <h3 className="text-base font-semibold text-slate-800">{question.question}</h3>
      <div className="grid gap-2">
        {question.options.map((opt) => {
          const isSelected = value === opt.value;
          return (
            <button
              key={opt.value}
              onClick={() => onChange(opt.value)}
              className={`flex items-start gap-3 p-4 rounded-xl border-2 text-left transition-all ${
                isSelected ? 'border-teal-500 bg-teal-50 shadow-sm' : 'border-slate-100 bg-white hover:border-slate-200 hover:bg-slate-50'
              }`}
            >
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 ${
                isSelected ? 'border-teal-500 bg-teal-500' : 'border-slate-300'
              }`}>{isSelected && <div className="w-2 h-2 rounded-full bg-white" />}</div>
              <div>
                <div className="font-medium text-slate-800 text-sm">{opt.label}</div>
                {opt.description && <div className="text-xs text-slate-500 mt-0.5">{opt.description}</div>}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function MultiQuestion({ question, values, onChange }: {
  question: MCQQuestion; values: string[]; onChange: (v: string[]) => void;
}) {
  const toggle = (val: string) => {
    if (values.includes(val)) onChange(values.filter(v => v !== val));
    else onChange([...values, val]);
  };
  return (
    <div className="space-y-4">
      <h3 className="text-base font-semibold text-slate-800">{question.question}</h3>
      <div className="grid gap-2">
        {question.options.map((opt) => {
          const isSelected = values.includes(opt.value);
          return (
            <button
              key={opt.value}
              onClick={() => toggle(opt.value)}
              className={`flex items-start gap-3 p-4 rounded-xl border-2 text-left transition-all ${
                isSelected ? 'border-teal-500 bg-teal-50 shadow-sm' : 'border-slate-100 bg-white hover:border-slate-200 hover:bg-slate-50'
              }`}
            >
              <div className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 mt-0.5 ${
                isSelected ? 'border-teal-500 bg-teal-500' : 'border-slate-300'
              }`}>{isSelected && <CheckCircle className="w-3.5 h-3.5 text-white" />}</div>
              <div>
                <div className="font-medium text-slate-800 text-sm">{opt.label}</div>
                {opt.description && <div className="text-xs text-slate-500 mt-0.5">{opt.description}</div>}
              </div>
            </button>
          );
        })}
      </div>
      {values.length > 0 && <p className="text-xs text-teal-600 font-medium">{values.length} selected</p>}
    </div>
  );
}

// ─── Section Renderers ────────────────────────────────────────────

// Anti-list key mapping
const antiListKeyMap: Record<string, string> = {
  antiDeskWork: 'deskWork', antiOutdoorHeat: 'outdoorHeat', antiCustomerService: 'customerService',
  antiPhysicalLabor: 'physicalLabor', antiRepetitive: 'repetitiveTasks', antiStrictSchedule: 'strictSchedule',
  antiSoloWork: 'soloWork', antiMath: 'mathHeavy', antiFastPaced: 'fastPaced', antiPublicSpeaking: 'slowPaced',
};

function App() {
  const [showMentor, setShowMentor] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const assessment = useAssessment();
  const { language, toggleLanguage, t } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);

  // Get translated questions
  const q = getQuestions(language);

  const sections = [
    { key: 'personal', title: t('section.personal.title'), description: t('section.personal.desc'), icon: 'User' },
    { key: 'holland', title: t('section.holland.title'), description: t('section.holland.desc'), icon: 'Compass' },
    { key: 'personality', title: t('section.personality.title'), description: t('section.personality.desc'), icon: 'Brain' },
    { key: 'antilist', title: t('section.antilist.title'), description: t('section.antilist.desc'), icon: 'Ban' },
    { key: 'careergoal', title: t('section.careergoal.title'), description: t('section.careergoal.desc'), icon: 'Target' },
    { key: 'skills', title: t('section.skills.title'), description: t('section.skills.desc'), icon: 'Lightbulb' },
    { key: 'behavioral', title: t('section.behavioral.title'), description: t('section.behavioral.desc'), icon: 'Heart' },
    { key: 'reflection', title: t('section.reflection.title'), description: t('section.reflection.desc'), icon: 'Sparkles' }
  ];

  useEffect(() => {
    if (sectionRef.current && !showMentor) {
      sectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [assessment.currentSection, showMentor]);

  useEffect(() => {
    if (window.location.hash === '#/mentor') setShowMentor(true);
  }, []);

  const handleNext = () => {
    if (assessment.validateSection(assessment.currentSection)) {
      if (assessment.currentSection < sections.length - 1) assessment.setCurrentSection(assessment.currentSection + 1);
    }
  };
  const handlePrev = () => { if (assessment.currentSection > 0) assessment.setCurrentSection(assessment.currentSection - 1); };
  const handleSubmit = () => assessment.submitAssessment();
  const handleReset = () => assessment.resetAssessment();
  const progress = ((assessment.currentSection + 1) / sections.length) * 100;

  // Anti-list state
  const [antiResponses, setAntiResponses] = useState<Record<string, string>>({});
  const handleAntiChange = (qKey: string, value: string) => {
    setAntiResponses(prev => ({ ...prev, [qKey]: value }));
    const mapKey = antiListKeyMap[qKey];
    if (mapKey) assessment.updateAntiList(mapKey as keyof typeof assessment.antiList, value === 'dealbreaker' || value === 'dislike');
  };

  const renderSection = () => {
    switch (assessment.currentSection) {
      case 0: return (
        <div className="space-y-4">
          {q.personalFields.map((f) => (
            <div key={f.key}>
              <Label className="text-sm font-medium text-slate-700 mb-1.5 block">{f.label} {f.required && <span className="text-red-500">*</span>}</Label>
              <Input type={f.type} placeholder={f.placeholder}
                value={assessment.personalInfo[f.key as keyof typeof assessment.personalInfo]}
                onChange={(e) => assessment.updatePersonal(f.key as keyof typeof assessment.personalInfo, e.target.value)}
                className="bg-white" required={f.required} />
            </div>
          ))}
        </div>
      );
      case 1: return (
        <div className="space-y-8">
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 text-sm text-blue-800" dangerouslySetInnerHTML={{ __html: t('holland.intro') }} />
          {q.hollandQuestions.map((quest) => (
            <ScaleQuestion key={quest.key} question={quest}
              value={assessment.hollandCode[quest.key as keyof typeof assessment.hollandCode]}
              onChange={(v) => assessment.updateHolland(quest.key as keyof typeof assessment.hollandCode, v)} />
          ))}
        </div>
      );
      case 2: return (
        <div className="space-y-8">
          <div className="bg-purple-50 border border-purple-100 rounded-xl p-4 text-sm text-purple-800" dangerouslySetInnerHTML={{ __html: t('personality.intro') }} />
          {q.personalityQuestions.map((quest) => (
            <SingleQuestion key={quest.key} question={quest}
              value={assessment.personality[quest.key as keyof typeof assessment.personality]}
              onChange={(v) => assessment.updatePersonality(quest.key as keyof typeof assessment.personality, v)} />
          ))}
        </div>
      );
      case 3: return (
        <div className="space-y-8">
          <div className="bg-red-50 border border-red-100 rounded-xl p-4 text-sm text-red-800" dangerouslySetInnerHTML={{ __html: t('antilist.intro') }} />
          {q.antiListQuestions.map((quest) => (
            <SingleQuestion key={quest.key} question={quest} value={antiResponses[quest.key] || ''}
              onChange={(v) => handleAntiChange(quest.key, v)} />
          ))}
        </div>
      );
      case 4: return (
        <div className="space-y-8">
          <div className="bg-green-50 border border-green-100 rounded-xl p-4 text-sm text-green-800" dangerouslySetInnerHTML={{ __html: t('careergoal.intro') }} />
          {q.careerGoalQuestions.map((quest) => quest.type === 'multi' ? (
            <MultiQuestion key={quest.key} question={quest}
              values={assessment.careerGoal[quest.key as keyof typeof assessment.careerGoal] as string[]}
              onChange={(v) => assessment.updateCareerGoal(quest.key as keyof typeof assessment.careerGoal, v)} />
          ) : (
            <SingleQuestion key={quest.key} question={quest}
              value={assessment.careerGoal[quest.key as keyof typeof assessment.careerGoal] as string}
              onChange={(v) => assessment.updateCareerGoal(quest.key as keyof typeof assessment.careerGoal, v)} />
          ))}
        </div>
      );
      case 5: return (
        <div className="space-y-8">
          <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 text-sm text-amber-800" dangerouslySetInnerHTML={{ __html: t('skills.intro') }} />
          {q.skillsQuestions.map((quest) => quest.type === 'multi' ? (
            <MultiQuestion key={quest.key} question={quest}
              values={assessment.skillsExperience[quest.key as keyof typeof assessment.skillsExperience] as string[]}
              onChange={(v) => assessment.updateSkills(quest.key as keyof typeof assessment.skillsExperience, v)} />
          ) : (
            <SingleQuestion key={quest.key} question={quest}
              value={assessment.skillsExperience[quest.key as keyof typeof assessment.skillsExperience] as string}
              onChange={(v) => assessment.updateSkills(quest.key as keyof typeof assessment.skillsExperience, v)} />
          ))}
        </div>
      );
      case 6: return (
        <div className="space-y-8">
          <div className="bg-rose-50 border border-rose-100 rounded-xl p-4 text-sm text-rose-800" dangerouslySetInnerHTML={{ __html: t('behavioral.intro') }} />
          {q.behavioralQuestions.map((quest) => quest.type === 'multi' ? (
            <MultiQuestion key={quest.key} question={quest}
              values={assessment.behavioralPsychology[quest.key as keyof typeof assessment.behavioralPsychology] as string[]}
              onChange={(v) => assessment.updateBehavioral(quest.key as keyof typeof assessment.behavioralPsychology, v)} />
          ) : (
            <SingleQuestion key={quest.key} question={quest}
              value={assessment.behavioralPsychology[quest.key as keyof typeof assessment.behavioralPsychology] as string}
              onChange={(v) => assessment.updateBehavioral(quest.key as keyof typeof assessment.behavioralPsychology, v)} />
          ))}
        </div>
      );
      case 7: return (
        <div className="space-y-8">
          <div className="bg-teal-50 border border-teal-100 rounded-xl p-4 text-sm text-teal-800" dangerouslySetInnerHTML={{ __html: t('reflection.intro') }} />
          {q.reflectionQuestions.map((quest) => quest.type === 'multi' ? (
            <MultiQuestion key={quest.key} question={quest}
              values={assessment.reflectionAction[quest.key as keyof typeof assessment.reflectionAction] as string[]}
              onChange={(v) => assessment.updateReflection(quest.key as keyof typeof assessment.reflectionAction, v)} />
          ) : (
            <SingleQuestion key={quest.key} question={quest}
              value={assessment.reflectionAction[quest.key as keyof typeof assessment.reflectionAction] as string}
              onChange={(v) => assessment.updateReflection(quest.key as keyof typeof assessment.reflectionAction, v)} />
          ))}
        </div>
      );
      default: return null;
    }
  };

  if (showMentor) return <MentorDashboard onBack={() => { setShowMentor(false); window.location.hash = ''; }} />;

  if (assessment.isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-teal-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-lg text-center shadow-lg border-0">
          <CardContent className="pt-10 pb-10 px-8">
            <div className="w-20 h-20 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-teal-600" />
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-3">{t('thankyou.title')}</h2>
            <p className="text-slate-600 mb-2">{t('thankyou.line1')}</p>
            <p className="text-slate-500 mb-8 text-sm">{t('thankyou.line2')}</p>
            <Button onClick={handleReset} className="bg-teal-600 hover:bg-teal-700 text-white px-8">{t('btn.submitAnother')}</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-teal-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-teal-600 rounded-xl flex items-center justify-center">
              <Compass className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-800 leading-tight">{t('app.title')}</h1>
              <p className="text-xs text-slate-500">{t('app.subtitle')}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {/* Language Toggle */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-teal-600 transition-colors px-3 py-2 rounded-lg hover:bg-slate-50 border border-slate-200"
              title={language === 'en' ? 'Switch to German' : 'Switch to English'}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{language === 'en' ? 'DE' : 'EN'}</span>
            </button>
            <button
              onClick={() => { setShowMentor(true); window.location.hash = '#/mentor'; }}
              className="hidden sm:flex items-center gap-2 text-xs text-slate-400 hover:text-teal-600 transition-colors px-3 py-2 rounded-lg hover:bg-slate-50"
            >
              <Shield className="w-3.5 h-3.5" />
              {t('mentor.access')}
            </button>
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="sm:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg">
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="sm:hidden border-t border-slate-100 px-4 py-3 bg-white">
            <button onClick={toggleLanguage}
              className="flex items-center gap-2 text-sm text-slate-600 hover:text-teal-600 py-2 w-full">
              <Globe className="w-4 h-4" />
              {language === 'en' ? 'Switch to Deutsch' : 'Switch to English'}
            </button>
            <button onClick={() => { setShowMentor(true); window.location.hash = '#/mentor'; setMobileMenuOpen(false); }}
              className="flex items-center gap-2 text-sm text-slate-600 hover:text-teal-600 py-2 w-full">
              <Shield className="w-4 h-4" />
              {t('mentor.access')}
            </button>
          </div>
        )}
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        {/* Intro */}
        {assessment.currentSection === 0 && (
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 bg-teal-50 text-teal-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
              <Sparkles className="w-4 h-4" />
              {t('intro.badge')}
            </div>
            <h2 className="text-3xl font-bold text-slate-800 mb-3">{t('intro.title')}</h2>
            <p className="text-slate-600 max-w-2xl mx-auto text-base leading-relaxed">{t('intro.description')}</p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card className="shadow-sm border-0 sticky top-24">
              <CardContent className="p-5">
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium text-slate-500">{t('progress.label')}</span>
                    <span className="text-xs font-bold text-teal-600">{Math.round(progress)}%</span>
                  </div>
                  <Progress value={progress} className="h-2 bg-slate-100" />
                </div>
                <Separator className="my-4" />
                <nav className="space-y-1">
                  {sections.map((section, index) => {
                    const isActive = index === assessment.currentSection;
                    const isCompleted = index < assessment.currentSection;
                    return (
                      <button key={section.key}
                        onClick={() => { if (isCompleted) assessment.setCurrentSection(index); }}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all text-sm ${
                          isActive ? 'bg-teal-50 text-teal-700 font-medium' :
                          isCompleted ? 'text-slate-600 hover:bg-slate-50' : 'text-slate-400 cursor-not-allowed'
                        }`}
                      >
                        <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold ${
                          isActive ? 'bg-teal-600 text-white' : isCompleted ? 'bg-teal-100 text-teal-600' : 'bg-slate-100 text-slate-400'
                        }`}>{isCompleted ? <CheckCircle className="w-4 h-4" /> : index + 1}</div>
                        <div className="flex-1 min-w-0">
                          <div className="truncate text-sm">{section.title}</div>
                          <div className="truncate text-[11px] opacity-70 hidden sm:block">{section.description}</div>
                        </div>
                      </button>
                    );
                  })}
                </nav>
              </CardContent>
            </Card>
          </div>

          {/* Main Form */}
          <div className="lg:col-span-3" ref={sectionRef}>
            <Card className="shadow-sm border-0">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-teal-50 rounded-xl flex items-center justify-center text-teal-600">
                    {iconMap[sections[assessment.currentSection].icon]}
                  </div>
                  <div>
                    <CardTitle className="text-xl text-slate-800">{sections[assessment.currentSection].title}</CardTitle>
                    <CardDescription className="text-slate-500">{sections[assessment.currentSection].description}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <Separator className="mb-6" />
                {renderSection()}

                <div className="flex items-center justify-between mt-8 pt-4 border-t border-slate-100">
                  <Button variant="outline" onClick={handlePrev} disabled={assessment.currentSection === 0} className="flex items-center gap-2">
                    <ChevronLeft className="w-4 h-4" /> {t('btn.previous')}
                  </Button>
                  <span className="text-xs text-slate-400 hidden sm:inline">
                    {t('progress.section')} {assessment.currentSection + 1} {t('progress.of')} {sections.length}
                  </span>
                  {assessment.currentSection < sections.length - 1 ? (
                    <Button onClick={handleNext} className="flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white">
                      {t('btn.next')} <ChevronRight className="w-4 h-4" />
                    </Button>
                  ) : (
                    <Button onClick={handleSubmit} className="flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white">
                      {t('btn.submit')} <Send className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <footer className="bg-white border-t border-slate-100 mt-12">
        <div className="max-w-5xl mx-auto px-4 py-6 text-center">
          <p className="text-sm text-slate-500">{t('footer.text')}</p>
        </div>
      </footer>
    </div>
  );
}

export default App;

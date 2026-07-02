import { useState, useMemo } from 'react';
import { useLanguage } from '@/i18n/LanguageContext';
import {
  getAllAssessments, verifyMentorPassword, isMentorAuthenticated,
  setMentorAuthenticated, clearMentorAuthentication, exportToJSON, exportToCSV, deleteAssessment
} from '@/utils/storage';
import type { AssessmentData } from '@/types/assessment';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  ArrowLeft, Shield, Search, Download, Trash2, Users,
  Calendar, FileText, LogOut, ChevronDown, ChevronUp, BarChart3
} from 'lucide-react';

interface MentorDashboardProps {
  onBack: () => void;
}

export function MentorDashboard({ onBack }: MentorDashboardProps) {
  const { t } = useLanguage();
  const [password, setPassword] = useState('');
  const [authenticated, setAuthenticated] = useState(isMentorAuthenticated());
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedAssessment, setSelectedAssessment] = useState<AssessmentData | null>(null);
  const [assessments, setAssessments] = useState<AssessmentData[]>(getAllAssessments());
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});
  const [activeTab, setActiveTab] = useState<'list' | 'stats'>('list');

  const handleLogin = () => {
    if (verifyMentorPassword(password)) {
      setMentorAuthenticated();
      setAuthenticated(true);
      setError('');
    } else {
      setError(t('mentor.error'));
    }
  };

  const handleLogout = () => {
    clearMentorAuthentication();
    setAuthenticated(false);
    setPassword('');
    onBack();
  };

  const refreshData = () => setAssessments(getAllAssessments());

  const handleDelete = (id: string) => {
    if (window.confirm(t('dashboard.deleteConfirm'))) {
      deleteAssessment(id);
      refreshData();
      if (selectedAssessment?.id === id) setSelectedAssessment(null);
    }
  };

  const handleExportJSON = () => {
    const blob = new Blob([exportToJSON()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `assessments_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportCSV = () => {
    const blob = new Blob([exportToCSV()], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `assessments_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const toggleSection = (key: string) => {
    setExpandedSections(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const filteredAssessments = useMemo(() => {
    if (!searchTerm.trim()) return assessments;
    const term = searchTerm.toLowerCase();
    return assessments.filter(a =>
      a.personalInfo.fullName.toLowerCase().includes(term) ||
      a.personalInfo.email.toLowerCase().includes(term) ||
      a.personalInfo.city.toLowerCase().includes(term)
    );
  }, [assessments, searchTerm]);

  const stats = useMemo(() => {
    const total = assessments.length;
    const bySex: Record<string, number> = {};
    const byAge: Record<string, number> = {};
    const byCity: Record<string, number> = {};
    const byEdu: Record<string, number> = {};
    const dailySubs: Record<string, number> = {};
    const hollandScores: Record<string, number[]> = { realistic: [], investigative: [], artistic: [], social: [], enterprising: [], conventional: [] };
    const mindsetTypes: Record<string, number> = {};
    const motivationPrimary: Record<string, number> = {};
    const topFears: Record<string, number> = {};

    assessments.forEach(a => {
      const sex = a.personalInfo.sex || 'Not specified';
      bySex[sex] = (bySex[sex] || 0) + 1;
      const age = a.personalInfo.age || 'Unknown';
      byAge[age] = (byAge[age] || 0) + 1;
      const city = a.personalInfo.city || 'Unknown';
      byCity[city] = (byCity[city] || 0) + 1;
      const edu = a.personalInfo.educationStatus || 'Unknown';
      byEdu[edu] = (byEdu[edu] || 0) + 1;
      const date = new Date(a.submittedAt).toLocaleDateString();
      dailySubs[date] = (dailySubs[date] || 0) + 1;

      hollandScores.realistic.push(a.hollandCode.realistic);
      hollandScores.investigative.push(a.hollandCode.investigative);
      hollandScores.artistic.push(a.hollandCode.artistic);
      hollandScores.social.push(a.hollandCode.social);
      hollandScores.enterprising.push(a.hollandCode.enterprising);
      hollandScores.conventional.push(a.hollandCode.conventional);

      if (a.behavioralPsychology.mindsetType) mindsetTypes[a.behavioralPsychology.mindsetType] = (mindsetTypes[a.behavioralPsychology.mindsetType] || 0) + 1;
      if (a.behavioralPsychology.motivationPrimary) motivationPrimary[a.behavioralPsychology.motivationPrimary] = (motivationPrimary[a.behavioralPsychology.motivationPrimary] || 0) + 1;
      if (a.behavioralPsychology.biggestFear) topFears[a.behavioralPsychology.biggestFear] = (topFears[a.behavioralPsychology.biggestFear] || 0) + 1;
    });

    const avgHolland: Record<string, number> = {};
    Object.entries(hollandScores).forEach(([key, vals]) => {
      avgHolland[key] = vals.length > 0 ? +(vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(1) : 0;
    });

    return { total, bySex, byAge, byCity, byEdu, dailySubs, avgHolland, mindsetTypes, motivationPrimary, topFears };
  }, [assessments]);

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-teal-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md shadow-lg border-0">
          <CardHeader className="text-center pb-4">
            <div className="w-16 h-16 bg-teal-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-teal-600" />
            </div>
            <CardTitle className="text-xl text-slate-800">{t('mentor.title')}</CardTitle>
            <CardDescription className="text-slate-500">{t('mentor.description')}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input type="password" placeholder={t('mentor.placeholder')} value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
              className="bg-white border-slate-200 focus:border-teal-500" />
            {error && <p className="text-sm text-red-500 bg-red-50 px-3 py-2 rounded-lg">{error}</p>}
            <div className="flex gap-3">
              <Button variant="outline" onClick={onBack} className="flex-1 border-slate-200">
                <ArrowLeft className="w-4 h-4 mr-2" /> {t('btn.back')}
              </Button>
              <Button onClick={handleLogin} className="flex-1 bg-teal-600 hover:bg-teal-700 text-white">
                {t('btn.accessDashboard')}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-teal-50">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={onBack} className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="w-10 h-10 bg-teal-600 rounded-xl flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-800 leading-tight">{t('dashboard.title')}</h1>
              <p className="text-xs text-slate-500">{t('dashboard.subtitle')}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={handleExportJSON} className="hidden sm:flex items-center gap-2 border-slate-200 text-slate-600">
              <Download className="w-4 h-4" /> {t('btn.exportJSON')}
            </Button>
            <Button variant="outline" size="sm" onClick={handleExportCSV} className="hidden sm:flex items-center gap-2 border-slate-200 text-slate-600">
              <Download className="w-4 h-4" /> {t('btn.exportCSV')}
            </Button>
            <Button variant="outline" size="sm" onClick={handleLogout} className="flex items-center gap-2 border-slate-200 text-red-500 hover:text-red-600 hover:bg-red-50">
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">{t('btn.logout')}</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <Card className="border-0 shadow-sm"><CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-teal-100 rounded-xl flex items-center justify-center"><Users className="w-5 h-5 text-teal-600" /></div>
              <div><p className="text-2xl font-bold text-slate-800">{stats.total}</p><p className="text-xs text-slate-500">{t('dashboard.totalResponses')}</p></div>
            </div>
          </CardContent></Card>
          <Card className="border-0 shadow-sm"><CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center"><Calendar className="w-5 h-5 text-blue-600" /></div>
              <div><p className="text-2xl font-bold text-slate-800">{Object.keys(stats.dailySubs).length}</p><p className="text-xs text-slate-500">{t('dashboard.activeDays')}</p></div>
            </div>
          </CardContent></Card>
          <Card className="border-0 shadow-sm"><CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center"><BarChart3 className="w-5 h-5 text-purple-600" /></div>
              <div><p className="text-2xl font-bold text-slate-800">{Object.keys(stats.byEdu).length}</p><p className="text-xs text-slate-500">{t('dashboard.educationTypes')}</p></div>
            </div>
          </CardContent></Card>
          <Card className="border-0 shadow-sm"><CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center"><FileText className="w-5 h-5 text-orange-600" /></div>
              <div><p className="text-2xl font-bold text-slate-800">{Object.keys(stats.byCity).length}</p><p className="text-xs text-slate-500">{t('dashboard.cities')}</p></div>
            </div>
          </CardContent></Card>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-2 mb-4">
          <button onClick={() => setActiveTab('list')} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === 'list' ? 'bg-teal-600 text-white' : 'bg-white text-slate-600 hover:bg-slate-100'}`}>
            {t('dashboard.allResponses')}
          </button>
          <button onClick={() => setActiveTab('stats')} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === 'stats' ? 'bg-teal-600 text-white' : 'bg-white text-slate-600 hover:bg-slate-100'}`}>
            {t('dashboard.analytics')}
          </button>
        </div>

        {activeTab === 'list' ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1">
              <Card className="border-0 shadow-sm">
                <CardHeader className="pb-3">
                  <div className="relative">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <Input placeholder={t('dashboard.searchPlaceholder')} value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)} className="pl-9 bg-white border-slate-200" />
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="space-y-2 max-h-[600px] overflow-y-auto pr-1">
                    {filteredAssessments.length === 0 ? (
                      <p className="text-sm text-slate-400 text-center py-8">{searchTerm ? t('dashboard.noResults') : t('dashboard.noAssessments')}</p>
                    ) : (
                      filteredAssessments.map((a) => (
                        <button key={a.id} onClick={() => { setSelectedAssessment(a); refreshData(); }}
                          className={`w-full text-left p-3 rounded-lg transition-all text-sm ${
                            selectedAssessment?.id === a.id ? 'bg-teal-50 border border-teal-200' : 'bg-white border border-slate-100 hover:border-slate-200'
                          }`}>
                          <div className="flex items-center justify-between">
                            <span className="font-medium text-slate-800 truncate">{a.personalInfo.fullName}</span>
                            <span className="text-xs text-slate-400 flex-shrink-0 ml-2">{new Date(a.submittedAt).toLocaleDateString()}</span>
                          </div>
                          <div className="text-xs text-slate-500 mt-1">{a.personalInfo.age} yrs · {a.personalInfo.city}</div>
                        </button>
                      ))
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
            <div className="lg:col-span-2">
              {selectedAssessment ? (
                <AssessmentDetail assessment={selectedAssessment} onDelete={() => handleDelete(selectedAssessment.id)}
                  expandedSections={expandedSections} toggleSection={toggleSection} />
              ) : (
                <Card className="border-0 shadow-sm h-full flex items-center justify-center min-h-[400px]">
                  <CardContent className="text-center">
                    <FileText className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                    <p className="text-slate-500">{t('dashboard.selectResponse')}</p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        ) : (
          <AnalyticsView stats={stats} />
        )}
      </main>
    </div>
  );
}

function AssessmentDetail({ assessment, onDelete, expandedSections, toggleSection }: {
  assessment: AssessmentData;
  onDelete: () => void;
  expandedSections: Record<string, boolean>;
  toggleSection: (key: string) => void;
}) {
  const { t } = useLanguage();

  const sectionDefs = [
    {
      key: 'personal', title: t('detail.personal'),
      data: [
        [t('detail.personal'), assessment.personalInfo.fullName], ['Age', assessment.personalInfo.age],
        ['Sex', assessment.personalInfo.sex], ['Email', assessment.personalInfo.email],
        ['Phone', assessment.personalInfo.phone || '-'], ['Education', assessment.personalInfo.educationStatus],
        ['School', assessment.personalInfo.schoolName || '-'], ['City', assessment.personalInfo.city]
      ]
    },
    {
      key: 'holland', title: t('detail.holland'),
      data: [
        ['Realistic (hands-on, physical)', `${assessment.hollandCode.realistic}/5`],
        ['Investigative (analytical, research)', `${assessment.hollandCode.investigative}/5`],
        ['Artistic (creative, expressive)', `${assessment.hollandCode.artistic}/5`],
        ['Social (helping, teaching)', `${assessment.hollandCode.social}/5`],
        ['Enterprising (leading, persuading)', `${assessment.hollandCode.enterprising}/5`],
        ['Conventional (organizing, data)', `${assessment.hollandCode.conventional}/5`],
      ]
    },
    {
      key: 'personality', title: t('detail.personality'),
      data: [
        ['Extrovert/Introvert', assessment.personality.extrovertIntrovert || '-'],
        ['Sensing/Intuition', assessment.personality.sensingIntuition || '-'],
        ['Thinking/Feeling', assessment.personality.thinkingFeeling || '-'],
        ['Judging/Perceiving', assessment.personality.judgingPerceiving || '-'],
      ]
    },
    {
      key: 'careergoal', title: t('detail.careergoal'),
      data: [
        ['Short-Term Goal', assessment.careerGoal.shortTermGoal || '-'],
        ['Summer Job Priorities', assessment.careerGoal.summerJobPriority.join(', ') || '-'],
        ['Career Clarity Level', assessment.careerGoal.careerInterestLevel || '-'],
        ['Exposure Areas', assessment.careerGoal.exposureAreas.join(', ') || '-'],
        ['Networking Comfort', assessment.careerGoal.networkingComfort || '-'],
      ]
    },
    {
      key: 'skills', title: t('detail.skills'),
      data: [
        ['Life Experiences', assessment.skillsExperience.lifeExperiences.join(', ') || '-'],
        ['Best Skills', assessment.skillsExperience.bestSkills.join(', ') || '-'],
        ['Leadership Experience', assessment.skillsExperience.leadershipExperience || '-'],
        ['Problem-Solving Style', assessment.skillsExperience.problemSolvingStyle || '-'],
        ['Communication Comfort', assessment.skillsExperience.communicationComfort || '-'],
        ['Tech Comfort', assessment.skillsExperience.techComfort || '-'],
      ]
    },
    {
      key: 'behavioral', title: t('detail.behavioral'),
      data: [
        ['Flow Activities', assessment.behavioralPsychology.flowActivities.join(', ') || '-'],
        ['Mindset Type', assessment.behavioralPsychology.mindsetType || '-'],
        ['Primary Motivation', assessment.behavioralPsychology.motivationPrimary || '-'],
        ['Secondary Motivation', assessment.behavioralPsychology.motivationSecondary || '-'],
        ['Stress Coping', assessment.behavioralPsychology.stressCoping || '-'],
        ['Feedback Response', assessment.behavioralPsychology.feedbackResponse || '-'],
        ['Autonomy Need', assessment.behavioralPsychology.autonomyNeed || '-'],
        ['Mastery Drive', assessment.behavioralPsychology.masteryDrive || '-'],
        ['Purpose Importance', assessment.behavioralPsychology.purposeImportance || '-'],
        ['Biggest Fear', assessment.behavioralPsychology.biggestFear || '-'],
      ]
    },
    {
      key: 'reflection', title: t('detail.reflection'),
      data: [
        ['What They Love (Ikigai)', assessment.reflectionAction.ikigaiLove || '-'],
        ['What They Are Good At', assessment.reflectionAction.ikigaiGoodAt || '-'],
        ['What the World Needs', assessment.reflectionAction.ikigaiWorldNeeds || '-'],
        ['What They Can Be Paid For', assessment.reflectionAction.ikigaiPaidFor || '-'],
        ['2-Year Vision', assessment.reflectionAction.twoYearVision || '-'],
        ['Ideal Workday', assessment.reflectionAction.idealWeekDay || '-'],
        ['Success Definition', assessment.reflectionAction.successDefinition || '-'],
        ['Support Needed', assessment.reflectionAction.supportNeeded.join(', ') || '-'],
        ['Commitment Level', assessment.reflectionAction.readyToCommit || '-'],
      ]
    }
  ];

  return (
    <Card className="border-0 shadow-sm">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg">{assessment.personalInfo.fullName}</CardTitle>
            <CardDescription>{t('detail.submittedOn')} {new Date(assessment.submittedAt).toLocaleString()}</CardDescription>
          </div>
          <Button variant="outline" size="sm" onClick={onDelete} className="text-red-500 hover:text-red-600 hover:bg-red-50 border-slate-200">
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-3 max-h-[700px] overflow-y-auto pr-2">
        {sectionDefs.map((section) => (
          <div key={section.key} className="border border-slate-100 rounded-lg overflow-hidden">
            <button onClick={() => toggleSection(section.key)}
              className="w-full flex items-center justify-between p-3 bg-slate-50 hover:bg-slate-100 transition-colors text-left">
              <span className="font-medium text-slate-800 text-sm">{section.title}</span>
              {expandedSections[section.key] ? <ChevronUp className="w-4 h-4 text-slate-500" /> : <ChevronDown className="w-4 h-4 text-slate-500" />}
            </button>
            {expandedSections[section.key] && (
              <div className="p-3 space-y-3">
                {section.data.map(([label, value]) => (
                  <div key={String(label)}>
                    <p className="text-xs font-medium text-slate-500 mb-1">{label}</p>
                    <p className="text-sm text-slate-800 whitespace-pre-wrap bg-white p-2 rounded border border-slate-100">
                      {value || <span className="text-slate-400 italic">Not answered</span>}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function AnalyticsView({ stats }: { stats: any }) {
  const { t } = useLanguage();

  const maxVal = (obj: Record<string, number>) => Math.max(1, ...Object.values(obj).map(v => Number(v) || 0));

  const renderBar = (label: string, count: number, max: number, color: string) => (
    <div key={label} className="flex items-center gap-3 text-sm">
      <span className="w-36 text-right text-slate-600 text-xs truncate">{label}</span>
      <div className="flex-1 bg-slate-100 rounded-full h-6 overflow-hidden relative">
        <div className={`h-full ${color} rounded-full flex items-center justify-end pr-2 transition-all`}
          style={{ width: `${max > 0 ? (count / max) * 100 : 0}%` }}>
          <span className="text-xs text-white font-medium">{typeof count === 'number' ? count.toFixed(1) : count}</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Card className="border-0 shadow-sm">
        <CardHeader><CardTitle className="text-base">{t('analytics.avgHolland')}</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          {Object.entries(stats.avgHolland).map(([key, val]) =>
            renderBar(key.charAt(0).toUpperCase() + key.slice(1), val as number, 5, 'bg-teal-500')
          )}
        </CardContent>
      </Card>

      <Card className="border-0 shadow-sm">
        <CardHeader><CardTitle className="text-base">{t('analytics.mindsetDist')}</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          {Object.entries(stats.mindsetTypes).map(([key, val]) =>
            renderBar(key, val as number, maxVal(stats.mindsetTypes), 'bg-purple-500')
          )}
          {Object.keys(stats.mindsetTypes).length === 0 && <p className="text-sm text-slate-400">{t('analytics.noData')}</p>}
        </CardContent>
      </Card>

      <Card className="border-0 shadow-sm">
        <CardHeader><CardTitle className="text-base">{t('analytics.primaryMotivation')}</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          {Object.entries(stats.motivationPrimary).map(([key, val]) =>
            renderBar(key, val as number, maxVal(stats.motivationPrimary), 'bg-blue-500')
          )}
          {Object.keys(stats.motivationPrimary).length === 0 && <p className="text-sm text-slate-400">{t('analytics.noData')}</p>}
        </CardContent>
      </Card>

      <Card className="border-0 shadow-sm">
        <CardHeader><CardTitle className="text-base">{t('analytics.biggestFears')}</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          {Object.entries(stats.topFears).map(([key, val]) =>
            renderBar(key, val as number, maxVal(stats.topFears), 'bg-red-400')
          )}
          {Object.keys(stats.topFears).length === 0 && <p className="text-sm text-slate-400">{t('analytics.noData')}</p>}
        </CardContent>
      </Card>

      <Card className="border-0 shadow-sm">
        <CardHeader><CardTitle className="text-base">{t('analytics.genderDist')}</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          {Object.entries(stats.bySex).map(([key, val]) =>
            renderBar(key, val as number, maxVal(stats.bySex), 'bg-emerald-500')
          )}
        </CardContent>
      </Card>

      <Card className="border-0 shadow-sm">
        <CardHeader><CardTitle className="text-base">{t('analytics.ageDist')}</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          {Object.entries(stats.byAge).sort(([a], [b]) => parseInt(a) - parseInt(b)).map(([key, val]) =>
            renderBar(`${key} yrs`, val as number, maxVal(stats.byAge), 'bg-orange-500')
          )}
        </CardContent>
      </Card>

      <Card className="border-0 shadow-sm md:col-span-2">
        <CardHeader><CardTitle className="text-base">{t('analytics.dailySubs')}</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          {Object.entries(stats.dailySubs).sort(([a], [b]) => new Date(a).getTime() - new Date(b).getTime()).map(([key, val]) =>
            renderBar(key, val as number, maxVal(stats.dailySubs), 'bg-indigo-500')
          )}
        </CardContent>
      </Card>
    </div>
  );
}

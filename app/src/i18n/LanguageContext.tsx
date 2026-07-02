import { createContext, useContext, useState, useCallback, useEffect } from 'react';

type Language = 'en' | 'de';

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const STORAGE_KEY = 'career_guide_language';

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLang] = useState<Language>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return (stored as Language) || 'en';
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, language);
  }, [language]);

  const toggleLanguage = useCallback(() => {
    setLang(prev => prev === 'en' ? 'de' : 'en');
  }, []);

  const setLanguage = useCallback((lang: Language) => {
    setLang(lang);
  }, []);

  const t = useCallback((key: string): string => {
    const translations = TRANSLATIONS[language];
    return translations[key] || key;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
}

// Translations dictionary
const TRANSLATIONS: Record<Language, Record<string, string>> = {
  en: {
    // Header
    'app.title': 'Career Guide Assessment',
    'app.subtitle': 'Discover your path forward',
    'mentor.access': 'Mentor Access',
    'footer.text': 'Your responses are kept confidential and used solely for personalized career guidance.',

    // Intro
    'intro.badge': 'Ikigai Framework + Behavioral Psychology',
    'intro.title': 'Let Us Find Your Path',
    'intro.description': 'This assessment uses the Holland Code (RIASEC), 16Personalities framework, behavioral psychology concepts, and the Ikigai method to understand who you are and where you could thrive. There are no wrong answers — just be honest.',

    // Progress
    'progress.label': 'Progress',
    'progress.section': 'Section',
    'progress.of': 'of',

    // Buttons
    'btn.previous': 'Previous',
    'btn.next': 'Next',
    'btn.submit': 'Submit',
    'btn.back': 'Back',
    'btn.accessDashboard': 'Access Dashboard',
    'btn.submitAnother': 'Submit Another Response',
    'btn.logout': 'Logout',
    'btn.exportJSON': 'JSON',
    'btn.exportCSV': 'CSV',
    'btn.delete': 'Delete',

    // Thank you page
    'thankyou.title': 'Thank You!',
    'thankyou.line1': 'Your responses have been recorded successfully.',
    'thankyou.line2': 'We will review your answers and schedule a time to connect over a call or coffee.',

    // Mentor login
    'mentor.title': 'Mentor Access',
    'mentor.description': 'Enter your password to view submitted assessments',
    'mentor.placeholder': 'Enter password',
    'mentor.error': 'Incorrect password. Please try again.',

    // Dashboard
    'dashboard.title': 'Mentor Dashboard',
    'dashboard.subtitle': 'View and manage assessments',
    'dashboard.totalResponses': 'Total Responses',
    'dashboard.activeDays': 'Active Days',
    'dashboard.educationTypes': 'Education Types',
    'dashboard.cities': 'Cities',
    'dashboard.allResponses': 'All Responses',
    'dashboard.analytics': 'Analytics',
    'dashboard.searchPlaceholder': 'Search by name, email, city...',
    'dashboard.noResults': 'No matches found',
    'dashboard.noAssessments': 'No assessments yet',
    'dashboard.selectResponse': 'Select a response to view details',
    'dashboard.deleteConfirm': 'Are you sure you want to delete this assessment?',

    // Sections
    'section.personal.title': 'Personal Profile',
    'section.personal.desc': 'Your basic information',
    'section.holland.title': 'Holland Code (RIASEC)',
    'section.holland.desc': 'Discover your career personality type',
    'section.personality.title': '16Personalities Style',
    'section.personality.desc': 'How you interact with the world',
    'section.antilist.title': 'The Anti-List',
    'section.antilist.desc': 'What you absolutely do NOT want',
    'section.careergoal.title': 'Summer Job vs Career',
    'section.careergoal.desc': 'Short-term goals and long-term vision',
    'section.skills.title': 'Skills & Experience',
    'section.skills.desc': 'What you already bring to the table',
    'section.behavioral.title': 'Behavioral Psychology',
    'section.behavioral.desc': 'Understanding how you think and work',
    'section.reflection.title': 'Ikigai & Reflection',
    'section.reflection.desc': 'Finding your purpose and next steps',

    // Holland intro
    'holland.intro': 'The Holland Code (RIASEC) identifies six career personality types. Rate how much each description resonates with you from 1 (not at all) to 5 (very much).',

    // Personality intro
    'personality.intro': '16Personalities Style — Similar to MBTI, these questions reveal how you interact with the world, process information, make decisions, and organize your life.',

    // Anti-list intro
    'antilist.intro': 'The Anti-List — Sometimes it is easier to know what you absolutely do NOT want. This narrows the field quickly. Rate each item honestly.',

    // Career goal intro
    'careergoal.intro': 'Summer Job vs Career Path — A summer job is a stepping stone, not a life sentence. Let us understand what you want in the short term and how you think about the long term.',

    // Skills intro
    'skills.intro': 'Skills & Experience — High school grads often panic because they have no work experience. Let us translate your school and life into real work skills.',

    // Behavioral intro
    'behavioral.intro': 'Behavioral Psychology — Understanding how you think and work is critical. These concepts (Flow, Growth Mindset, Autonomy/Mastery/Purpose) help us understand the DRIVER, not just the map.',

    // Reflection intro
    'reflection.intro': 'IKIGAI & Reflection — The Japanese concept of "reason for being." Finding the intersection of what you love, what you are good at, what the world needs, and what you can be paid for.',

    // Scale labels
    'scale.1': '1 - Not at all',
    'scale.2': '2 - Slightly',
    'scale.3': '3 - Moderately',
    'scale.4': '4 - Quite a bit',
    'scale.5': '5 - Very much',

    // Anti-list options
    'anti.dealbreaker': 'Absolute dealbreaker',
    'anti.dislike': 'Would strongly dislike',
    'anti.neutral': 'Neutral / Does not matter',
    'anti.prefer': 'Actually prefer this',
    'anti.enjoy': 'I enjoy this',

    // Analytics labels
    'analytics.avgHolland': 'Avg Holland Code Scores',
    'analytics.mindsetDist': 'Mindset Distribution',
    'analytics.primaryMotivation': 'Primary Motivation (Daniel Pink)',
    'analytics.biggestFears': 'Biggest Career Fears',
    'analytics.genderDist': 'Gender Distribution',
    'analytics.ageDist': 'Age Distribution',
    'analytics.dailySubs': 'Daily Submissions',
    'analytics.noData': 'No data yet',

    // Detail sections
    'detail.personal': 'Personal Profile',
    'detail.holland': 'Holland Code (RIASEC)',
    'detail.personality': '16Personalities Style',
    'detail.careergoal': 'Summer Job vs Career Goals',
    'detail.skills': 'Skills & Experience',
    'detail.behavioral': 'Behavioral Psychology',
    'detail.reflection': 'Ikigai & Reflection',
    'detail.submittedOn': 'Submitted on',
  },
  de: {
    // Header
    'app.title': 'Karriere-Leitfaden Assessment',
    'app.subtitle': 'Finde deinen Weg',
    'mentor.access': 'Mentor-Zugang',
    'footer.text': 'Deine Antworten werden vertraulich behandelt und ausschließlich für persönliche Karriereberatung verwendet.',

    // Intro
    'intro.badge': 'Ikigai-Rahmen + Verhaltenspsychologie',
    'intro.title': 'Lass uns deinen Weg finden',
    'intro.description': 'Dieses Assessment nutzt den Holland-Code (RIASEC), den 16Personalities-Rahmen, Konzepte der Verhaltenspsychologie und die Ikigai-Methode, um zu verstehen, wer du bist und wo du gedeihen könnt. Es gibt keine falschen Antworten — sei einfach ehrlich.',

    // Progress
    'progress.label': 'Fortschritt',
    'progress.section': 'Abschnitt',
    'progress.of': 'von',

    // Buttons
    'btn.previous': 'Zurück',
    'btn.next': 'Weiter',
    'btn.submit': 'Absenden',
    'btn.back': 'Zurück',
    'btn.accessDashboard': 'Dashboard öffnen',
    'btn.submitAnother': 'Weitere Antwort einreichen',
    'btn.logout': 'Abmelden',
    'btn.exportJSON': 'JSON',
    'btn.exportCSV': 'CSV',
    'btn.delete': 'Löschen',

    // Thank you page
    'thankyou.title': 'Vielen Dank!',
    'thankyou.line1': 'Deine Antworten wurden erfolgreich gespeichert.',
    'thankyou.line2': 'Wir werden deine Antworten überprüfen und uns für ein Gespräch oder einen Kaffee bei dir melden.',

    // Mentor login
    'mentor.title': 'Mentor-Zugang',
    'mentor.description': 'Gib dein Passwort ein, um eingereichte Assessments anzusehen',
    'mentor.placeholder': 'Passwort eingeben',
    'mentor.error': 'Falsches Passwort. Bitte versuche es erneut.',

    // Dashboard
    'dashboard.title': 'Mentor-Dashboard',
    'dashboard.subtitle': 'Assessments ansehen und verwalten',
    'dashboard.totalResponses': 'Gesamte Antworten',
    'dashboard.activeDays': 'Aktive Tage',
    'dashboard.educationTypes': 'Bildungstypen',
    'dashboard.cities': 'Städte',
    'dashboard.allResponses': 'Alle Antworten',
    'dashboard.analytics': 'Analysen',
    'dashboard.searchPlaceholder': 'Suche nach Name, E-Mail, Stadt...',
    'dashboard.noResults': 'Keine Treffer gefunden',
    'dashboard.noAssessments': 'Noch keine Assessments',
    'dashboard.selectResponse': 'Wähle eine Antwort für Details',
    'dashboard.deleteConfirm': 'Möchtest du dieses Assessment wirklich löschen?',

    // Sections
    'section.personal.title': 'Persönliches Profil',
    'section.personal.desc': 'Deine grundlegenden Informationen',
    'section.holland.title': 'Holland-Code (RIASEC)',
    'section.holland.desc': 'Entdecke deinen Karriere-Persönlichkeitstyp',
    'section.personality.title': '16Personalities-Stil',
    'section.personality.desc': 'Wie du mit der Welt interagierst',
    'section.antilist.title': 'Die Anti-Liste',
    'section.antilist.desc': 'Was du absolut NICHT willst',
    'section.careergoal.title': 'Sommerjob vs Karriere',
    'section.careergoal.desc': 'Kurzfristige Ziele und langfristige Vision',
    'section.skills.title': 'Fähigkeiten & Erfahrung',
    'section.skills.desc': 'Was du bereits mitbringst',
    'section.behavioral.title': 'Verhaltenspsychologie',
    'section.behavioral.desc': 'Verstehen, wie du denkst und arbeitest',
    'section.reflection.title': 'Ikigai & Reflexion',
    'section.reflection.desc': 'Deinen Sinn und nächste Schritte finden',

    // Holland intro
    'holland.intro': 'Der Holland-Code (RIASEC) identifiziert sechs Karriere-Persönlichkeitstypen. Bewerte, wie sehr jede Beschreibung auf dich zutrifft, von 1 (überhaupt nicht) bis 5 (sehr stark).',

    // Personality intro
    'personality.intro': '16Personalities-Stil — Ähnlich wie MBTI zeigen diese Fragen, wie du mit der Welt interagierst, Informationen verarbeitest, Entscheidungen triffst und dein Leben organisierst.',

    // Anti-list intro
    'antilist.intro': 'Die Anti-Liste — Manchmal ist es einfacher zu wissen, was du absolut NICHT willst. Das schränkt die Möglichkeiten schnell ein. Bewerte jeden Punkt ehrlich.',

    // Career goal intro
    'careergoal.intro': 'Sommerjob vs Karriereweg — Ein Sommerjob ist ein Sprungbrett, kein lebenslanger Vertrag. Lass uns verstehen, was du kurzfristig willst und wie du über die Zukunft denkst.',

    // Skills intro
    'skills.intro': 'Fähigkeiten & Erfahrung — Abiturienten haben oft Panik, weil sie keine Berufserfahrung haben. Lass uns deine Schule und dein Leben in echte Arbeitsfähigkeiten übersetzen.',

    // Behavioral intro
    'behavioral.intro': 'Verhaltenspsychologie — Zu verstehen, wie du denkst und arbeitest, ist entscheidend. Diese Konzepte (Flow, Growth Mindset, Autonomie/Meisterschaft/Sinn) helfen uns, den FAHRER zu verstehen, nicht nur die Karte.',

    // Reflection intro
    'reflection.intro': 'IKIGAI & Reflexion — Das japanische Konzept des "Sinns des Seins." Den Schnittpunkt finden zwischen dem, was du liebst, worin du gut bist, was die Welt braucht und wofür man dich bezahlt.',

    // Scale labels
    'scale.1': '1 - Überhaupt nicht',
    'scale.2': '2 - Etwas',
    'scale.3': '3 - Mäßig',
    'scale.4': '4 - Ziemlich stark',
    'scale.5': '5 - Sehr stark',

    // Anti-list options
    'anti.dealbreaker': 'Absolutes No-Go',
    'anti.dislike': 'Würde ich stark ablehnen',
    'anti.neutral': 'Neutral / Egal',
    'anti.prefer': 'Möchte ich eigentlich',
    'anti.enjoy': 'Das gefällt mir',

    // Analytics labels
    'analytics.avgHolland': 'Durchschn. Holland-Code-Werte',
    'analytics.mindsetDist': 'Mindset-Verteilung',
    'analytics.primaryMotivation': 'Primäre Motivation (Daniel Pink)',
    'analytics.biggestFears': 'Größte Karriereängste',
    'analytics.genderDist': 'Geschlechterverteilung',
    'analytics.ageDist': 'Altersverteilung',
    'analytics.dailySubs': 'Tägliche Einsendungen',
    'analytics.noData': 'Noch keine Daten',

    // Detail sections
    'detail.personal': 'Persönliches Profil',
    'detail.holland': 'Holland-Code (RIASEC)',
    'detail.personality': '16Personalities-Stil',
    'detail.careergoal': 'Sommerjob vs Karriereziele',
    'detail.skills': 'Fähigkeiten & Erfahrung',
    'detail.behavioral': 'Verhaltenspsychologie',
    'detail.reflection': 'Ikigai & Reflexion',
    'detail.submittedOn': 'Eingereicht am',
  }
};

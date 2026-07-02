import type { MCQOption } from '@/types/assessment';

export type QuestionSet = {
  personalFields: Array<{ key: string; label: string; placeholder: string; type: string; required: boolean }>;
  hollandQuestions: Array<{ key: string; question: string; type: 'scale'; options: MCQOption[] }>;
  personalityQuestions: Array<{ key: string; question: string; type: 'single'; options: MCQOption[] }>;
  antiListQuestions: Array<{ key: string; question: string; type: 'single'; options: MCQOption[] }>;
  careerGoalQuestions: Array<{ key: string; question: string; type: 'single' | 'multi'; options: MCQOption[] }>;
  skillsQuestions: Array<{ key: string; question: string; type: 'single' | 'multi'; options: MCQOption[] }>;
  behavioralQuestions: Array<{ key: string; question: string; type: 'single' | 'multi'; options: MCQOption[] }>;
  reflectionQuestions: Array<{ key: string; question: string; type: 'single' | 'multi'; options: MCQOption[] }>;
};

const scaleOptionsEN: MCQOption[] = [
  { value: '1', label: '1 - Not at all' },
  { value: '2', label: '2 - Slightly' },
  { value: '3', label: '3 - Moderately' },
  { value: '4', label: '4 - Quite a bit' },
  { value: '5', label: '5 - Very much' },
];

const scaleOptionsDE: MCQOption[] = [
  { value: '1', label: '1 - Überhaupt nicht' },
  { value: '2', label: '2 - Etwas' },
  { value: '3', label: '3 - Mäßig' },
  { value: '4', label: '4 - Ziemlich stark' },
  { value: '5', label: '5 - Sehr stark' },
];

function sOptsEN(opts: Array<{ value: string; label: string; description?: string }>): MCQOption[] { return opts; }
function mOptsEN(opts: Array<{ value: string; label: string; description?: string }>): MCQOption[] { return opts; }

function sOptsDE(opts: Array<{ value: string; label: string; description?: string }>): MCQOption[] { return opts; }
function mOptsDE(opts: Array<{ value: string; label: string; description?: string }>): MCQOption[] { return opts; }

export function getQuestions(lang: 'en' | 'de'): QuestionSet {
  return lang === 'de' ? questionsDE : questionsEN;
}

// ─── ENGLISH QUESTIONS ────────────────────────────────────────────

const questionsEN: QuestionSet = {
  personalFields: [
    { key: 'fullName', label: 'Full Name', placeholder: 'Enter your full name', type: 'text', required: true },
    { key: 'age', label: 'Age', placeholder: 'How old are you?', type: 'number', required: true },
    { key: 'sex', label: 'Sex', placeholder: 'Male / Female / Prefer not to say', type: 'text', required: true },
    { key: 'email', label: 'Email Address', placeholder: 'your.email@example.com', type: 'email', required: true },
    { key: 'phone', label: 'Phone Number', placeholder: 'Your contact number', type: 'tel', required: false },
    { key: 'educationStatus', label: 'Education Status', placeholder: 'e.g., High school graduate, Gap year...', type: 'text', required: true },
    { key: 'schoolName', label: 'School Name', placeholder: 'Name of your school', type: 'text', required: false },
    { key: 'city', label: 'City / Location', placeholder: 'Where are you based?', type: 'text', required: true }
  ],

  hollandQuestions: [
    { key: 'realistic', question: 'How much do you enjoy working with tools, machines, or being physically active?', type: 'scale', options: scaleOptionsEN },
    { key: 'investigative', question: 'How much do you enjoy researching, analyzing data, or solving complex problems?', type: 'scale', options: scaleOptionsEN },
    { key: 'artistic', question: 'How much do you enjoy creative, artistic, or unconventional activities?', type: 'scale', options: scaleOptionsEN },
    { key: 'social', question: 'How much do you enjoy helping, teaching, or working closely with people?', type: 'scale', options: scaleOptionsEN },
    { key: 'enterprising', question: 'How much do you enjoy leading, persuading, or managing projects and people?', type: 'scale', options: scaleOptionsEN },
    { key: 'conventional', question: 'How much do you enjoy organizing, working with data, or following clear procedures?', type: 'scale', options: scaleOptionsEN },
  ],

  personalityQuestions: [
    { key: 'extrovertIntrovert', question: 'At a social gathering with many new people, you usually feel:', type: 'single', options: sOptsEN([
      { value: 'extrovert', label: 'Energized and excited', description: 'I love meeting new people and starting conversations' },
      { value: 'ambivert', label: 'It depends on the mood', description: 'I can enjoy it but need quiet time afterward' },
      { value: 'introvert', label: 'Drained after a while', description: 'I prefer deep one-on-one conversations' },
      { value: 'selective', label: 'Selectively social', description: 'I enjoy it with the right people, otherwise I observe' }
    ])},
    { key: 'sensingIntuition', question: 'When learning something new, you prefer to:', type: 'single', options: sOptsEN([
      { value: 'sensing', label: 'See concrete examples and practice', description: 'I learn by doing and observing real results' },
      { value: 'balanced', label: 'A mix of theory and practice', description: 'I need both to fully understand' },
      { value: 'intuition', label: 'Understand the big picture and concepts first', description: 'I love theories, patterns, and possibilities' },
      { value: 'experiential', label: 'Learn through experimentation', description: 'I figure it out by trying different approaches' }
    ])},
    { key: 'thinkingFeeling', question: 'When making a tough decision, you primarily rely on:', type: 'single', options: sOptsEN([
      { value: 'thinking', label: 'Logic and objective analysis', description: 'I weigh pros and cons carefully' },
      { value: 'balanced', label: 'Both logic and feelings', description: 'I consider facts and how people will be affected' },
      { value: 'feeling', label: 'Personal values and impact on people', description: 'I prioritize harmony and relationships' },
      { value: 'intuitive', label: 'Gut instinct and intuition', description: 'I trust my inner sense of what feels right' }
    ])},
    { key: 'judgingPerceiving', question: 'How do you prefer to plan your day?', type: 'single', options: sOptsEN([
      { value: 'judging', label: 'Structured schedule with clear tasks', description: 'I make lists and plan ahead' },
      { value: 'organized-flex', label: 'Planned but with flexibility', description: 'I have a plan but adapt as needed' },
      { value: 'perceiving', label: 'Go with the flow and adapt', description: 'I like spontaneity and keeping options open' },
      { value: 'deadline-driven', label: 'Plan around deadlines only', description: 'I work best under time pressure' }
    ])},
  ],

  antiListQuestions: [
    { key: 'antiDeskWork', question: 'Sitting at a desk for 8+ hours every day', type: 'single', options: sOptsEN([
      { value: 'dealbreaker', label: 'Absolute dealbreaker' },
      { value: 'dislike', label: 'Would strongly dislike' },
      { value: 'neutral', label: 'Neutral / Does not matter' },
      { value: 'prefer', label: 'Actually prefer this' },
    ])},
    { key: 'antiOutdoorHeat', question: 'Working outdoors in extreme weather (heat, cold, rain)', type: 'single', options: sOptsEN([
      { value: 'dealbreaker', label: 'Absolute dealbreaker' },
      { value: 'dislike', label: 'Would strongly dislike' },
      { value: 'neutral', label: 'Neutral / Does not matter' },
      { value: 'prefer', label: 'I enjoy outdoor work' },
    ])},
    { key: 'antiCustomerService', question: 'Dealing with difficult or angry customers', type: 'single', options: sOptsEN([
      { value: 'dealbreaker', label: 'Absolute dealbreaker' },
      { value: 'dislike', label: 'Would strongly dislike' },
      { value: 'neutral', label: 'Neutral / Does not matter' },
      { value: 'prefer', label: 'I handle conflict well' },
    ])},
    { key: 'antiPhysicalLabor', question: 'Heavy physical labor (lifting, carrying, standing all day)', type: 'single', options: sOptsEN([
      { value: 'dealbreaker', label: 'Absolute dealbreaker' },
      { value: 'dislike', label: 'Would strongly dislike' },
      { value: 'neutral', label: 'Neutral / Does not matter' },
      { value: 'prefer', label: 'I am physically active' },
    ])},
    { key: 'antiRepetitive', question: 'Doing the same repetitive tasks every single day', type: 'single', options: sOptsEN([
      { value: 'dealbreaker', label: 'Absolute dealbreaker' },
      { value: 'dislike', label: 'Would strongly dislike' },
      { value: 'neutral', label: 'Neutral / Does not matter' },
      { value: 'prefer', label: 'I find comfort in routine' },
    ])},
    { key: 'antiStrictSchedule', question: 'A rigid 9-to-5 schedule with no flexibility', type: 'single', options: sOptsEN([
      { value: 'dealbreaker', label: 'Absolute dealbreaker' },
      { value: 'dislike', label: 'Would strongly dislike' },
      { value: 'neutral', label: 'Neutral / Does not matter' },
      { value: 'prefer', label: 'I like structure and routine' },
    ])},
    { key: 'antiSoloWork', question: 'Working completely alone with no team interaction', type: 'single', options: sOptsEN([
      { value: 'dealbreaker', label: 'Absolute dealbreaker' },
      { value: 'dislike', label: 'Would strongly dislike' },
      { value: 'neutral', label: 'Neutral / Does not matter' },
      { value: 'prefer', label: 'I prefer working alone' },
    ])},
    { key: 'antiMath', question: 'A job that requires heavy math and number crunching', type: 'single', options: sOptsEN([
      { value: 'dealbreaker', label: 'Absolute dealbreaker' },
      { value: 'dislike', label: 'Would strongly dislike' },
      { value: 'neutral', label: 'Neutral / Does not matter' },
      { value: 'prefer', label: 'I enjoy working with numbers' },
    ])},
    { key: 'antiFastPaced', question: 'A high-pressure, fast-paced environment (like a busy kitchen or stock trading floor)', type: 'single', options: sOptsEN([
      { value: 'dealbreaker', label: 'Absolute dealbreaker' },
      { value: 'dislike', label: 'Would strongly dislike' },
      { value: 'neutral', label: 'Neutral / Does not matter' },
      { value: 'prefer', label: 'I thrive under pressure' },
    ])},
    { key: 'antiPublicSpeaking', question: 'Regularly presenting or speaking in front of large groups', type: 'single', options: sOptsEN([
      { value: 'dealbreaker', label: 'Absolute dealbreaker' },
      { value: 'dislike', label: 'Would strongly dislike' },
      { value: 'neutral', label: 'Neutral / Does not matter' },
      { value: 'prefer', label: 'I enjoy public speaking' },
    ])},
  ],

  careerGoalQuestions: [
    { key: 'shortTermGoal', question: 'What is your PRIMARY goal right now?', type: 'single', options: sOptsEN([
      { value: 'earn-money', label: 'Earn money quickly', description: 'I need income ASAP' },
      { value: 'gain-experience', label: 'Gain work experience', description: 'I want to build my resume' },
      { value: 'explore-career', label: 'Explore a potential career path', description: 'I want to test an industry' },
      { value: 'build-skills', label: 'Build specific skills', description: 'I want to learn something new' },
      { value: 'fill-time', label: 'Productively fill my time', description: 'I want to stay busy and learn' },
      { value: 'uncertain', label: 'I am genuinely uncertain', description: 'I need guidance to figure this out' }
    ])},
    { key: 'summerJobPriority', question: 'From a summer job, what matters MOST to you? (Pick top 3)', type: 'multi', options: mOptsEN([
      { value: 'good-pay', label: 'Good pay / hourly wage' },
      { value: 'flexible-hours', label: 'Flexible working hours' },
      { value: 'close-to-home', label: 'Close to home / easy commute' },
      { value: 'fun-environment', label: 'Fun, social work environment' },
      { value: 'learning-opportunity', label: 'Learning and growth opportunities' },
      { value: 'future-relevance', label: 'Relevant to my future career' },
      { value: 'low-stress', label: 'Low stress and relaxed pace' },
      { value: 'physical-activity', label: 'Physical activity / stay fit' },
      { value: 'creative-outlet', label: 'Creative outlet and expression' },
      { value: 'networking', label: 'Meet people and build connections' }
    ])},
    { key: 'careerInterestLevel', question: 'How clear are you about your long-term career direction?', type: 'single', options: sOptsEN([
      { value: 'very-clear', label: 'Very clear - I know exactly what I want' },
      { value: 'somewhat-clear', label: 'Somewhat clear - I have a general direction' },
      { value: 'exploring', label: 'Exploring - I have a few ideas' },
      { value: 'unclear', label: 'Quite unclear - I need help figuring it out' },
      { value: 'overwhelmed', label: 'Overwhelmed - Too many options scare me' }
    ])},
    { key: 'exposureAreas', question: 'Which areas would you like to get exposure to? (Pick all that apply)', type: 'multi', options: mOptsEN([
      { value: 'technology', label: 'Technology / IT / Software' },
      { value: 'healthcare', label: 'Healthcare / Medicine' },
      { value: 'business', label: 'Business / Finance / Marketing' },
      { value: 'creative', label: 'Creative Arts / Design / Media' },
      { value: 'education', label: 'Education / Teaching / Coaching' },
      { value: 'trades', label: 'Skilled Trades / Construction / Mechanics' },
      { value: 'hospitality', label: 'Hospitality / Food Service / Tourism' },
      { value: 'science', label: 'Science / Research / Engineering' },
      { value: 'social-service', label: 'Social Service / Non-profit / Community' },
      { value: 'sports', label: 'Sports / Fitness / Recreation' },
      { value: 'entrepreneurship', label: 'Entrepreneurship / Startups' },
      { value: 'government', label: 'Government / Public Service' }
    ])},
    { key: 'networkingComfort', question: 'How comfortable are you reaching out to people for advice or opportunities?', type: 'single', options: sOptsEN([
      { value: 'very-comfortable', label: 'Very comfortable' },
      { value: 'somewhat-comfortable', label: 'Somewhat comfortable' },
      { value: 'uncomfortable', label: 'Uncomfortable' },
      { value: 'very-uncomfortable', label: 'Very uncomfortable' },
      { value: 'never-tried', label: 'I have never tried' }
    ])},
  ],

  skillsQuestions: [
    { key: 'lifeExperiences', question: 'Which of these life experiences apply to you? (Pick all that apply)', type: 'multi', options: mOptsEN([
      { value: 'sports-team', label: 'Played on a sports team' },
      { value: 'club-leadership', label: 'Led a school club or organization' },
      { value: 'group-projects', label: 'Worked on major group projects' },
      { value: 'babysitting', label: 'Babysat or cared for children' },
      { value: 'volunteering', label: 'Volunteered for a cause' },
      { value: 'part-time-job', label: 'Had a part-time job before' },
      { value: 'tutoring', label: 'Tutored other students' },
      { value: 'creative-projects', label: 'Completed creative projects' },
      { value: 'tech-projects', label: 'Built or fixed tech things' },
      { value: 'event-planning', label: 'Helped plan events' },
      { value: 'sales-fundraising', label: 'Done sales or fundraising' },
      { value: 'none-yet', label: 'None of these yet - and that is okay!' }
    ])},
    { key: 'bestSkills', question: 'What are your strongest skills? (Pick your top 3)', type: 'multi', options: mOptsEN([
      { value: 'communication', label: 'Communication - speaking and writing clearly' },
      { value: 'problem-solving', label: 'Problem-solving - figuring things out' },
      { value: 'creativity', label: 'Creativity - coming up with new ideas' },
      { value: 'organization', label: 'Organization - keeping things in order' },
      { value: 'tech-savvy', label: 'Tech-savvy - comfortable with computers and tools' },
      { value: 'empathy', label: 'Empathy - understanding and helping others' },
      { value: 'leadership', label: 'Leadership - guiding and motivating others' },
      { value: 'attention-detail', label: 'Attention to detail - catching small errors' },
      { value: 'adaptability', label: 'Adaptability - handling change well' },
      { value: 'physical-stamina', label: 'Physical stamina - energy for active work' },
      { value: 'numbers-data', label: 'Working with numbers and data' },
      { value: 'hands-on', label: 'Hands-on skills - building, fixing, crafting' }
    ])},
    { key: 'leadershipExperience', question: 'Have you ever been in a leadership position?', type: 'single', options: sOptsEN([
      { value: 'formal-leader', label: 'Yes, a formal role (captain, president, manager)' },
      { value: 'informal-leader', label: 'Yes, informally (people look to me for direction)' },
      { value: 'sometimes', label: 'Sometimes, depending on the situation' },
      { value: 'support-role', label: 'I prefer supporting roles' },
      { value: 'not-yet', label: 'Not yet, but I want to develop this' }
    ])},
    { key: 'problemSolvingStyle', question: 'When faced with a problem, your first instinct is to:', type: 'single', options: sOptsEN([
      { value: 'analyze', label: 'Break it down and analyze systematically' },
      { value: 'creative', label: 'Brainstorm many creative solutions' },
      { value: 'ask-help', label: 'Ask others for advice and collaborate' },
      { value: 'intuition', label: 'Trust my gut and try the first thing that feels right' },
      { value: 'research', label: 'Research how others have solved it before' }
    ])},
    { key: 'communicationComfort', question: 'How comfortable are you with different communication styles?', type: 'single', options: sOptsEN([
      { value: 'all-comfortable', label: 'Comfortable with all - text, calls, in-person, email' },
      { value: 'text-prefer', label: 'Prefer text-based (chat, email)' },
      { value: 'in-person-prefer', label: 'Prefer face-to-face conversations' },
      { value: 'written-prefer', label: 'Prefer written communication' },
      { value: 'working-on-it', label: 'Still developing my communication skills' }
    ])},
    { key: 'techComfort', question: 'How would you rate your overall comfort with technology?', type: 'single', options: sOptsEN([
      { value: 'expert', label: 'Expert - I am the go-to tech person for friends/family' },
      { value: 'comfortable', label: 'Comfortable - I learn new tools quickly' },
      { value: 'basic', label: 'Basic - I know the essentials' },
      { value: 'learning', label: 'Learning - I want to get better' },
      { value: 'avoid', label: 'I prefer minimal technology use' }
    ])},
  ],

  behavioralQuestions: [
    { key: 'flowActivities', question: 'Which activities make you LOSE TRACK OF TIME? (Pick all that apply)', type: 'multi', options: mOptsEN([
      { value: 'creating-art', label: 'Creating art, music, writing, or designing' },
      { value: 'solving-puzzles', label: 'Solving puzzles, coding, or brain teasers' },
      { value: 'helping-others', label: 'Helping or teaching other people' },
      { value: 'physical-activity', label: 'Physical sports, exercise, or hands-on work' },
      { value: 'organizing', label: 'Organizing, planning, or categorizing things' },
      { value: 'socializing', label: 'Socializing, networking, or meeting new people' },
      { value: 'learning-new', label: 'Learning new concepts or skills' },
      { value: 'building-making', label: 'Building, crafting, or making things with hands' },
      { value: 'reading-researching', label: 'Reading, researching, or analyzing information' },
      { value: 'leading-projects', label: 'Leading projects or managing events' },
      { value: 'nature-outdoors', label: 'Being outdoors, gardening, or nature activities' },
      { value: 'gaming-tech', label: 'Gaming, exploring new tech, or digital creation' }
    ])},
    { key: 'mindsetType', question: 'When you fail at something new, your typical thought is:', type: 'single', options: sOptsEN([
      { value: 'growth-learn', label: '"I need to try a different approach"', description: 'Growth Mindset - Failure is a learning opportunity' },
      { value: 'growth-effort', label: '"I need to put in more effort and practice"', description: 'Growth Mindset - Skills develop through effort' },
      { value: 'fixed-ability', label: '"I guess I am just not good at this"', description: 'Fixed Mindset - Abilities are innate' },
      { value: 'fixed-avoid', label: '"I should avoid things I am bad at"', description: 'Fixed Mindset - Fear of failure dominates' },
      { value: 'depends', label: '"It depends on whether I care about it or not"', description: 'Contextual mindset - Interest-driven' }
    ])},
    { key: 'motivationPrimary', question: 'What PRIMARILY drives you to do your best work? (Autonomy, Mastery, Purpose)', type: 'single', options: sOptsEN([
      { value: 'autonomy', label: 'AUTONOMY - Freedom to choose how, when, and where I work' },
      { value: 'mastery', label: 'MASTERY - Getting better at something that matters to me' },
      { value: 'purpose', label: 'PURPOSE - Knowing my work makes a positive impact' },
      { value: 'money-status', label: 'Money and status are my main drivers' },
      { value: 'recognition', label: 'Recognition and praise from others' }
    ])},
    { key: 'motivationSecondary', question: 'What is your SECONDARY motivation driver?', type: 'single', options: sOptsEN([
      { value: 'autonomy', label: 'Autonomy - Freedom and control' },
      { value: 'mastery', label: 'Mastery - Getting better at skills' },
      { value: 'purpose', label: 'Purpose - Making a positive impact' },
      { value: 'security', label: 'Security - Stability and predictability' },
      { value: 'variety', label: 'Variety - New challenges and change' }
    ])},
    { key: 'stressCoping', question: 'When you feel overwhelmed or stressed, you tend to:', type: 'single', options: sOptsEN([
      { value: 'take-action', label: 'Take immediate action to fix the problem' },
      { value: 'talk-it-out', label: 'Talk to someone about how I feel' },
      { value: 'step-back', label: 'Step back, reflect, and plan calmly' },
      { value: 'avoid-procrastinate', label: 'Avoid or procrastinate until forced' },
      { value: 'physical-outlet', label: 'Use physical activity to release stress' }
    ])},
    { key: 'feedbackResponse', question: 'When someone gives you critical feedback, you usually:', type: 'single', options: sOptsEN([
      { value: 'grateful-improve', label: 'Feel grateful and use it to improve' },
      { value: 'defensive-then-reflect', label: 'Feel defensive first, then reflect later' },
      { value: 'ask-clarifying', label: 'Ask clarifying questions to understand better' },
      { value: 'feel-discouraged', label: 'Feel discouraged or take it personally' },
      { value: 'depends-who', label: 'It depends on who is giving the feedback' }
    ])},
    { key: 'autonomyNeed', question: 'How important is it for you to have CONTROL over your daily work?', type: 'single', options: sOptsEN([
      { value: 'essential', label: 'Essential - I cannot stand being micromanaged' },
      { value: 'important', label: 'Important - I like having choices within a framework' },
      { value: 'moderate', label: 'Moderate - Some structure is welcome' },
      { value: 'low-need', label: 'Low need - I prefer being told what to do' },
      { value: 'depends-task', label: 'It depends on the task' }
    ])},
    { key: 'masteryDrive', question: 'How important is it for you to become an EXPERT at something?', type: 'single', options: sOptsEN([
      { value: 'very-important', label: 'Very important - I want to master my craft' },
      { value: 'somewhat', label: 'Somewhat - I want to be competent, not necessarily the best' },
      { value: 'breadth-over-depth', label: 'I prefer being good at many things rather than expert at one' },
      { value: 'learning-enough', label: 'I just enjoy learning, mastery is a side effect' },
      { value: 'not-priority', label: 'Not a priority - I care more about other things' }
    ])},
    { key: 'purposeImportance', question: 'How important is it that your work contributes to something MEANINGFUL?', type: 'single', options: sOptsEN([
      { value: 'essential', label: 'Essential - I need to feel my work matters' },
      { value: 'important', label: 'Important - I want some sense of contribution' },
      { value: 'nice-to-have', label: 'Nice to have but not required' },
      { value: 'low-priority', label: 'Low priority - I separate work from purpose' },
      { value: 'uncertain', label: 'I am not sure what meaningful work looks like yet' }
    ])},
    { key: 'biggestFear', question: 'What is your BIGGEST fear about starting work or choosing a career path?', type: 'single', options: sOptsEN([
      { value: 'failure-wrong-choice', label: 'Making the wrong choice and wasting time' },
      { value: 'not-good-enough', label: 'Not being skilled or smart enough' },
      { value: 'boring-job', label: 'Ending up in a job I hate or find boring' },
      { value: 'financial-insecurity', label: 'Not making enough money to support myself' },
      { value: 'social-judgment', label: 'Being judged by family, friends, or society' },
      { value: 'missing-out', label: 'Missing out on better opportunities' },
      { value: 'no-clear-fear', label: 'I do not have a clear fear - I feel optimistic' }
    ])},
  ],

  reflectionQuestions: [
    { key: 'ikigaiLove', question: 'IKIGAI - What do you LOVE doing? (Even if nobody paid you)', type: 'single', options: sOptsEN([
      { value: 'creating', label: 'Creating things - art, writing, designing, building' },
      { value: 'helping-people', label: 'Helping people - teaching, caring, supporting' },
      { value: 'solving-problems', label: 'Solving problems - puzzles, analysis, troubleshooting' },
      { value: 'exploring', label: 'Exploring and discovering - travel, research, learning' },
      { value: 'organizing', label: 'Organizing and planning - systems, logistics, management' },
      { value: 'competing', label: 'Competing and achieving - winning, goals, performance' },
      { value: 'connecting', label: 'Connecting with people - socializing, networking, entertaining' },
      { value: 'uncertain', label: 'I am not sure yet - I am still discovering this' }
    ])},
    { key: 'ikigaiGoodAt', question: 'IKIGAI - What are you GOOD AT? (Your natural strengths)', type: 'single', options: sOptsEN([
      { value: 'hands-on', label: 'Working with my hands - fixing, building, crafting' },
      { value: 'people-skills', label: 'Understanding and working with people' },
      { value: 'analytical-thinking', label: 'Analytical thinking and logical reasoning' },
      { value: 'creative-expression', label: 'Creative expression and original thinking' },
      { value: 'organization-planning', label: 'Organization, planning, and attention to detail' },
      { value: 'communication', label: 'Communication - speaking, writing, presenting' },
      { value: 'adaptability', label: 'Learning quickly and adapting to new situations' },
      { value: 'uncertain', label: 'I am not sure yet - but I want to find out' }
    ])},
    { key: 'ikigaiWorldNeeds', question: 'IKIGAI - What does the WORLD need that you could contribute to?', type: 'single', options: sOptsEN([
      { value: 'better-education', label: 'Better education and knowledge sharing' },
      { value: 'health-wellness', label: 'Health, wellness, and caregiving' },
      { value: 'technology-innovation', label: 'Technology and innovation' },
      { value: 'creative-content', label: 'Creative content and entertainment' },
      { value: 'community-service', label: 'Community service and social support' },
      { value: 'environment-sustainability', label: 'Environmental protection and sustainability' },
      { value: 'business-growth', label: 'Business growth and economic development' },
      { value: 'not-sure', label: 'I am not sure yet' }
    ])},
    { key: 'ikigaiPaidFor', question: 'IKIGAI - What could you realistically be PAID for right now or with some training?', type: 'single', options: sOptsEN([
      { value: 'customer-service', label: 'Customer-facing roles - retail, hospitality, support' },
      { value: 'manual-labor', label: 'Manual labor or skilled trades' },
      { value: 'admin-support', label: 'Administrative and office support' },
      { value: 'creative-freelance', label: 'Creative freelance work - design, writing, media' },
      { value: 'tech-roles', label: 'Tech roles with some training - IT support, coding' },
      { value: 'caregiving', label: 'Caregiving, teaching, or coaching roles' },
      { value: 'sales-marketing', label: 'Sales, marketing, or business roles' },
      { value: 'not-sure', label: 'I have no idea yet' }
    ])},
    { key: 'twoYearVision', question: 'Instead of a 50-year plan, what is a good direction for your NEXT 2 YEARS?', type: 'single', options: sOptsEN([
      { value: 'work-explore', label: 'Work full-time and explore different industries' },
      { value: 'education', label: 'Pursue further education or training' },
      { value: 'hybrid', label: 'Part-time work + part-time study or skill building' },
      { value: 'entrepreneurship', label: 'Try a small business or freelance gig' },
      { value: 'volunteer-travel', label: 'Volunteer, travel, or take a structured gap year' },
      { value: 'undecided', label: 'Honestly undecided - I need guidance' }
    ])},
    { key: 'idealWeekDay', question: 'Describe your ideal weekday in a future job:', type: 'single', options: sOptsEN([
      { value: 'structured-office', label: 'Structured office day - meetings, tasks, team lunch, done by 5pm' },
      { value: 'creative-flexible', label: 'Creative and flexible - work when inspired, mix of solo and collaboration' },
      { value: 'active-varied', label: 'Active and varied - different locations, people, tasks every day' },
      { value: 'deep-focus', label: 'Deep focus work - long blocks of uninterrupted concentration' },
      { value: 'outdoor-physical', label: 'Outdoor and physical - moving, working with hands, fresh air' },
      { value: 'remote-digital', label: 'Remote and digital - work from anywhere, online collaboration' }
    ])},
    { key: 'successDefinition', question: 'How do you define SUCCESS for yourself?', type: 'single', options: sOptsEN([
      { value: 'financial-freedom', label: 'Financial freedom and security' },
      { value: 'work-life-balance', label: 'Work-life balance and happiness' },
      { value: 'making-impact', label: 'Making a positive impact on the world' },
      { value: 'mastery-recognition', label: 'Being recognized as an expert in my field' },
      { value: 'freedom-autonomy', label: 'Freedom to do what I want, when I want' },
      { value: 'continuous-growth', label: 'Continuous growth and learning' }
    ])},
    { key: 'supportNeeded', question: 'What kind of support do you need from a mentor? (Pick all that apply)', type: 'multi', options: mOptsEN([
      { value: 'career-clarity', label: 'Help gaining clarity on career direction' },
      { value: 'resume-help', label: 'Resume building and interview preparation' },
      { value: 'network-access', label: 'Introductions to people in industries of interest' },
      { value: 'skill-development', label: 'Guidance on which skills to develop' },
      { value: 'confidence-building', label: 'Confidence building and overcoming self-doubt' },
      { value: 'job-search', label: 'Help with job search strategies' },
      { value: 'education-planning', label: 'Education and training path planning' },
      { value: 'emotional-support', label: 'Emotional support during this transition' },
      { value: 'accountability', label: 'Accountability partner to keep me on track' },
      { value: 'just-someone', label: 'Just someone to talk to who understands' }
    ])},
    { key: 'readyToCommit', question: 'Are you ready to commit to this self-discovery and career exploration process?', type: 'single', options: sOptsEN([
      { value: 'fully-ready', label: 'Yes, I am fully ready and committed' },
      { value: 'mostly-ready', label: 'Mostly ready - I just need some guidance' },
      { value: 'cautious', label: 'Cautiously optimistic - I will take it step by step' },
      { value: 'nervous', label: 'I am nervous but willing to try' },
      { value: 'not-sure', label: 'I am not sure yet - that is why I am here' }
    ])},
  ],
};

// ─── GERMAN QUESTIONS ─────────────────────────────────────────────

const questionsDE: QuestionSet = {
  personalFields: [
    { key: 'fullName', label: 'Vollständiger Name', placeholder: 'Gib deinen vollständigen Namen ein', type: 'text', required: true },
    { key: 'age', label: 'Alter', placeholder: 'Wie alt bist du?', type: 'number', required: true },
    { key: 'sex', label: 'Geschlecht', placeholder: 'Männlich / Weiblich / Keine Angabe', type: 'text', required: true },
    { key: 'email', label: 'E-Mail-Adresse', placeholder: 'deine.email@beispiel.de', type: 'email', required: true },
    { key: 'phone', label: 'Telefonnummer', placeholder: 'Deine Kontaktnummer', type: 'tel', required: false },
    { key: 'educationStatus', label: 'Bildungsstand', placeholder: 'z.B. Abiturient, Gap Year...', type: 'text', required: true },
    { key: 'schoolName', label: 'Schulname', placeholder: 'Name deiner Schule', type: 'text', required: false },
    { key: 'city', label: 'Stadt / Wohnort', placeholder: 'Wo wohnst du?', type: 'text', required: true }
  ],

  hollandQuestions: [
    { key: 'realistic', question: 'Wie gerne arbeitest du mit Werkzeugen, Maschinen oder körperlich?', type: 'scale', options: scaleOptionsDE },
    { key: 'investigative', question: 'Wie gerne forschst du, analysierst Daten oder löst komplexe Probleme?', type: 'scale', options: scaleOptionsDE },
    { key: 'artistic', question: 'Wie gerne widmest du dich kreativen, künstlerischen oder unkonventionellen Aktivitäten?', type: 'scale', options: scaleOptionsDE },
    { key: 'social', question: 'Wie gerne hilfst du, lehrst oder arbeitest du eng mit Menschen zusammen?', type: 'scale', options: scaleOptionsDE },
    { key: 'enterprising', question: 'Wie gerne führst du, überzeugst oder managst du Projekte und Menschen?', type: 'scale', options: scaleOptionsDE },
    { key: 'conventional', question: 'Wie gerne organisierst du, arbeitest mit Daten oder folgst klaren Abläufen?', type: 'scale', options: scaleOptionsDE },
  ],

  personalityQuestions: [
    { key: 'extrovertIntrovert', question: 'Bei einer geselligen Veranstaltung mit vielen neuen Menschen fühlst du dich:', type: 'single', options: sOptsDE([
      { value: 'extrovert', label: 'Energiegeladen und aufgeregt', description: 'Ich liebe es, neue Leute kennenzulernen' },
      { value: 'ambivert', label: 'Kommt auf die Stimmung an', description: 'Ich kann es genießen, brauche aber danach Ruhe' },
      { value: 'introvert', label: 'Nach einer Weile erschöpft', description: 'Ich bevorzuge tiefe Gespräche unter vier Augen' },
      { value: 'selective', label: 'Selektiv gesellig', description: 'Mit den richtigen Leuten ja, sonst beobachte ich' }
    ])},
    { key: 'sensingIntuition', question: 'Wenn du etwas Neues lernst, bevorzugst du:', type: 'single', options: sOptsDE([
      { value: 'sensing', label: 'Konkrete Beispiele zu sehen und zu üben', description: 'Ich lerne durch Machen und Beobachten' },
      { value: 'balanced', label: 'Eine Mischung aus Theorie und Praxis', description: 'Ich brauche beides zum Verstehen' },
      { value: 'intuition', label: 'Zuerst das große Bild und Konzepte zu verstehen', description: 'Ich liebe Theorien, Muster und Möglichkeiten' },
      { value: 'experiential', label: 'Durch Experimentieren zu lernen', description: 'Ich finde es durch Ausprobieren heraus' }
    ])},
    { key: 'thinkingFeeling', question: 'Bei einer schwierigen Entscheidung verlässt du dich primär auf:', type: 'single', options: sOptsDE([
      { value: 'thinking', label: 'Logik und objektive Analyse', description: 'Ich wäge Für und Wider sorgfältig ab' },
      { value: 'balanced', label: 'Sowohl Logik als auch Gefühl', description: 'Ich berücksichtige Fakten und Menschen' },
      { value: 'feeling', label: 'Persönliche Werte und Auswirkungen auf Menschen', description: 'Ich priorisiere Harmonie und Beziehungen' },
      { value: 'intuitive', label: 'Bauchgefühl und Intuition', description: 'Ich vertraue meinem inneren Gespür' }
    ])},
    { key: 'judgingPerceiving', question: 'Wie planst du deinen Tag am liebsten?', type: 'single', options: sOptsDE([
      { value: 'judging', label: 'Strukturierter Zeitplan mit klaren Aufgaben', description: 'Ich mache Listen und plane voraus' },
      { value: 'organized-flex', label: 'Geplant, aber mit Flexibilität', description: 'Ich habe einen Plan, passe mich aber an' },
      { value: 'perceiving', label: 'Spontan und flexibel', description: 'Ich mag Spontaneität und offene Optionen' },
      { value: 'deadline-driven', label: 'Nur nach Deadlines planen', description: 'Ich arbeite am besten unter Zeitdruck' }
    ])},
  ],

  antiListQuestions: [
    { key: 'antiDeskWork', question: 'Den ganzen Tag 8+ Stunden am Schreibtisch sitzen', type: 'single', options: sOptsDE([
      { value: 'dealbreaker', label: 'Absolutes No-Go' },
      { value: 'dislike', label: 'Würde ich stark ablehnen' },
      { value: 'neutral', label: 'Neutral / Egal' },
      { value: 'prefer', label: 'Möchte ich eigentlich' },
    ])},
    { key: 'antiOutdoorHeat', question: 'Im Freien bei extremem Wetter arbeiten (Hitze, Kälte, Regen)', type: 'single', options: sOptsDE([
      { value: 'dealbreaker', label: 'Absolutes No-Go' },
      { value: 'dislike', label: 'Würde ich stark ablehnen' },
      { value: 'neutral', label: 'Neutral / Egal' },
      { value: 'prefer', label: 'Ich arbeite gerne draußen' },
    ])},
    { key: 'antiCustomerService', question: 'Mit schwierigen oder wütenden Kunden umgehen', type: 'single', options: sOptsDE([
      { value: 'dealbreaker', label: 'Absolutes No-Go' },
      { value: 'dislike', label: 'Würde ich stark ablehnen' },
      { value: 'neutral', label: 'Neutral / Egal' },
      { value: 'prefer', label: 'Ich kann gut mit Konflikten umgehen' },
    ])},
    { key: 'antiPhysicalLabor', question: 'Schwere körperliche Arbeit (Tragen, Heben, den ganzen Tag stehen)', type: 'single', options: sOptsDE([
      { value: 'dealbreaker', label: 'Absolutes No-Go' },
      { value: 'dislike', label: 'Würde ich stark ablehnen' },
      { value: 'neutral', label: 'Neutral / Egal' },
      { value: 'prefer', label: 'Ich bin körperlich aktiv' },
    ])},
    { key: 'antiRepetitive', question: 'Jeden Tag dieselben sich wiederholenden Aufgaben erledigen', type: 'single', options: sOptsDE([
      { value: 'dealbreaker', label: 'Absolutes No-Go' },
      { value: 'dislike', label: 'Würde ich stark ablehnen' },
      { value: 'neutral', label: 'Neutral / Egal' },
      { value: 'prefer', label: 'Routinen geben mir Sicherheit' },
    ])},
    { key: 'antiStrictSchedule', question: 'Ein starres 9-bis-17-Uhr-Schema ohne Flexibilität', type: 'single', options: sOptsDE([
      { value: 'dealbreaker', label: 'Absolutes No-Go' },
      { value: 'dislike', label: 'Würde ich stark ablehnen' },
      { value: 'neutral', label: 'Neutral / Egal' },
      { value: 'prefer', label: 'Ich mag Struktur und Routine' },
    ])},
    { key: 'antiSoloWork', question: 'Komplett alleine arbeiten ohne Team-Interaktion', type: 'single', options: sOptsDE([
      { value: 'dealbreaker', label: 'Absolutes No-Go' },
      { value: 'dislike', label: 'Würde ich stark ablehnen' },
      { value: 'neutral', label: 'Neutral / Egal' },
      { value: 'prefer', label: 'Ich arbeite lieber allein' },
    ])},
    { key: 'antiMath', question: 'Ein Job mit viel Mathematik und Zahlenkram', type: 'single', options: sOptsDE([
      { value: 'dealbreaker', label: 'Absolutes No-Go' },
      { value: 'dislike', label: 'Würde ich stark ablehnen' },
      { value: 'neutral', label: 'Neutral / Egal' },
      { value: 'prefer', label: 'Ich arbeite gerne mit Zahlen' },
    ])},
    { key: 'antiFastPaced', question: 'Ein hochdrückiges, schnelles Umfeld (wie eine vielbeschäftigte Küche)', type: 'single', options: sOptsDE([
      { value: 'dealbreaker', label: 'Absolutes No-Go' },
      { value: 'dislike', label: 'Würde ich stark ablehnen' },
      { value: 'neutral', label: 'Neutral / Egal' },
      { value: 'prefer', label: 'Ich gedeihe unter Druck' },
    ])},
    { key: 'antiPublicSpeaking', question: 'Regelmäßig vor großen Gruppen präsentieren oder sprechen', type: 'single', options: sOptsDE([
      { value: 'dealbreaker', label: 'Absolutes No-Go' },
      { value: 'dislike', label: 'Würde ich stark ablehnen' },
      { value: 'neutral', label: 'Neutral / Egal' },
      { value: 'prefer', label: 'Ich präsentiere gerne' },
    ])},
  ],

  careerGoalQuestions: [
    { key: 'shortTermGoal', question: 'Was ist dein HAUPTZIEL gerade jetzt?', type: 'single', options: sOptsDE([
      { value: 'earn-money', label: 'Schnell Geld verdienen', description: 'Ich brauche sofort Einkommen' },
      { value: 'gain-experience', label: 'Berufserfahrung sammeln', description: 'Ich möchte meinen Lebenslauf aufbauen' },
      { value: 'explore-career', label: 'Einen potenziellen Karriereweg erkunden', description: 'Ich möchte eine Branche testen' },
      { value: 'build-skills', label: 'Spezifische Fähigkeiten aufbauen', description: 'Ich möchte etwas Neues lernen' },
      { value: 'fill-time', label: 'Meine Zeit produktiv nutzen', description: 'Ich möchte beschäftigt bleiben und lernen' },
      { value: 'uncertain', label: 'Ich bin mir wirklich unsicher', description: 'Ich brauche Orientierung' }
    ])},
    { key: 'summerJobPriority', question: 'Was ist dir bei einem Sommerjob am WICHTIGSTEN? (Wähle Top 3)', type: 'multi', options: mOptsDE([
      { value: 'good-pay', label: 'Gute Bezahlung / Stundenlohn' },
      { value: 'flexible-hours', label: 'Flexible Arbeitszeiten' },
      { value: 'close-to-home', label: 'Nah zu Hause / einfacher Weg' },
      { value: 'fun-environment', label: 'Fun, soziales Arbeitsumfeld' },
      { value: 'learning-opportunity', label: 'Lern- und Entwicklungsmöglichkeiten' },
      { value: 'future-relevance', label: 'Relevant für meine zukünftige Karriere' },
      { value: 'low-stress', label: 'Wenig Stress und entspanntes Tempo' },
      { value: 'physical-activity', label: 'Körperliche Aktivität / fit bleiben' },
      { value: 'creative-outlet', label: 'Kreativer Ausdruck' },
      { value: 'networking', label: 'Leute treffen und Kontakte knüpfen' }
    ])},
    { key: 'careerInterestLevel', question: 'Wie klar ist dir deine langfristige Karriererichtung?', type: 'single', options: sOptsDE([
      { value: 'very-clear', label: 'Sehr klar - Ich weiß genau, was ich will' },
      { value: 'somewhat-clear', label: 'Etwas klar - Ich habe eine grobe Richtung' },
      { value: 'exploring', label: 'Am Erkunden - Ich habe einige Ideen' },
      { value: 'unclear', label: 'Ziemlich unklar - Ich brauche Hilfe' },
      { value: 'overwhelmed', label: 'Überwältigt - Zu viele Optionen erschrecken mich' }
    ])},
    { key: 'exposureAreas', question: 'In welchen Bereichen möchtest du Einblick bekommen? (Wähle alle zutreffenden)', type: 'multi', options: mOptsDE([
      { value: 'technology', label: 'Technologie / IT / Software' },
      { value: 'healthcare', label: 'Gesundheit / Medizin' },
      { value: 'business', label: 'Wirtschaft / Finanzen / Marketing' },
      { value: 'creative', label: 'Kreative Kunst / Design / Medien' },
      { value: 'education', label: 'Bildung / Lehre / Coaching' },
      { value: 'trades', label: 'Handwerk / Bau / Mechanik' },
      { value: 'hospitality', label: 'Gastgewerbe / Gastronomie / Tourismus' },
      { value: 'science', label: 'Wissenschaft / Forschung / Ingenieurwesen' },
      { value: 'social-service', label: 'Sozialdienst / Non-Profit / Gemeinschaft' },
      { value: 'sports', label: 'Sport / Fitness / Freizeit' },
      { value: 'entrepreneurship', label: 'Unternehmertum / Startups' },
      { value: 'government', label: 'Staat / Öffentlicher Dienst' }
    ])},
    { key: 'networkingComfort', question: 'Wie wohl fühlst du dich dabei, Menschen um Rat oder Möglichkeiten zu fragen?', type: 'single', options: sOptsDE([
      { value: 'very-comfortable', label: 'Sehr wohl' },
      { value: 'somewhat-comfortable', label: 'Etwas wohl' },
      { value: 'uncomfortable', label: 'Unwohl' },
      { value: 'very-uncomfortable', label: 'Sehr unwohl' },
      { value: 'never-tried', label: 'Ich habe es noch nie versucht' }
    ])},
  ],

  skillsQuestions: [
    { key: 'lifeExperiences', question: 'Welche dieser Lebenserfahrungen treffen auf dich zu? (Wähle alle zutreffenden)', type: 'multi', options: mOptsDE([
      { value: 'sports-team', label: 'In einem Sportteam gespielt' },
      { value: 'club-leadership', label: 'Eine Schul-Club oder Organisation geleitet' },
      { value: 'group-projects', label: 'An großen Gruppenprojekten gearbeitet' },
      { value: 'babysitting', label: 'Auf Kinder aufgepasst' },
      { value: 'volunteering', label: 'Für eine Sache freiwillig gearbeitet' },
      { value: 'part-time-job', label: 'Bereits einen Teilzeitjob gehabt' },
      { value: 'tutoring', label: 'Andere Schüler unterrichtet' },
      { value: 'creative-projects', label: 'Kreative Projekte abgeschlossen' },
      { value: 'tech-projects', label: 'Tech-Dinge gebaut oder repariert' },
      { value: 'event-planning', label: 'Bei Veranstaltungen geholfen' },
      { value: 'sales-fundraising', label: 'Verkauf oder Fundraising gemacht' },
      { value: 'none-yet', label: 'Noch nichts davon - und das ist okay!' }
    ])},
    { key: 'bestSkills', question: 'Was sind deine stärksten Fähigkeiten? (Wähle Top 3)', type: 'multi', options: mOptsDE([
      { value: 'communication', label: 'Kommunikation - klar sprechen und schreiben' },
      { value: 'problem-solving', label: 'Problemlösung - Dinge herausfinden' },
      { value: 'creativity', label: 'Kreativität - neue Ideen entwickeln' },
      { value: 'organization', label: 'Organisation - Dinge ordnen' },
      { value: 'tech-savvy', label: 'Technik-affin - mit Computern und Tools umgehen' },
      { value: 'empathy', label: 'Empathie - andere verstehen und helfen' },
      { value: 'leadership', label: 'Führung - andere leiten und motivieren' },
      { value: 'attention-detail', label: 'Aufmerksamkeit für Details - Fehler erkennen' },
      { value: 'adaptability', label: 'Anpassungsfähigkeit - gut mit Veränderungen umgehen' },
      { value: 'physical-stamina', label: 'Körperliche Ausdauer - Energie für aktive Arbeit' },
      { value: 'numbers-data', label: 'Mit Zahlen und Daten arbeiten' },
      { value: 'hands-on', label: 'Handwerkliche Fähigkeiten - bauen, reparieren, basteln' }
    ])},
    { key: 'leadershipExperience', question: 'Warst du schon einmal in einer Führungsposition?', type: 'single', options: sOptsDE([
      { value: 'formal-leader', label: 'Ja, eine formelle Rolle (Kapitän, Präsident, Manager)' },
      { value: 'informal-leader', label: 'Ja, informell (Leute schauen zu mir für Richtung)' },
      { value: 'sometimes', label: 'Manchmal, je nach Situation' },
      { value: 'support-role', label: 'Ich bevorzuge unterstützende Rollen' },
      { value: 'not-yet', label: 'Noch nicht, aber ich möchte das entwickeln' }
    ])},
    { key: 'problemSolvingStyle', question: 'Wenn du vor einem Problem stehst, ist dein erster Instinkt:', type: 'single', options: sOptsDE([
      { value: 'analyze', label: 'Es systematisch zu zerlegen und zu analysieren' },
      { value: 'creative', label: 'Viele kreative Lösungen zu brainstormen' },
      { value: 'ask-help', label: 'Andere um Rat zu fragen und zusammenzuarbeiten' },
      { value: 'intuition', label: 'Dem Bauchgefühl zu vertrauen und das Erste zu probieren' },
      { value: 'research', label: 'Zu recherchieren, wie andere es gelöst haben' }
    ])},
    { key: 'communicationComfort', question: 'Wie wohl fühlst du dich bei verschiedenen Kommunikationsstilen?', type: 'single', options: sOptsDE([
      { value: 'all-comfortable', label: 'Bei allen - Text, Anrufe, persönlich, E-Mail' },
      { value: 'text-prefer', label: 'Text-basiert bevorzugt (Chat, E-Mail)' },
      { value: 'in-person-prefer', label: 'Persönliche Gespräche bevorzugt' },
      { value: 'written-prefer', label: 'Schriftliche Kommunikation bevorzugt' },
      { value: 'working-on-it', label: 'Entwickle meine Kommunikationsfähigkeiten noch' }
    ])},
    { key: 'techComfort', question: 'Wie würdest du deinen allgemeinen Umgang mit Technologie einschätzen?', type: 'single', options: sOptsDE([
      { value: 'expert', label: 'Experte - Ich bin der Tech-Ansprechpartner für Freunde/Familie' },
      { value: 'comfortable', label: 'Wohl - Ich lerne neue Tools schnell' },
      { value: 'basic', label: 'Grundlegend - Ich kenne die Essentials' },
      { value: 'learning', label: 'Lernend - Ich möchte besser werden' },
      { value: 'avoid', label: 'Ich bevorzuge minimalen Technologie-Einsatz' }
    ])},
  ],

  behavioralQuestions: [
    { key: 'flowActivities', question: 'Bei welchen Aktivitäten verlierst du die ZEITGEFÜHL? (Wähle alle zutreffenden)', type: 'multi', options: mOptsDE([
      { value: 'creating-art', label: 'Kunst, Musik, Schreiben oder Design erstellen' },
      { value: 'solving-puzzles', label: 'Rätsel lösen, programmieren oder Denksport' },
      { value: 'helping-others', label: 'Anderen Menschen helfen oder beibringen' },
      { value: 'physical-activity', label: 'Sport, Bewegung oder handwerkliche Arbeit' },
      { value: 'organizing', label: 'Organisieren, planen oder kategorisieren' },
      { value: 'socializing', label: 'Sozialisieren, netzwerken oder neue Leute treffen' },
      { value: 'learning-new', label: 'Neue Konzepte oder Fähigkeiten lernen' },
      { value: 'building-making', label: 'Bauen, basteln oder mit den Händen arbeiten' },
      { value: 'reading-researching', label: 'Lesen, recherchieren oder Informationen analysieren' },
      { value: 'leading-projects', label: 'Projekte leiten oder Veranstaltungen managen' },
      { value: 'nature-outdoors', label: 'Draußen sein, gärtnern oder Naturaktivitäten' },
      { value: 'gaming-tech', label: 'Gaming, neue Tech erkunden oder digitale Kreation' }
    ])},
    { key: 'mindsetType', question: 'Wenn du bei etwas Neuem scheiterst, ist dein typischer Gedanke:', type: 'single', options: sOptsDE([
      { value: 'growth-learn', label: '"Ich muss einen anderen Ansatz probieren"', description: 'Growth Mindset - Scheitern ist eine Lernchance' },
      { value: 'growth-effort', label: '"Ich muss mehr Mühe und Übung investieren"', description: 'Growth Mindset - Fähigkeiten entwickeln sich durch Anstrengung' },
      { value: 'fixed-ability', label: '"Ich bin wohl einfach nicht gut darin"', description: 'Fixed Mindset - Begabung ist angeboren' },
      { value: 'fixed-avoid', label: '"Ich sollte Dinge meiden, bei denen ich schlecht bin"', description: 'Fixed Mindset - Angst vor Scheitern dominiert' },
      { value: 'depends', label: '"Kommt drauf an, ob es mir wichtig ist"', description: 'Kontextabhängig - Interesse-getrieben' }
    ])},
    { key: 'motivationPrimary', question: 'Was treibt dich HAUPTSÄCHLICH an, deine beste Arbeit zu leisten? (Autonomie, Meisterschaft, Sinn)', type: 'single', options: sOptsDE([
      { value: 'autonomy', label: 'AUTONOMIE - Freiheit, wie, wann und wo ich arbeite' },
      { value: 'mastery', label: 'MEISTERSCHAFT - Besser werden in etwas, das mir wichtig ist' },
      { value: 'purpose', label: 'SINN - Zu wissen, dass meine Arbeit einen positiven Einfluss hat' },
      { value: 'money-status', label: 'Geld und Status sind meine Haupttreiber' },
      { value: 'recognition', label: 'Anerkennung und Lob von anderen' }
    ])},
    { key: 'motivationSecondary', question: 'Was ist dein SEKUNDÄRER Motivationstreiber?', type: 'single', options: sOptsDE([
      { value: 'autonomy', label: 'Autonomie - Freiheit und Kontrolle' },
      { value: 'mastery', label: 'Meisterschaft - Besser werden in Fähigkeiten' },
      { value: 'purpose', label: 'Sinn - Positiven Einfluss haben' },
      { value: 'security', label: 'Sicherheit - Stabilität und Vorhersehbarkeit' },
      { value: 'variety', label: 'Abwechslung - Neue Herausforderungen und Wandel' }
    ])},
    { key: 'stressCoping', question: 'Wenn du dich überfordert oder gestresst fühlst, neigst du dazu:', type: 'single', options: sOptsDE([
      { value: 'take-action', label: 'Sofort zu handeln, um das Problem zu lösen' },
      { value: 'talk-it-out', label: 'Mit jemandem darüber zu reden' },
      { value: 'step-back', label: 'Zurückzutreten, zu reflektieren und ruhig zu planen' },
      { value: 'avoid-procrastinate', label: 'Auszuweichen oder aufzuschieben' },
      { value: 'physical-outlet', label: 'Körperliche Aktivität zur Stressbewältigung' }
    ])},
    { key: 'feedbackResponse', question: 'Wenn dir jemand konstruktives Feedback gibt, reagierst du normalerweise:', type: 'single', options: sOptsDE([
      { value: 'grateful-improve', label: 'Dankbar und nutze es zur Verbesserung' },
      { value: 'defensive-then-reflect', label: 'Zuerst defensiv, dann reflektiere ich später' },
      { value: 'ask-clarifying', label: 'Stelle Nachfragen, um es besser zu verstehen' },
      { value: 'feel-discouraged', label: 'Entmutigt oder nehme es persönlich' },
      { value: 'depends-who', label: 'Kommt darauf an, wer das Feedback gibt' }
    ])},
    { key: 'autonomyNeed', question: 'Wie wichtig ist es dir, KONTROLLE über deine tägliche Arbeit zu haben?', type: 'single', options: sOptsDE([
      { value: 'essential', label: 'Essenziell - Ich kann Mikromanagement nicht ausstehen' },
      { value: 'important', label: 'Wichtig - Ich mag Wahlmöglichkeiten im Rahmen' },
      { value: 'moderate', label: 'Mäßig - Etwas Struktur ist willkommen' },
      { value: 'low-need', label: 'Gering - Ich bevorzuge klare Anweisungen' },
      { value: 'depends-task', label: 'Kommt auf die Aufgabe an' }
    ])},
    { key: 'masteryDrive', question: 'Wie wichtig ist es dir, in etwas ein EXPERTE zu werden?', type: 'single', options: sOptsDE([
      { value: 'very-important', label: 'Sehr wichtig - Ich möchte mein Handwerk beherrschen' },
      { value: 'somewhat', label: 'Etwas - Kompetent sein reicht, nicht unbedingt der Beste' },
      { value: 'breadth-over-depth', label: 'Ich bin lieber in vielen Dingen gut als Experte in einem' },
      { value: 'learning-enough', label: 'Ich genieße das Lernen, Meisterschaft ist ein Nebeneffekt' },
      { value: 'not-priority', label: 'Keine Priorität - Andere Dinge sind mir wichtiger' }
    ])},
    { key: 'purposeImportance', question: 'Wie wichtig ist es dir, dass deine Arbeit etwas SINNVOLLES beiträgt?', type: 'single', options: sOptsDE([
      { value: 'essential', label: 'Essenziell - Ich muss spüren, dass meine Arbeit zählt' },
      { value: 'important', label: 'Wichtig - Ich möchte einen Beitrag leisten' },
      { value: 'nice-to-have', label: 'Schön, aber nicht nötig' },
      { value: 'low-priority', label: 'Geringe Priorität - Arbeit und Sinn trenne ich' },
      { value: 'uncertain', label: 'Ich bin mir nicht sicher, was sinnvolle Arbeit bedeutet' }
    ])},
    { key: 'biggestFear', question: 'Was ist deine GRÖßTE Angst davor, mit der Arbeit anzufangen oder einen Karriereweg zu wählen?', type: 'single', options: sOptsDE([
      { value: 'failure-wrong-choice', label: 'Die falsche Wahl zu treffen und Zeit zu verschwenden' },
      { value: 'not-good-enough', label: 'Nicht fähig oder schlau genug zu sein' },
      { value: 'boring-job', label: 'In einem Job zu landen, den ich hasse oder langweilig finde' },
      { value: 'financial-insecurity', label: 'Nicht genug Geld zu verdienen, um mich zu versorgen' },
      { value: 'social-judgment', label: 'Von Familie, Freunden oder der Gesellschaft beurteilt zu werden' },
      { value: 'missing-out', label: 'Bessere Möglichkeiten zu verpassen' },
      { value: 'no-clear-fear', label: 'Ich habe keine klare Angst - Ich bin optimistisch' }
    ])},
  ],

  reflectionQuestions: [
    { key: 'ikigaiLove', question: 'IKIGAI - Was machst du gerne? (Auch wenn niemand dich dafür bezahlt)', type: 'single', options: sOptsDE([
      { value: 'creating', label: 'Dinge erschaffen - Kunst, Schreiben, Designen, Bauen' },
      { value: 'helping-people', label: 'Menschen helfen - Lehren, Pflegen, Unterstützen' },
      { value: 'solving-problems', label: 'Probleme lösen - Rätsel, Analyse, Fehlersuche' },
      { value: 'exploring', label: 'Erkunden und Entdecken - Reisen, Forschung, Lernen' },
      { value: 'organizing', label: 'Organisieren und Planen - Systeme, Logistik, Management' },
      { value: 'competing', label: 'Wettkämpfen und Erreichen - Gewinnen, Ziele, Leistung' },
      { value: 'connecting', label: 'Mit Menschen verbinden - Sozialisieren, Netzwerken, Unterhalten' },
      { value: 'uncertain', label: 'Ich bin mir noch nicht sicher - Ich entdecke das gerade' }
    ])},
    { key: 'ikigaiGoodAt', question: 'IKIGAI - Worin bist du GUT? (Deine natürlichen Stärken)', type: 'single', options: sOptsDE([
      { value: 'hands-on', label: 'Mit den Händen arbeiten - Reparieren, Bauen, Basteln' },
      { value: 'people-skills', label: 'Menschen verstehen und mit ihnen arbeiten' },
      { value: 'analytical-thinking', label: 'Analytisches Denken und logisches Schlussfolgern' },
      { value: 'creative-expression', label: 'Kreativer Ausdruck und originelles Denken' },
      { value: 'organization-planning', label: 'Organisation, Planung und Liebe zum Detail' },
      { value: 'communication', label: 'Kommunikation - Sprechen, Schreiben, Präsentieren' },
      { value: 'adaptability', label: 'Schnell lernen und an neue Situationen anpassen' },
      { value: 'uncertain', label: 'Ich bin mir noch nicht sicher - aber ich will es herausfinden' }
    ])},
    { key: 'ikigaiWorldNeeds', question: 'IKIGAI - Was braucht die WELT, zu dem du beitragen könntest?', type: 'single', options: sOptsDE([
      { value: 'better-education', label: 'Bessere Bildung und Wissensvermittlung' },
      { value: 'health-wellness', label: 'Gesundheit, Wellness und Pflege' },
      { value: 'technology-innovation', label: 'Technologie und Innovation' },
      { value: 'creative-content', label: 'Kreative Inhalte und Unterhaltung' },
      { value: 'community-service', label: 'Gemeinschaftsdienst und soziale Unterstützung' },
      { value: 'environment-sustainability', label: 'Umweltschutz und Nachhaltigkeit' },
      { value: 'business-growth', label: 'Wirtschaftswachstum und Entwicklung' },
      { value: 'not-sure', label: 'Ich bin mir noch nicht sicher' }
    ])},
    { key: 'ikigaiPaidFor', question: 'IKIGAI - Wofür könntest du realistisch JETZT oder mit etwas Ausbildung bezahlt werden?', type: 'single', options: sOptsDE([
      { value: 'customer-service', label: 'Kundenorientierte Rollen - Einzelhandel, Gastgewerbe' },
      { value: 'manual-labor', label: 'Körperliche Arbeit oder Handwerk' },
      { value: 'admin-support', label: 'Verwaltung und Büro-Unterstützung' },
      { value: 'creative-freelance', label: 'Kreative Freelance-Arbeit - Design, Schreiben, Medien' },
      { value: 'tech-roles', label: 'Tech-Rollen mit etwas Ausbildung - IT, Programmierung' },
      { value: 'caregiving', label: 'Pflege, Lehre oder Coaching-Rollen' },
      { value: 'sales-marketing', label: 'Verkauf, Marketing oder Geschäftsrollen' },
      { value: 'not-sure', label: 'Ich habe keine Ahnung' }
    ])},
    { key: 'twoYearVision', question: 'Statt eines 50-Jahres-Plans: Was ist eine gute Richtung für deine NÄCHSTEN 2 JAHRE?', type: 'single', options: sOptsDE([
      { value: 'work-explore', label: 'Vollzeit arbeiten und verschiedene Branchen erkunden' },
      { value: 'education', label: 'Weiterbildung oder Studium verfolgen' },
      { value: 'hybrid', label: 'Teilzeit arbeiten + Teilzeit lernen oder Skills aufbauen' },
      { value: 'entrepreneurship', label: 'Ein kleines Geschäft oder Freelance versuchen' },
      { value: 'volunteer-travel', label: 'Freiwilligenarbeit, Reisen oder strukturiertes Gap Year' },
      { value: 'undecided', label: 'Ehrlich unentschieden - Ich brauche Orientierung' }
    ])},
    { key: 'idealWeekDay', question: 'Beschreibe deinen idealen Wochentag in einem zukünftigen Job:', type: 'single', options: sOptsDE([
      { value: 'structured-office', label: 'Strukturierter Bürotag - Meetings, Aufgaben, Teamlunch, fertig um 17 Uhr' },
      { value: 'creative-flexible', label: 'Kreativ und flexibel - arbeiten wenn inspiriert, Solo und Team' },
      { value: 'active-varied', label: 'Aktiv und abwechslungsreich - verschiedene Orte, Leute, Aufgaben' },
      { value: 'deep-focus', label: 'Tiefes Fokus-Arbeiten - lange Blöcke ununterbrochener Konzentration' },
      { value: 'outdoor-physical', label: 'Draußen und physisch - Bewegung, Handarbeit, frische Luft' },
      { value: 'remote-digital', label: 'Remote und digital - von überall arbeiten, online Zusammenarbeit' }
    ])},
    { key: 'successDefinition', question: 'Wie definierst du ERFOLG für dich selbst?', type: 'single', options: sOptsDE([
      { value: 'financial-freedom', label: 'Finanzielle Freiheit und Sicherheit' },
      { value: 'work-life-balance', label: 'Work-Life-Balance und Glück' },
      { value: 'making-impact', label: 'Positiven Einfluss auf die Welt nehmen' },
      { value: 'mastery-recognition', label: 'Als Experte in meinem Bereich anerkannt werden' },
      { value: 'freedom-autonomy', label: 'Freiheit, zu tun was ich will, wann ich will' },
      { value: 'continuous-growth', label: 'Kontinuierliches Wachstum und Lernen' }
    ])},
    { key: 'supportNeeded', question: 'Welche Unterstützung brauchst du von einem Mentor? (Wähle alle zutreffenden)', type: 'multi', options: mOptsDE([
      { value: 'career-clarity', label: 'Hilfe bei der Karriereklarheit' },
      { value: 'resume-help', label: 'Lebenslauf und Interview-Vorbereitung' },
      { value: 'network-access', label: 'Kontakte zu Menschen in interessanten Branchen' },
      { value: 'skill-development', label: 'Orientierung, welche Skills ich entwickeln soll' },
      { value: 'confidence-building', label: 'Selbstvertrauen aufbauen und Selbstzweifel überwinden' },
      { value: 'job-search', label: 'Hilfe bei der Jobsuche' },
      { value: 'education-planning', label: 'Bildungs- und Ausbildungsweg planen' },
      { value: 'emotional-support', label: 'Emotionale Unterstützung während des Übergangs' },
      { value: 'accountability', label: 'Accountability-Partner, der mich auf Kurs hält' },
      { value: 'just-someone', label: 'Einfach jemanden zum Reden, der versteht' }
    ])},
    { key: 'readyToCommit', question: 'Bist du bereit, dich diesem Selbstentdeckungs- und Karriereerkundungsprozess zu widmen?', type: 'single', options: sOptsDE([
      { value: 'fully-ready', label: 'Ja, ich bin voll bereit und engagiert' },
      { value: 'mostly-ready', label: 'Größtenteils bereit - Ich brauche nur etwas Orientierung' },
      { value: 'cautious', label: 'Vorsichtig optimistisch - Ich gehe Schritt für Schritt' },
      { value: 'nervous', label: 'Ich bin nervös, aber bereit es zu versuchen' },
      { value: 'not-sure', label: 'Ich bin mir nicht sicher - deshalb bin ich hier' }
    ])},
  ],
};

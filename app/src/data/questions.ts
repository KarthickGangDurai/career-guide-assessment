import type { Section, MCQQuestion } from '@/types/assessment';

export const sections: Section[] = [
  {
    key: 'personal',
    title: 'Personal Profile',
    description: 'Your basic information',
    icon: 'User'
  },
  {
    key: 'holland',
    title: 'Holland Code (RIASEC)',
    description: 'Discover your career personality type',
    icon: 'Compass'
  },
  {
    key: 'personality',
    title: '16Personalities Style',
    description: 'How you interact with the world',
    icon: 'Brain'
  },
  {
    key: 'antilist',
    title: 'The Anti-List',
    description: 'What you absolutely do NOT want',
    icon: 'Ban'
  },
  {
    key: 'careergoal',
    title: 'Summer Job vs Career',
    description: 'Short-term goals and long-term vision',
    icon: 'Target'
  },
  {
    key: 'skills',
    title: 'Skills & Experience',
    description: 'What you already bring to the table',
    icon: 'Lightbulb'
  },
  {
    key: 'behavioral',
    title: 'Behavioral Psychology',
    description: 'Understanding how you think and work',
    icon: 'Heart'
  },
  {
    key: 'reflection',
    title: 'Ikigai & Reflection',
    description: 'Finding your purpose and next steps',
    icon: 'Sparkles'
  }
];

export const personalFields = [
  { key: 'fullName', label: 'Full Name', placeholder: 'Enter your full name', type: 'text', required: true },
  { key: 'age', label: 'Age', placeholder: 'How old are you?', type: 'number', required: true },
  { key: 'sex', label: 'Sex', placeholder: 'Male / Female / Prefer not to say', type: 'text', required: true },
  { key: 'email', label: 'Email Address', placeholder: 'your.email@example.com', type: 'email', required: true },
  { key: 'phone', label: 'Phone Number', placeholder: 'Your contact number', type: 'tel', required: false },
  { key: 'educationStatus', label: 'Education Status', placeholder: 'e.g., High school graduate, Gap year...', type: 'text', required: true },
  { key: 'schoolName', label: 'School Name', placeholder: 'Name of your school', type: 'text', required: false },
  { key: 'city', label: 'City / Location', placeholder: 'Where are you based?', type: 'text', required: true }
];

export const hollandQuestions: MCQQuestion[] = [
  {
    key: 'realistic',
    question: 'How much do you enjoy working with tools, machines, or being physically active?',
    type: 'scale',
    options: [
      { value: '1', label: '1 - Not at all', description: 'I prefer desk/mental work' },
      { value: '2', label: '2 - Slightly', description: 'Occasionally okay' },
      { value: '3', label: '3 - Moderately', description: 'I enjoy some hands-on work' },
      { value: '4', label: '4 - Quite a bit', description: 'I love building and fixing things' },
      { value: '5', label: '5 - Very much', description: 'I thrive in physical, hands-on environments' }
    ],
    maxScale: 5
  },
  {
    key: 'investigative',
    question: 'How much do you enjoy researching, analyzing data, or solving complex problems?',
    type: 'scale',
    options: [
      { value: '1', label: '1 - Not at all', description: 'I prefer straightforward tasks' },
      { value: '2', label: '2 - Slightly', description: 'Sometimes interesting' },
      { value: '3', label: '3 - Moderately', description: 'I enjoy figuring things out' },
      { value: '4', label: '4 - Quite a bit', description: 'I love deep analysis and research' },
      { value: '5', label: '5 - Very much', description: 'I am naturally curious and analytical' }
    ],
    maxScale: 5
  },
  {
    key: 'artistic',
    question: 'How much do you enjoy creative, artistic, or unconventional activities?',
    type: 'scale',
    options: [
      { value: '1', label: '1 - Not at all', description: 'I prefer structure and routine' },
      { value: '2', label: '2 - Slightly', description: 'I appreciate art but do not create it' },
      { value: '3', label: '3 - Moderately', description: 'I enjoy some creative expression' },
      { value: '4', label: '4 - Quite a bit', description: 'I love creating and expressing myself' },
      { value: '5', label: '5 - Very much', description: 'I am highly creative and original' }
    ],
    maxScale: 5
  },
  {
    key: 'social',
    question: 'How much do you enjoy helping, teaching, or working closely with people?',
    type: 'scale',
    options: [
      { value: '1', label: '1 - Not at all', description: 'I prefer working alone' },
      { value: '2', label: '2 - Slightly', description: 'Small groups are okay' },
      { value: '3', label: '3 - Moderately', description: 'I enjoy helping others sometimes' },
      { value: '4', label: '4 - Quite a bit', description: 'I love supporting and teaching people' },
      { value: '5', label: '5 - Very much', description: 'I am a natural helper and people-person' }
    ],
    maxScale: 5
  },
  {
    key: 'enterprising',
    question: 'How much do you enjoy leading, persuading, or managing projects and people?',
    type: 'scale',
    options: [
      { value: '1', label: '1 - Not at all', description: 'I prefer being told what to do' },
      { value: '2', label: '2 - Slightly', description: 'Leadership is uncomfortable' },
      { value: '3', label: '3 - Moderately', description: 'I can lead when needed' },
      { value: '4', label: '4 - Quite a bit', description: 'I enjoy persuading and leading' },
      { value: '5', label: '5 - Very much', description: 'I am a natural entrepreneur and leader' }
    ],
    maxScale: 5
  },
  {
    key: 'conventional',
    question: 'How much do you enjoy organizing, working with data, or following clear procedures?',
    type: 'scale',
    options: [
      { value: '1', label: '1 - Not at all', description: 'I hate rules and routines' },
      { value: '2', label: '2 - Slightly', description: 'Some structure is okay' },
      { value: '3', label: '3 - Moderately', description: 'I like having clear processes' },
      { value: '4', label: '4 - Quite a bit', description: 'I love organizing and categorizing' },
      { value: '5', label: '5 - Very much', description: 'I thrive with order, detail, and structure' }
    ],
    maxScale: 5
  }
];

export const personalityQuestions: MCQQuestion[] = [
  {
    key: 'extrovertIntrovert',
    question: 'At a social gathering with many new people, you usually feel:',
    type: 'single',
    options: [
      { value: 'extrovert', label: 'Energized and excited', description: 'I love meeting new people and starting conversations' },
      { value: 'ambivert', label: 'It depends on the mood', description: 'I can enjoy it but need quiet time afterward' },
      { value: 'introvert', label: 'Drained after a while', description: 'I prefer deep one-on-one conversations' },
      { value: 'selective', label: 'Selectively social', description: 'I enjoy it with the right people, otherwise I observe' }
    ]
  },
  {
    key: 'sensingIntuition',
    question: 'When learning something new, you prefer to:',
    type: 'single',
    options: [
      { value: 'sensing', label: 'See concrete examples and practice', description: 'I learn by doing and observing real results' },
      { value: 'balanced', label: 'A mix of theory and practice', description: 'I need both to fully understand' },
      { value: 'intuition', label: 'Understand the big picture and concepts first', description: 'I love theories, patterns, and possibilities' },
      { value: 'experiential', label: 'Learn through experimentation', description: 'I figure it out by trying different approaches' }
    ]
  },
  {
    key: 'thinkingFeeling',
    question: 'When making a tough decision, you primarily rely on:',
    type: 'single',
    options: [
      { value: 'thinking', label: 'Logic and objective analysis', description: 'I weigh pros and cons carefully' },
      { value: 'balanced', label: 'Both logic and feelings', description: 'I consider facts and how people will be affected' },
      { value: 'feeling', label: 'Personal values and impact on people', description: 'I prioritize harmony and relationships' },
      { value: 'intuitive', label: 'Gut instinct and intuition', description: 'I trust my inner sense of what feels right' }
    ]
  },
  {
    key: 'judgingPerceiving',
    question: 'How do you prefer to plan your day?',
    type: 'single',
    options: [
      { value: 'judging', label: 'Structured schedule with clear tasks', description: 'I make lists and plan ahead' },
      { value: 'organized-flex', label: 'Planned but with flexibility', description: 'I have a plan but adapt as needed' },
      { value: 'perceiving', label: 'Go with the flow and adapt', description: 'I like spontaneity and keeping options open' },
      { value: 'deadline-driven', label: 'Plan around deadlines only', description: 'I work best under time pressure' }
    ]
  }
];

export const antiListQuestions: MCQQuestion[] = [
  {
    key: 'antiDeskWork',
    question: 'Sitting at a desk for 8+ hours every day',
    type: 'single',
    options: [
      { value: 'dealbreaker', label: 'Absolute dealbreaker', description: 'I would hate this' },
      { value: 'dislike', label: 'Would strongly dislike', description: 'I could tolerate it briefly' },
      { value: 'neutral', label: 'Neutral / Does not matter', description: 'I am okay with this' },
      { value: 'prefer', label: 'Actually prefer this', description: 'I like desk work' }
    ]
  },
  {
    key: 'antiOutdoorHeat',
    question: 'Working outdoors in extreme weather (heat, cold, rain)',
    type: 'single',
    options: [
      { value: 'dealbreaker', label: 'Absolute dealbreaker' },
      { value: 'dislike', label: 'Would strongly dislike' },
      { value: 'neutral', label: 'Neutral / Does not matter' },
      { value: 'prefer', label: 'I enjoy outdoor work' }
    ]
  },
  {
    key: 'antiCustomerService',
    question: 'Dealing with difficult or angry customers',
    type: 'single',
    options: [
      { value: 'dealbreaker', label: 'Absolute dealbreaker' },
      { value: 'dislike', label: 'Would strongly dislike' },
      { value: 'neutral', label: 'Neutral / Does not matter' },
      { value: 'prefer', label: 'I handle conflict well' }
    ]
  },
  {
    key: 'antiPhysicalLabor',
    question: 'Heavy physical labor (lifting, carrying, standing all day)',
    type: 'single',
    options: [
      { value: 'dealbreaker', label: 'Absolute dealbreaker' },
      { value: 'dislike', label: 'Would strongly dislike' },
      { value: 'neutral', label: 'Neutral / Does not matter' },
      { value: 'prefer', label: 'I am physically active' }
    ]
  },
  {
    key: 'antiRepetitive',
    question: 'Doing the same repetitive tasks every single day',
    type: 'single',
    options: [
      { value: 'dealbreaker', label: 'Absolute dealbreaker' },
      { value: 'dislike', label: 'Would strongly dislike' },
      { value: 'neutral', label: 'Neutral / Does not matter' },
      { value: 'prefer', label: 'I find comfort in routine' }
    ]
  },
  {
    key: 'antiStrictSchedule',
    question: 'A rigid 9-to-5 schedule with no flexibility',
    type: 'single',
    options: [
      { value: 'dealbreaker', label: 'Absolute dealbreaker' },
      { value: 'dislike', label: 'Would strongly dislike' },
      { value: 'neutral', label: 'Neutral / Does not matter' },
      { value: 'prefer', label: 'I like structure and routine' }
    ]
  },
  {
    key: 'antiSoloWork',
    question: 'Working completely alone with no team interaction',
    type: 'single',
    options: [
      { value: 'dealbreaker', label: 'Absolute dealbreaker' },
      { value: 'dislike', label: 'Would strongly dislike' },
      { value: 'neutral', label: 'Neutral / Does not matter' },
      { value: 'prefer', label: 'I prefer working alone' }
    ]
  },
  {
    key: 'antiMath',
    question: 'A job that requires heavy math and number crunching',
    type: 'single',
    options: [
      { value: 'dealbreaker', label: 'Absolute dealbreaker' },
      { value: 'dislike', label: 'Would strongly dislike' },
      { value: 'neutral', label: 'Neutral / Does not matter' },
      { value: 'prefer', label: 'I enjoy working with numbers' }
    ]
  },
  {
    key: 'antiFastPaced',
    question: 'A high-pressure, fast-paced environment (like a busy kitchen or stock trading floor)',
    type: 'single',
    options: [
      { value: 'dealbreaker', label: 'Absolute dealbreaker' },
      { value: 'dislike', label: 'Would strongly dislike' },
      { value: 'neutral', label: 'Neutral / Does not matter' },
      { value: 'prefer', label: 'I thrive under pressure' }
    ]
  },
  {
    key: 'antiPublicSpeaking',
    question: 'Regularly presenting or speaking in front of large groups',
    type: 'single',
    options: [
      { value: 'dealbreaker', label: 'Absolute dealbreaker' },
      { value: 'dislike', label: 'Would strongly dislike' },
      { value: 'neutral', label: 'Neutral / Does not matter' },
      { value: 'prefer', label: 'I enjoy public speaking' }
    ]
  }
];

export const careerGoalQuestions: MCQQuestion[] = [
  {
    key: 'shortTermGoal',
    question: 'What is your PRIMARY goal right now?',
    type: 'single',
    options: [
      { value: 'earn-money', label: 'Earn money quickly', description: 'I need income ASAP' },
      { value: 'gain-experience', label: 'Gain work experience', description: 'I want to build my resume' },
      { value: 'explore-career', label: 'Explore a potential career path', description: 'I want to test an industry' },
      { value: 'build-skills', label: 'Build specific skills', description: 'I want to learn something new' },
      { value: 'fill-time', label: 'Productively fill my time', description: 'I want to stay busy and learn' },
      { value: 'uncertain', label: 'I am genuinely uncertain', description: 'I need guidance to figure this out' }
    ]
  },
  {
    key: 'summerJobPriority',
    question: 'From a summer job, what matters MOST to you? (Pick top 3)',
    type: 'multi',
    options: [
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
    ]
  },
  {
    key: 'careerInterestLevel',
    question: 'How clear are you about your long-term career direction?',
    type: 'single',
    options: [
      { value: 'very-clear', label: 'Very clear - I know exactly what I want', description: 'I have a specific career in mind' },
      { value: 'somewhat-clear', label: 'Somewhat clear - I have a general direction', description: 'I know the industry or field' },
      { value: 'exploring', label: 'Exploring - I have a few ideas', description: 'I am considering multiple options' },
      { value: 'unclear', label: 'Quite unclear - I need help figuring it out', description: 'I have no idea what I want to do' },
      { value: 'overwhelmed', label: 'Overwhelmed - Too many options scare me', description: 'I am paralyzed by choice' }
    ]
  },
  {
    key: 'exposureAreas',
    question: 'Which areas would you like to get exposure to? (Pick all that apply)',
    type: 'multi',
    options: [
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
    ]
  },
  {
    key: 'networkingComfort',
    question: 'How comfortable are you reaching out to people for advice or opportunities?',
    type: 'single',
    options: [
      { value: 'very-comfortable', label: 'Very comfortable', description: 'I can message anyone without hesitation' },
      { value: 'somewhat-comfortable', label: 'Somewhat comfortable', description: 'I can do it if I have to' },
      { value: 'uncomfortable', label: 'Uncomfortable', description: 'I feel awkward asking for help' },
      { value: 'very-uncomfortable', label: 'Very uncomfortable', description: 'I avoid reaching out to people' },
      { value: 'never-tried', label: 'I have never tried', description: 'I would not know where to start' }
    ]
  }
];

export const skillsQuestions: MCQQuestion[] = [
  {
    key: 'lifeExperiences',
    question: 'Which of these life experiences apply to you? (Pick all that apply)',
    type: 'multi',
    options: [
      { value: 'sports-team', label: 'Played on a sports team', description: 'Teamwork, discipline, handling pressure' },
      { value: 'club-leadership', label: 'Led a school club or organization', description: 'Leadership, organization, communication' },
      { value: 'group-projects', label: 'Worked on major group projects', description: 'Collaboration, project management' },
      { value: 'babysitting', label: 'Babysat or cared for children', description: 'Responsibility, crisis management' },
      { value: 'volunteering', label: 'Volunteered for a cause', description: 'Empathy, commitment, community work' },
      { value: 'part-time-job', label: 'Had a part-time job before', description: 'Work ethic, customer service, punctuality' },
      { value: 'tutoring', label: 'Tutored other students', description: 'Teaching, patience, communication' },
      { value: 'creative-projects', label: 'Completed creative projects', description: 'Art, design, writing, music, etc.' },
      { value: 'tech-projects', label: 'Built or fixed tech things', description: 'Coding, repairs, troubleshooting' },
      { value: 'event-planning', label: 'Helped plan events', description: 'Organization, logistics, social skills' },
      { value: 'sales-fundraising', label: 'Done sales or fundraising', description: 'Persuasion, resilience, communication' },
      { value: 'none-yet', label: 'None of these yet - and that is okay!', description: 'Everyone starts somewhere' }
    ]
  },
  {
    key: 'bestSkills',
    question: 'What are your strongest skills? (Pick your top 3)',
    type: 'multi',
    options: [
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
    ]
  },
  {
    key: 'leadershipExperience',
    question: 'Have you ever been in a leadership position?',
    type: 'single',
    options: [
      { value: 'formal-leader', label: 'Yes, a formal role (captain, president, manager)', description: 'I held an official leadership position' },
      { value: 'informal-leader', label: 'Yes, informally (people look to me for direction)', description: 'I naturally take charge in groups' },
      { value: 'sometimes', label: 'Sometimes, depending on the situation', description: 'I lead when the topic interests me' },
      { value: 'support-role', label: 'I prefer supporting roles', description: 'I am a great team player, not a leader' },
      { value: 'not-yet', label: 'Not yet, but I want to develop this', description: 'Leadership is a goal for me' }
    ]
  },
  {
    key: 'problemSolvingStyle',
    question: 'When faced with a problem, your first instinct is to:',
    type: 'single',
    options: [
      { value: 'analyze', label: 'Break it down and analyze systematically', description: 'Step-by-step logical approach' },
      { value: 'creative', label: 'Brainstorm many creative solutions', description: 'Think outside the box' },
      { value: 'ask-help', label: 'Ask others for advice and collaborate', description: 'Team problem-solving' },
      { value: 'intuition', label: 'Trust my gut and try the first thing that feels right', description: 'Quick, instinctive decision' },
      { value: 'research', label: 'Research how others have solved it before', description: 'Learn from existing solutions' }
    ]
  },
  {
    key: 'communicationComfort',
    question: 'How comfortable are you with different communication styles?',
    type: 'single',
    options: [
      { value: 'all-comfortable', label: 'Comfortable with all - text, calls, in-person, email', description: 'I adapt easily' },
      { value: 'text-prefer', label: 'Prefer text-based (chat, email)', description: 'I need time to think before responding' },
      { value: 'in-person-prefer', label: 'Prefer face-to-face conversations', description: 'I read body language well' },
      { value: 'written-prefer', label: 'Prefer written communication', description: 'I express myself better in writing' },
      { value: 'working-on-it', label: 'Still developing my communication skills', description: 'I want to improve in this area' }
    ]
  },
  {
    key: 'techComfort',
    question: 'How would you rate your overall comfort with technology?',
    type: 'single',
    options: [
      { value: 'expert', label: 'Expert - I am the go-to tech person for friends/family', description: 'I can troubleshoot almost anything' },
      { value: 'comfortable', label: 'Comfortable - I learn new tools quickly', description: 'I use technology confidently' },
      { value: 'basic', label: 'Basic - I know the essentials', description: 'Social media, email, basic apps' },
      { value: 'learning', label: 'Learning - I want to get better', description: 'Technology feels overwhelming sometimes' },
      { value: 'avoid', label: 'I prefer minimal technology use', description: 'I would choose non-tech work if possible' }
    ]
  }
];

export const behavioralQuestions: MCQQuestion[] = [
  {
    key: 'flowActivities',
    question: 'Which activities make you LOSE TRACK OF TIME? (Pick all that apply)',
    type: 'multi',
    options: [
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
    ]
  },
  {
    key: 'mindsetType',
    question: 'When you fail at something new, your typical thought is:',
    type: 'single',
    options: [
      { value: 'growth-learn', label: '"I need to try a different approach"', description: 'Growth Mindset - Failure is a learning opportunity' },
      { value: 'growth-effort', label: '"I need to put in more effort and practice"', description: 'Growth Mindset - Skills develop through effort' },
      { value: 'fixed-ability', label: '"I guess I am just not good at this"', description: 'Fixed Mindset - Abilities are innate' },
      { value: 'fixed-avoid', label: '"I should avoid things I am bad at"', description: 'Fixed Mindset - Fear of failure dominates' },
      { value: 'depends', label: '"It depends on whether I care about it or not"', description: 'Contextual mindset - Interest-driven' }
    ]
  },
  {
    key: 'motivationPrimary',
    question: 'What PRIMARILY drives you to do your best work? (Daniel Pink: Autonomy, Mastery, Purpose)',
    type: 'single',
    options: [
      { value: 'autonomy', label: 'AUTONOMY - Freedom to choose how, when, and where I work', description: 'I need control over my work' },
      { value: 'mastery', label: 'MASTERY - Getting better at something that matters to me', description: 'I am driven by skill development' },
      { value: 'purpose', label: 'PURPOSE - Knowing my work makes a positive impact', description: 'I need meaning in what I do' },
      { value: 'money-status', label: 'Money and status are my main drivers', description: 'Financial rewards motivate me most' },
      { value: 'recognition', label: 'Recognition and praise from others', description: 'External validation drives me' }
    ]
  },
  {
    key: 'motivationSecondary',
    question: 'What is your SECONDARY motivation driver?',
    type: 'single',
    options: [
      { value: 'autonomy', label: 'Autonomy - Freedom and control' },
      { value: 'mastery', label: 'Mastery - Getting better at skills' },
      { value: 'purpose', label: 'Purpose - Making a positive impact' },
      { value: 'security', label: 'Security - Stability and predictability' },
      { value: 'variety', label: 'Variety - New challenges and change' }
    ]
  },
  {
    key: 'stressCoping',
    question: 'When you feel overwhelmed or stressed, you tend to:',
    type: 'single',
    options: [
      { value: 'take-action', label: 'Take immediate action to fix the problem', description: 'I tackle stress head-on' },
      { value: 'talk-it-out', label: 'Talk to someone about how I feel', description: 'Social coping - I need support' },
      { value: 'step-back', label: 'Step back, reflect, and plan calmly', description: 'Analytical coping - I process before acting' },
      { value: 'avoid-procrastinate', label: 'Avoid or procrastinate until forced', description: 'Escape coping - I shut down' },
      { value: 'physical-outlet', label: 'Use physical activity to release stress', description: 'Active coping - Exercise helps me' }
    ]
  },
  {
    key: 'feedbackResponse',
    question: 'When someone gives you critical feedback, you usually:',
    type: 'single',
    options: [
      { value: 'grateful-improve', label: 'Feel grateful and use it to improve', description: 'I see feedback as a gift' },
      { value: 'defensive-then-reflect', label: 'Feel defensive first, then reflect later', description: 'I need time to process criticism' },
      { value: 'ask-clarifying', label: 'Ask clarifying questions to understand better', description: 'I want to fully understand the feedback' },
      { value: 'feel-discouraged', label: 'Feel discouraged or take it personally', description: 'Criticism affects my confidence' },
      { value: 'depends-who', label: 'It depends on who is giving the feedback', description: 'I trust some sources more than others' }
    ]
  },
  {
    key: 'autonomyNeed',
    question: 'How important is it for you to have CONTROL over your daily work?',
    type: 'single',
    options: [
      { value: 'essential', label: 'Essential - I cannot stand being micromanaged', description: 'I need full independence' },
      { value: 'important', label: 'Important - I like having choices within a framework', description: 'Guidelines are fine, but let me decide how' },
      { value: 'moderate', label: 'Moderate - Some structure is welcome', description: 'I like a mix of guidance and freedom' },
      { value: 'low-need', label: 'Low need - I prefer being told what to do', description: 'Clear instructions make me comfortable' },
      { value: 'depends-task', label: 'It depends on the task', description: 'Some tasks I want control, others I want guidance' }
    ]
  },
  {
    key: 'masteryDrive',
    question: 'How important is it for you to become an EXPERT at something?',
    type: 'single',
    options: [
      { value: 'very-important', label: 'Very important - I want to master my craft', description: 'Deep expertise is my goal' },
      { value: 'somewhat', label: 'Somewhat - I want to be competent, not necessarily the best', description: 'Good enough is good enough' },
      { value: 'breadth-over-depth', label: 'I prefer being good at many things rather than expert at one', description: 'Generalist over specialist' },
      { value: 'learning-enough', label: 'I just enjoy learning, mastery is a side effect', description: 'The journey matters more than the destination' },
      { value: 'not-priority', label: 'Not a priority - I care more about other things', description: 'Mastery is not what drives me' }
    ]
  },
  {
    key: 'purposeImportance',
    question: 'How important is it that your work contributes to something MEANINGFUL?',
    type: 'single',
    options: [
      { value: 'essential', label: 'Essential - I need to feel my work matters', description: 'Purpose is non-negotiable for me' },
      { value: 'important', label: 'Important - I want some sense of contribution', description: 'Meaning adds to my satisfaction' },
      { value: 'nice-to-have', label: 'Nice to have but not required', description: 'A paycheck and good colleagues are enough' },
      { value: 'low-priority', label: 'Low priority - I separate work from purpose', description: 'Work is work, purpose is outside of it' },
      { value: 'uncertain', label: 'I am not sure what meaningful work looks like yet', description: 'I am still exploring this' }
    ]
  },
  {
    key: 'biggestFear',
    question: 'What is your BIGGEST fear about starting work or choosing a career path?',
    type: 'single',
    options: [
      { value: 'failure-wrong-choice', label: 'Making the wrong choice and wasting time', description: 'Sunk Cost Fallacy - Fear of irreversible decisions' },
      { value: 'not-good-enough', label: 'Not being skilled or smart enough', description: 'Imposter syndrome / Fixed mindset' },
      { value: 'boring-job', label: 'Ending up in a job I hate or find boring', description: 'Fear of dissatisfaction and burnout' },
      { value: 'financial-insecurity', label: 'Not making enough money to support myself', description: 'Financial anxiety' },
      { value: 'social-judgment', label: 'Being judged by family, friends, or society', description: 'External pressure and expectations' },
      { value: 'missing-out', label: 'Missing out on better opportunities', description: 'FOMO - Fear of missing out' },
      { value: 'no-clear-fear', label: 'I do not have a clear fear - I feel optimistic', description: 'Positive outlook' }
    ]
  }
];

export const reflectionQuestions: MCQQuestion[] = [
  {
    key: 'ikigaiLove',
    question: 'IKIGAI - What do you LOVE doing? (Even if nobody paid you)',
    type: 'single',
    options: [
      { value: 'creating', label: 'Creating things - art, writing, designing, building' },
      { value: 'helping-people', label: 'Helping people - teaching, caring, supporting' },
      { value: 'solving-problems', label: 'Solving problems - puzzles, analysis, troubleshooting' },
      { value: 'exploring', label: 'Exploring and discovering - travel, research, learning' },
      { value: 'organizing', label: 'Organizing and planning - systems, logistics, management' },
      { value: 'competing', label: 'Competing and achieving - winning, goals, performance' },
      { value: 'connecting', label: 'Connecting with people - socializing, networking, entertaining' },
      { value: 'uncertain', label: 'I am not sure yet - I am still discovering this', description: 'That is perfectly okay!' }
    ]
  },
  {
    key: 'ikigaiGoodAt',
    question: 'IKIGAI - What are you GOOD AT? (Your natural strengths)',
    type: 'single',
    options: [
      { value: 'hands-on', label: 'Working with my hands - fixing, building, crafting' },
      { value: 'people-skills', label: 'Understanding and working with people' },
      { value: 'analytical-thinking', label: 'Analytical thinking and logical reasoning' },
      { value: 'creative-expression', label: 'Creative expression and original thinking' },
      { value: 'organization-planning', label: 'Organization, planning, and attention to detail' },
      { value: 'communication', label: 'Communication - speaking, writing, presenting' },
      { value: 'adaptability', label: 'Learning quickly and adapting to new situations' },
      { value: 'uncertain', label: 'I am not sure yet - but I want to find out', description: 'We will discover this together!' }
    ]
  },
  {
    key: 'ikigaiWorldNeeds',
    question: 'IKIGAI - What does the WORLD need that you could contribute to?',
    type: 'single',
    options: [
      { value: 'better-education', label: 'Better education and knowledge sharing' },
      { value: 'health-wellness', label: 'Health, wellness, and caregiving' },
      { value: 'technology-innovation', label: 'Technology and innovation' },
      { value: 'creative-content', label: 'Creative content and entertainment' },
      { value: 'community-service', label: 'Community service and social support' },
      { value: 'environment-sustainability', label: 'Environmental protection and sustainability' },
      { value: 'business-growth', label: 'Business growth and economic development' },
      { value: 'not-sure', label: 'I am not sure yet', description: 'That is what exploration is for!' }
    ]
  },
  {
    key: 'ikigaiPaidFor',
    question: 'IKIGAI - What could you realistically be PAID for right now or with some training?',
    type: 'single',
    options: [
      { value: 'customer-service', label: 'Customer-facing roles - retail, hospitality, support' },
      { value: 'manual-labor', label: 'Manual labor or skilled trades' },
      { value: 'admin-support', label: 'Administrative and office support' },
      { value: 'creative-freelance', label: 'Creative freelance work - design, writing, media' },
      { value: 'tech-roles', label: 'Tech roles with some training - IT support, coding' },
      { value: 'caregiving', label: 'Caregiving, teaching, or coaching roles' },
      { value: 'sales-marketing', label: 'Sales, marketing, or business roles' },
      { value: 'not-sure', label: 'I have no idea yet', description: 'We will figure this out together' }
    ]
  },
  {
    key: 'twoYearVision',
    question: 'Instead of a 50-year plan, what is a good direction for your NEXT 2 YEARS?',
    type: 'single',
    options: [
      { value: 'work-explore', label: 'Work full-time and explore different industries', description: 'Gain experience and clarity through doing' },
      { value: 'education', label: 'Pursue further education or training', description: 'College, vocational school, or certifications' },
      { value: 'hybrid', label: 'Part-time work + part-time study or skill building', description: 'Best of both worlds' },
      { value: 'entrepreneurship', label: 'Try a small business or freelance gig', description: 'Test entrepreneurship on a small scale' },
      { value: 'volunteer-travel', label: 'Volunteer, travel, or take a structured gap year', description: 'Broaden horizons before committing' },
      { value: 'undecided', label: 'Honestly undecided - I need guidance', description: 'That is why we are here!' }
    ]
  },
  {
    key: 'idealWeekDay',
    question: 'Describe your ideal weekday in a future job:',
    type: 'single',
    options: [
      { value: 'structured-office', label: 'Structured office day - meetings, tasks, team lunch, done by 5pm', description: 'Predictable and organized' },
      { value: 'creative-flexible', label: 'Creative and flexible - work when inspired, mix of solo and collaboration', description: 'Freedom with purpose' },
      { value: 'active-varied', label: 'Active and varied - different locations, people, tasks every day', description: 'No two days are the same' },
      { value: 'deep-focus', label: 'Deep focus work - long blocks of uninterrupted concentration', description: 'Quality over quantity' },
      { value: 'outdoor-physical', label: 'Outdoor and physical - moving, working with hands, fresh air', description: 'Active body, active mind' },
      { value: 'remote-digital', label: 'Remote and digital - work from anywhere, online collaboration', description: 'Digital nomad style' }
    ]
  },
  {
    key: 'successDefinition',
    question: 'How do you define SUCCESS for yourself?',
    type: 'single',
    options: [
      { value: 'financial-freedom', label: 'Financial freedom and security', description: 'Being able to afford the life I want' },
      { value: 'work-life-balance', label: 'Work-life balance and happiness', description: 'Time for family, hobbies, and health' },
      { value: 'making-impact', label: 'Making a positive impact on the world', description: 'Leaving things better than I found them' },
      { value: 'mastery-recognition', label: 'Being recognized as an expert in my field', description: 'Professional respect and achievement' },
      { value: 'freedom-autonomy', label: 'Freedom to do what I want, when I want', description: 'Autonomy over my time and choices' },
      { value: 'continuous-growth', label: 'Continuous growth and learning', description: 'Always evolving and becoming better' }
    ]
  },
  {
    key: 'supportNeeded',
    question: 'What kind of support do you need from a mentor? (Pick all that apply)',
    type: 'multi',
    options: [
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
    ]
  },
  {
    key: 'readyToCommit',
    question: 'Are you ready to commit to this self-discovery and career exploration process?',
    type: 'single',
    options: [
      { value: 'fully-ready', label: 'Yes, I am fully ready and committed', description: 'Let us do this!' },
      { value: 'mostly-ready', label: 'Mostly ready - I just need some guidance', description: 'I am willing to put in effort' },
      { value: 'cautious', label: 'Cautiously optimistic - I will take it step by step', description: 'One step at a time' },
      { value: 'nervous', label: 'I am nervous but willing to try', description: 'Fear will not stop me' },
      { value: 'not-sure', label: 'I am not sure yet - that is why I am here', description: 'And that is completely okay' }
    ]
  }
];

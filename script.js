/* ==========================================================================
   SpeakFlow — Personal Spoken English Development Tracker
   Pure Vanilla JavaScript (ES6+) • localStorage Persistence • Zero Frameworks
   ========================================================================== */

'use strict';

// ============================================================================
// 1. CONSTANTS & CURATED LEARNING DATA
// ============================================================================

const STORAGE_KEY = 'speakflow_data_v1';
const AUDIO_DB_NAME = 'speakflow_audio_v1';
const AUDIO_STORE_NAME = 'recordings';
const TOTAL_JOURNEY_DAYS = 90;

const ACTIVITY_DEFS = [
  {
    id: 'listening',
    title: 'Listening',
    target: 8,
    color: '#4f46e5',
    objective: 'Improve real-time English comprehension across natural speeds and accents.',
    exercises: [
      'Listen to a 3–5-minute English clip.',
      'First listen without subtitles.',
      'Write a two-sentence summary.',
      'Replay difficult sections.',
      'Identify missed words or phrases.',
      'Listen again with a transcript.',
      'Notice different accents and rhythm.'
    ],
    resources: [
      { label: 'BBC 6 Minute English', url: 'https://www.bbc.co.uk/learningenglish/english/features/6-minute-english' },
      { label: 'TED Talks', url: 'https://www.ted.com/talks' },
      { label: 'English with Lucy', url: 'https://www.youtube.com/@EnglishwithLucy' },
      { label: 'freeCodeCamp', url: 'https://www.youtube.com/@freecodecamp' }
    ]
  },
  {
    id: 'shadowing',
    title: 'Shadowing',
    target: 10,
    color: '#0ea5e9',
    objective: 'Improve fluency, rhythm, pronunciation, and natural intonation.',
    exercises: [
      'Choose a 30–60-second audio clip.',
      'Listen carefully to stress and pauses.',
      'Read along silently with the transcript.',
      'Practice mumbling shadowing.',
      'Practice speaking aloud with the audio.',
      'Practice speaking without the transcript.',
      'Record your voice.',
      'Compare your recording with the original.'
    ],
    resources: []
  },
  {
    id: 'speaking',
    title: 'Speaking',
    target: 10,
    color: '#10b981',
    objective: 'Develop the ability to express thoughts naturally without long pauses.',
    exercises: [
      'Select a random speaking topic.',
      'Speak continuously for 1–2 minutes.',
      'Record your voice.',
      'Identify pauses and filler words (um, uh, like).',
      'Repeat the same topic more clearly.',
      'Add specific examples and explanations.'
    ],
    resources: []
  },
  {
    id: 'readingAloud',
    title: 'Reading Aloud',
    target: 5,
    color: '#f59e0b',
    objective: 'Improve sentence patterns, phrasing, vocabulary, and speaking rhythm.',
    exercises: [
      'Read one short English article.',
      'Identify five useful phrases.',
      'Read the article aloud with clear articulation.',
      'Practice natural pauses at commas and periods.',
      'Summarize the article aloud in three sentences.'
    ],
    resources: []
  },
  {
    id: 'thinkingInEnglish',
    title: 'Thinking in English',
    target: 4,
    color: '#8b5cf6',
    objective: 'Reduce the habit of translating from Hindi into English before speaking.',
    exercises: [
      'Narrate your daily activities mentally in English.',
      'Describe five objects around you right now.',
      'Form a short spoken English diary entry.',
      'Form simple, direct thoughts in English.',
      'Describe unknown words using simple English.'
    ],
    resources: []
  },
  {
    id: 'vocabGrammar',
    title: 'Vocabulary + Grammar',
    target: 8,
    color: '#ec4899',
    objective: 'Build usable phrases/collocations and reinforce accurate sentence patterns.',
    exercises: [
      'Learn five useful phrases or collocations.',
      'Review previously learned phrases due today.',
      'Create personal example sentences.',
      'Use at least two new phrases while speaking.',
      'Practice one grammar pattern with three sentences.',
      'Log recurring errors to avoid repeating them.'
    ],
    resources: []
  }
];

const SKILL_LIST = [
  'Listening comprehension',
  'Speaking fluency',
  'Pronunciation',
  'Vocabulary',
  'Grammar accuracy',
  'Sentence formation',
  'Thinking in English',
  'Communication confidence',
  'Presentation skills',
  'Conversation skills'
];

const GRAMMAR_TOPICS = [
  { id: 'present-tense', name: 'Present tense', hint: 'Simple present & present continuous for habits and ongoing actions.' },
  { id: 'past-tense', name: 'Past tense', hint: 'Simple past & past continuous for storytelling and experiences.' },
  { id: 'future-tense', name: 'Future tense', hint: 'Will, going to, and present continuous for plans and predictions.' },
  { id: 'present-perfect', name: 'Present perfect', hint: 'Have/has + V3 for life experiences and recent results.' },
  { id: 'modal-verbs', name: 'Modal verbs', hint: 'Can, could, should, must, might, would for nuance and politeness.' },
  { id: 'articles', name: 'Articles', hint: 'Correct use of a, an, the, and zero article.' },
  { id: 'prepositions', name: 'Prepositions', hint: 'In, on, at, by, for, since, with, about in natural collocations.' },
  { id: 'sentence-connectors', name: 'Sentence connectors', hint: 'However, therefore, although, besides, as a result, on the other hand.' },
  { id: 'question-formation', name: 'Question formation', hint: 'Auxiliary inversion, WH-questions, indirect polite questions.' }
];

const PRONUNCIATION_CATEGORIES = [
  'Word stress',
  'Sentence stress',
  'Rhythm',
  'Intonation',
  'Connected speech',
  'Clarity'
];

const COMMUNICATION_TYPES = [
  'Conversations with classmates',
  'Discussions with professors',
  'Group discussions',
  'Mock interviews',
  'Explaining technical concepts',
  'Asking questions',
  'Expressing opinions',
  'Polite disagreement'
];

const PRESENTATION_FRAMEWORK = [
  { num: 1, name: 'Hook', tip: 'Open with a surprising fact, question, or short story to grab attention.' },
  { num: 2, name: 'Introduction', tip: 'State who you are, your topic, and why it matters to this audience.' },
  { num: 3, name: 'Problem', tip: 'Define the core challenge or gap clearly in 1–2 sentences.' },
  { num: 4, name: 'Explanation', tip: 'Break down the solution or concept into 2–3 clear, structured points.' },
  { num: 5, name: 'Example', tip: 'Ground your explanation in a real-world case, analogy, or demo.' },
  { num: 6, name: 'Conclusion', tip: 'Summarize the key takeaway and end with a clear closing statement.' }
];

const SPEAKING_MODES = [
  { id: '1-min', name: '1-Min Challenge', desc: 'Speak continuously for 60 seconds with minimal pausing.', durations: [60] },
  { id: '2-min', name: '2-Min Explanation', desc: 'Structured 2-minute topic talk with an example.', durations: [120] },
  { id: '4-3-2', name: '4/3/2 Technique', desc: 'Same talk 3 times: 4 min, then 3 min, then 2 min for fluency.', durations: [240, 180, 120] },
  { id: 'SPR', name: 'SPR Storytelling', desc: 'Situation → Problem → Result clear narrative.', durations: [120] },
  { id: 'PREP', name: 'PREP Method', desc: 'Point → Reason → Example → Point for opinions.', durations: [90] },
  { id: 'technical', name: 'Technical Explanation', desc: 'Explain a CS/engineering concept simply with an analogy.', durations: [180] }
];

const SPEAKING_CATEGORIES = [
  'Daily life',
  'Technology and CSE',
  'Artificial Intelligence',
  'Personal experiences',
  'Current affairs',
  'Opinions and discussions',
  'Interview questions',
  'Random topics'
];

const SPEAKING_TOPICS = {
  'Daily life': [
    'Walk me through your ideal productive morning routine.',
    'What habit has improved your daily life the most?',
    'Describe a meal you enjoy and how you usually prepare or eat it.',
    'How do you manage distractions while studying or working?',
    'What do you normally do to recharge on weekends?',
    'Describe your favorite place in your city and why you like it.',
    'How has your daily schedule changed over the past year?',
    'Explain how you organize your tasks and deadlines.',
    'What is one small routine you want to start next week?',
    'Describe the most useful object on your desk right now.'
  ],
  'Technology and CSE': [
    'Explain how the internet works when you type a URL into a browser.',
    'What is the difference between a process and a thread?',
    'Explain REST APIs to a non-technical friend using a restaurant analogy.',
    'Why is version control like Git essential for software teams?',
    'Explain the difference between SQL and NoSQL databases.',
    'What happens during a binary search and why is it fast?',
    'Describe a technical bug you solved and what you learned.',
    'How does caching improve web application performance?',
    'What is the difference between authentication and authorization?',
    'Explain object-oriented programming pillars with real-life examples.'
  ],
  'Artificial Intelligence': [
    'How do you use AI tools responsibly while learning?',
    'Explain machine learning versus traditional programming.',
    'What are the biggest risks of relying too much on generative AI?',
    'Describe an AI application that could improve education in India.',
    'Will AI replace junior developers or change what they focus on?',
    'What is a hallucination in large language models and how can we reduce it?',
    'Explain supervised vs unsupervised learning in simple language.',
    'How should society regulate deepfakes and synthetic media?',
    'What skills remain uniquely human in an AI-driven workplace?',
    'Describe a realistic AI project you would like to build.'
  ],
  'Personal experiences': [
    'Tell a story about a time you stepped outside your comfort zone.',
    'Describe a failure or setback that taught you an important lesson.',
    'What is the proudest achievement of your academic journey so far?',
    'Talk about a teacher, mentor, or friend who influenced your thinking.',
    'Describe a decision that was difficult to make at the time.',
    'Tell about a moment when teamwork helped you succeed.',
    'Share a funny or memorable travel experience.',
    'Describe a book, podcast, or video that changed your perspective.',
    'Talk about a time you had to learn something completely new quickly.',
    'What advice would you give your younger self from three years ago?'
  ],
  'Current affairs': [
    'Should universities teach practical financial literacy to every student?',
    'How is remote and hybrid work reshaping cities and careers?',
    'What role can individuals realistically play in fighting climate change?',
    'How has short-form video affected attention spans and learning?',
    'Are cashless digital payments making everyday life better for everyone?',
    'What are the pros and cons of electric vehicles right now?',
    'How should schools adapt exams in the age of smartphones and AI?',
    'Why is cybersecurity becoming a concern for everyday citizens?',
    'What makes a city livable and sustainable for the next generation?',
    'How do global supply chains affect products we use every day?'
  ],
  'Opinions and discussions': [
    'Is it better to specialize deeply or become a broad generalist?',
    'Should college attendance be mandatory or purely outcome-based?',
    'Is consistency more powerful than raw talent? Explain your view.',
    'Does social media bring people closer together or push them apart?',
    'Should companies adopt a four-day work week?',
    'Is failure necessary for meaningful personal growth?',
    'Do grades accurately measure a student’s real capability?',
    'Should English fluency focus on clarity over accent?',
    'Is reading books still better than watching educational videos?',
    'Should side projects matter more than resumes in tech hiring?'
  ],
  'Interview questions': [
    'Tell me about yourself in 90 seconds.',
    'What is one of your greatest strengths and a real example of it?',
    'Describe a weakness you are actively working to improve.',
    'Tell me about a time you disagreed with a teammate and resolved it.',
    'Why should our team hire you over other qualified candidates?',
    'Describe a challenging project from your resume and your specific role.',
    'How do you prioritize tasks when everything feels urgent?',
    'Where do you see your skills developing over the next three years?',
    'Tell me about a time you missed a deadline or made a mistake.',
    'What questions would you ask at the end of a job interview?'
  ],
  'Random topics': [
    'If you could master any skill overnight, what would you choose and why?',
    'Convince someone to visit your hometown in one minute.',
    'If you had to teach a 10-minute class on any topic, what would it be?',
    'Describe the color blue to someone without using visual objects.',
    'What invention from the last 20 years could you not live without?',
    'If you could dine with any historical figure, who and what would you ask?',
    'Should humans prioritize exploring Mars or protecting Earth’s oceans?',
    'What makes a great conversation feel effortless?',
    'Describe your perfect Saturday with zero obligations.',
    'Why do people procrastinate even on things they genuinely care about?'
  ]
};

const ROADMAP_PHASES = [
  {
    id: 'phase-1',
    name: 'Phase 1: Foundation',
    days: [1, 30],
    subtitle: 'Build daily rhythm, core listening, shadowing, and direct English thinking.',
    objectives: [
      'Establish daily English practice.',
      'Improve basic listening comprehension.',
      'Develop clear sentence formation.',
      'Start regular shadowing.',
      'Practice thinking directly in English.',
      'Build speaking consistency.'
    ],
    milestones: [
      { id: 'm1-1', title: 'Speak for one minute without stopping' },
      { id: 'm1-2', title: 'Learn approximately 100 useful phrases' },
      { id: 'm1-3', title: 'Build a daily practice habit' },
      { id: 'm1-4', title: 'Record baseline speaking performance' }
    ]
  },
  {
    id: 'phase-2',
    name: 'Phase 2: Fluency',
    days: [31, 60],
    subtitle: 'Reduce hesitation, hold longer conversations, and express opinions naturally.',
    objectives: [
      'Improve speaking fluency and flow.',
      'Reduce unnecessary pauses and filler words.',
      'Practice real conversations regularly.',
      'Express opinions with reasons and examples.',
      'Improve complex sentence formation.',
      'Develop natural, spontaneous responses.'
    ],
    milestones: [
      { id: 'm2-1', title: 'Speak for two minutes on a topic' },
      { id: 'm2-2', title: 'Hold a five-minute conversation' },
      { id: 'm2-3', title: 'Practice the 4/3/2 speaking technique' },
      { id: 'm2-4', title: 'Explain everyday topics confidently' }
    ]
  },
  {
    id: 'phase-3',
    name: 'Phase 3: Advanced Communication',
    days: [61, 90],
    subtitle: 'Deliver crisp presentations, explain tech concepts, and excel in interviews.',
    objectives: [
      'Develop structured presentation skills.',
      'Explain technical concepts clearly.',
      'Participate actively in group discussions.',
      'Practice mock interviews under pressure.',
      'Build strong communication confidence.'
    ],
    milestones: [
      { id: 'm3-1', title: 'Deliver a five-minute presentation' },
      { id: 'm3-2', title: 'Explain technical concepts clearly' },
      { id: 'm3-3', title: 'Answer interview questions confidently' },
      { id: 'm3-4', title: 'Participate actively in group discussions' }
    ]
  }
];

const NAV_ITEMS = [
  { id: 'dashboard', title: 'Dashboard' },
  { id: 'daily-checklist', title: 'Daily Checklist' },
  { id: 'weekly-progress', title: 'Weekly Progress' },
  { id: 'monthly-review', title: 'Monthly Review' },
  { id: 'roadmap', title: '90-Day Roadmap' },
  { id: 'speaking', title: 'Speaking Practice Lab' },
  { id: 'presentation', title: 'Presentation & Communication' },
  { id: 'listening-shadowing', title: 'Listening & Shadowing' },
  { id: 'vocabulary-grammar', title: 'Vocabulary & Grammar' },
  { id: 'analytics', title: 'Progress Analytics' },
  { id: 'journal', title: 'English Journal' },
  { id: 'settings', title: 'Settings & Reports' }
];

// Inline Lucide-style SVG icons (100% offline safe)
const ICONS = {
  'layout-dashboard': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></svg>',
  'check-square': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="m9 12 2 2 4-4"/></svg>',
  'calendar-range': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M17 14h-6M13 18H7M7 14h.01M17 18h.01"/></svg>',
  'calendar-check': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/><path d="m9 16 2 2 4-4"/></svg>',
  'calendar': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
  'milestone': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6H5a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h13l4-3.5L18 6Z"/><path d="M12 13v8M12 3v3"/></svg>',
  'mic': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v3"/></svg>',
  'presentation': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h20M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3M7 21l5-5 5 5"/></svg>',
  'headphones': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/></svg>',
  'book-open': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
  'bar-chart-3': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18M18 17V9M13 17V5M8 17v-3"/></svg>',
  'notebook-pen': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4"/><path d="M2 6h4M2 10h4M2 14h4M2 18h4"/><path d="M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"/></svg>',
  'settings': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
  'panel-left': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/></svg>',
  'menu': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>',
  'moon': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
  'sun': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
  'x': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
  'check': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
  'chevron-down': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
  'chevron-up': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m18 15-6-6-6 6"/></svg>',
  'chevron-left': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>',
  'chevron-right': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>',
  'plus': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5v14"/></svg>',
  'trash': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>',
  'edit': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>',
  'play': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 3 20 12 6 21 6 3"/></svg>',
  'pause': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/></svg>',
  'square': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="5" y="5" rx="2"/></svg>',
  'rotate-ccw': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>',
  'shuffle': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 18h1.4c1.3 0 2.5-.6 3.3-1.7l6.1-8.6c.7-1.1 2-1.7 3.3-1.7H22"/><path d="m18 2 4 4-4 4"/><path d="M2 6h1.9c1.5 0 2.9.9 3.6 2.2M22 18h-5.9c-1.3 0-2.6-.7-3.3-1.8l-.5-.8"/><path d="m18 14 4 4-4 4"/></svg>',
  'flame': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>',
  'clock': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
  'target': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
  'trending-up': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>',
  'file-text': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4M10 9H8M16 13H8M16 17H8"/></svg>',
  'download': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>',
  'upload': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/></svg>',
  'printer': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"/><rect x="6" y="14" width="12" height="8" rx="1"/></svg>',
  'alert-triangle': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/></svg>',
  'info': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>',
  'external-link': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>',
  'arrow-right': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14m-7-7 7 7-7 7"/></svg>',
  'sparkles': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/></svg>'
};

function icon(name) {
  return ICONS[name] || '';
}

function hydrateStaticIcons(root = document) {
  root.querySelectorAll('[data-icon]').forEach(el => {
    const key = el.getAttribute('data-icon');
    if (ICONS[key]) el.innerHTML = ICONS[key];
  });
}

// ============================================================================
// 2. UTILITIES (DATES, ESCAPING, IDS, FORMATTING, CSV)
// ============================================================================

function uid(prefix = 'id') {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

function esc(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function todayISO() {
  const d = new Date();
  return toLocalISO(d);
}

function toLocalISO(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function parseLocalISO(iso) {
  if (!iso || typeof iso !== 'string') return new Date();
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

function addDaysISO(iso, delta) {
  const d = parseLocalISO(iso);
  d.setDate(d.getDate() + delta);
  return toLocalISO(d);
}

function diffDaysISO(startISO, endISO) {
  const a = parseLocalISO(startISO);
  const b = parseLocalISO(endISO);
  a.setHours(0, 0, 0, 0);
  b.setHours(0, 0, 0, 0);
  return Math.round((b - a) / 86400000);
}

function formatReadableDate(iso) {
  if (!iso) return '—';
  const d = parseLocalISO(iso);
  return d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
}

function formatShortDate(iso) {
  if (!iso) return '—';
  const d = parseLocalISO(iso);
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

function getWeekStartISO(iso) {
  // Monday as start of calendar week
  const d = parseLocalISO(iso);
  const day = d.getDay(); // 0 = Sun, 1 = Mon...
  const diff = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diff);
  return toLocalISO(d);
}

function getWeekDates(weekStartISO) {
  return Array.from({ length: 7 }, (_, i) => addDaysISO(weekStartISO, i));
}

function getWeekKey(weekStartISO) {
  return weekStartISO; // Monday ISO uniquely identifies the week cleanly without timezone ISO-week quirks
}

function getMonthKey(iso) {
  return (iso || todayISO()).slice(0, 7);
}

function formatMonthLabel(monthKey) {
  const [y, m] = monthKey.split('-').map(Number);
  const d = new Date(y, m - 1, 1);
  return d.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
}

function getMonthDates(monthKey) {
  const [y, m] = monthKey.split('-').map(Number);
  const daysInMonth = new Date(y, m, 0).getDate();
  return Array.from({ length: daysInMonth }, (_, i) => {
    return `${y}-${String(m).padStart(2, '0')}-${String(i + 1).padStart(2, '0')}`;
  });
}

function formatTimer(seconds) {
  const s = Math.max(0, Math.floor(seconds));
  const mm = String(Math.floor(s / 60)).padStart(2, '0');
  const ss = String(s % 60).padStart(2, '0');
  return `${mm}:${ss}`;
}

function clamp(num, min, max) {
  return Math.max(min, Math.min(max, num));
}

function numVal(v, fallback = 0) {
  const n = parseFloat(v);
  return Number.isFinite(n) ? n : fallback;
}

function avg(arr) {
  if (!arr.length) return null;
  return arr.reduce((a, b) => a + b, 0) / arr.length;
}

function formatTimestamp(ts) {
  if (!ts) return '';
  return new Date(ts).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
}

function downloadFile(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function toCSV(headers, rows) {
  const escapeCell = (val) => {
    const s = val === null || val === undefined ? '' : String(val);
    if (/[",\n\r]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
    return s;
  };
  return [headers.map(escapeCell).join(','), ...rows.map(r => r.map(escapeCell).join(','))].join('\r\n');
}

function isFutureDate(iso) {
  return iso > todayISO();
}

function getSafeUrl(url) {
  if (!url) return '';
  const trimmed = url.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return '';
}

function getInitials(name) {
  const clean = (name || '').trim();
  if (!clean) return 'SF';
  const parts = clean.split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

// ============================================================================
// 3. DATA MODEL & STORAGE LAYER (localStorage + IndexedDB Audio Blob Store)
// ============================================================================

function createDefaultState() {
  const start = todayISO();
  const grammarTopics = {};
  GRAMMAR_TOPICS.forEach(t => {
    grammarTopics[t.id] = { status: 'Not started', notes: '', examples: '' };
  });

  const milestones = {};
  ROADMAP_PHASES.forEach(p => {
    p.milestones.forEach(m => {
      milestones[m.id] = { completed: false, completedDate: '', notes: '' };
    });
  });

  return {
    version: 1,
    settings: {
      userName: '',
      startDate: start,
      dailyTargetMin: 45,
      weeklyGoals: {
        practiceDays: 7,
        speakingSessions: 5,
        shadowingSessions: 5,
        conversations: 3,
        techExplanations: 3,
        presentations: 3,
        recordingsReviewed: 1,
        mistakeReviews: 1
      },
      dailyVocabTarget: 5,
      theme: 'light',
      accent: 'indigo',
      notificationsEnabled: false,
      reminderTime: '08:00',
      personalTarget: '',
      lastTopicShuffleOffset: 0
    },
    dailyChecklists: {}, // keyed by YYYY-MM-DD
    weeklyData: {},      // keyed by Monday YYYY-MM-DD
    monthlyAssessments: [], // array of { id, monthKey, date, ratings: {skill: num} }
    monthlyReflections: {}, // keyed by YYYY-MM
    roadmapMilestones: milestones,
    speakingSessions: [],
    presentations: [],
    communications: [],
    listeningLogs: [],
    shadowingLogs: [],
    vocabulary: [],
    grammarTopics: grammarTopics,
    grammarMistakes: [],
    journal: []
  };
}

function createEmptyDailyRecord(dateISO) {
  const activities = {};
  ACTIVITY_DEFS.forEach(def => {
    activities[def.id] = {
      completed: false,
      actualMinutes: 0,
      targetMinutes: def.target,
      notes: '',
      completedAt: null,
      exercisesDone: [],
      details: {}
    };
  });
  return {
    date: dateISO,
    activities,
    dailyReflection: '',
    tomorrowTarget: ''
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') {
      throw new Error('Invalid state structure');
    }
    return mergeWithDefaults(parsed);
  } catch (err) {
    console.warn('SpeakFlow: Corrupted localStorage detected, recovering safely.', err);
    try {
      const backup = localStorage.getItem(STORAGE_KEY);
      if (backup) localStorage.setItem(`${STORAGE_KEY}_corrupted_backup`, backup);
    } catch (_) { /* ignore */ }
    setTimeout(() => showToast('Stored data was unreadable; started fresh (backup kept).', 'warning'), 300);
    return createDefaultState();
  }
}

function mergeWithDefaults(parsed) {
  const def = createDefaultState();
  const merged = {
    ...def,
    ...parsed,
    settings: {
      ...def.settings,
      ...(parsed.settings || {}),
      weeklyGoals: {
        ...def.settings.weeklyGoals,
        ...((parsed.settings && parsed.settings.weeklyGoals) || {})
      }
    },
    roadmapMilestones: {
      ...def.roadmapMilestones,
      ...(parsed.roadmapMilestones || {})
    },
    grammarTopics: {
      ...def.grammarTopics,
      ...(parsed.grammarTopics || {})
    },
    dailyChecklists: parsed.dailyChecklists && typeof parsed.dailyChecklists === 'object' ? parsed.dailyChecklists : {},
    weeklyData: parsed.weeklyData && typeof parsed.weeklyData === 'object' ? parsed.weeklyData : {},
    monthlyReflections: parsed.monthlyReflections && typeof parsed.monthlyReflections === 'object' ? parsed.monthlyReflections : {},
    monthlyAssessments: Array.isArray(parsed.monthlyAssessments) ? parsed.monthlyAssessments : [],
    speakingSessions: Array.isArray(parsed.speakingSessions) ? parsed.speakingSessions : [],
    presentations: Array.isArray(parsed.presentations) ? parsed.presentations : [],
    communications: Array.isArray(parsed.communications) ? parsed.communications : [],
    listeningLogs: Array.isArray(parsed.listeningLogs) ? parsed.listeningLogs : [],
    shadowingLogs: Array.isArray(parsed.shadowingLogs) ? parsed.shadowingLogs : [],
    vocabulary: Array.isArray(parsed.vocabulary) ? parsed.vocabulary : [],
    grammarMistakes: Array.isArray(parsed.grammarMistakes) ? parsed.grammarMistakes : [],
    journal: Array.isArray(parsed.journal) ? parsed.journal : []
  };
  return merged;
}

let state = loadState();
let saveTimer = null;

function saveState(immediate = false) {
  const indicator = document.getElementById('save-indicator');
  if (indicator) {
    indicator.classList.add('saving');
    const txt = indicator.querySelector('.save-text');
    if (txt) txt.textContent = 'Saving...';
  }

  const performWrite = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      if (indicator) {
        indicator.classList.remove('saving');
        const txt = indicator.querySelector('.save-text');
        if (txt) txt.textContent = 'Saved locally';
      }
      updateChromeStats();
    } catch (err) {
      console.error('SpeakFlow save failed:', err);
      showToast('Could not save data — browser storage may be full. Export a JSON backup.', 'error');
    }
  };

  if (saveTimer) clearTimeout(saveTimer);
  if (immediate) {
    performWrite();
  } else {
    saveTimer = setTimeout(performWrite, 180);
  }
}

function getDailyRecord(dateISO, createIfMissing = false) {
  if (state.dailyChecklists[dateISO]) {
    const rec = state.dailyChecklists[dateISO];
    // Ensure all 6 activities exist
    ACTIVITY_DEFS.forEach(def => {
      if (!rec.activities[def.id]) {
        rec.activities[def.id] = {
          completed: false,
          actualMinutes: 0,
          targetMinutes: def.target,
          notes: '',
          completedAt: null,
          exercisesDone: [],
          details: {}
        };
      }
    });
    return rec;
  }
  const empty = createEmptyDailyRecord(dateISO);
  if (createIfMissing) {
    state.dailyChecklists[dateISO] = empty;
  }
  return empty;
}

function getWeekRecord(weekStartISO) {
  const key = getWeekKey(weekStartISO);
  if (!state.weeklyData[key]) {
    state.weeklyData[key] = {
      weekStart: key,
      manualReviews: {
        recordingsReviewed: 0,
        mistakeReviews: 0
      },
      reflection: {
        learned: '',
        improved: '',
        mistakes: '',
        difficult: '',
        needsAttention: '',
        nextWeekFocus: ''
      }
    };
  }
  return state.weeklyData[key];
}

function getMonthReflection(monthKey) {
  if (!state.monthlyReflections[monthKey]) {
    state.monthlyReflections[monthKey] = {
      improved: '',
      canDoNow: '',
      weaknesses: '',
      reducedMistakes: '',
      nextMonthFocus: ''
    };
  }
  return state.monthlyReflections[monthKey];
}

// IndexedDB helper for local audio recordings / uploads (no backend needed)
const AudioStore = {
  dbPromise: null,
  memoryFallback: new Map(),

  open() {
    if (this.dbPromise) return this.dbPromise;
    if (!('indexedDB' in window)) return Promise.resolve(null);
    this.dbPromise = new Promise((resolve) => {
      try {
        const req = indexedDB.open(AUDIO_DB_NAME, 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(AUDIO_STORE_NAME)) {
            db.createObjectStore(AUDIO_STORE_NAME);
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch (_) {
        resolve(null);
      }
    });
    return this.dbPromise;
  },

  async put(id, blob) {
    const db = await this.open();
    if (!db) {
      this.memoryFallback.set(id, blob);
      return true;
    }
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(AUDIO_STORE_NAME, 'readwrite');
        tx.objectStore(AUDIO_STORE_NAME).put(blob, id);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => {
          this.memoryFallback.set(id, blob);
          resolve(false);
        };
      } catch (_) {
        this.memoryFallback.set(id, blob);
        resolve(false);
      }
    });
  },

  async get(id) {
    if (!id) return null;
    if (this.memoryFallback.has(id)) return this.memoryFallback.get(id);
    const db = await this.open();
    if (!db) return null;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(AUDIO_STORE_NAME, 'readonly');
        const req = tx.objectStore(AUDIO_STORE_NAME).get(id);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => resolve(null);
      } catch (_) {
        resolve(null);
      }
    });
  },

  async delete(id) {
    if (!id) return;
    this.memoryFallback.delete(id);
    const db = await this.open();
    if (!db) return;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(AUDIO_STORE_NAME, 'readwrite');
        tx.objectStore(AUDIO_STORE_NAME).delete(id);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch (_) {
        resolve();
      }
    });
  },

  async clear() {
    this.memoryFallback.clear();
    const db = await this.open();
    if (!db) return;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(AUDIO_STORE_NAME, 'readwrite');
        tx.objectStore(AUDIO_STORE_NAME).clear();
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch (_) {
        resolve();
      }
    });
  }
};

// ============================================================================
// 4. ANALYTICS & CALCULATION ENGINE (100% REAL DATA — ZERO FABRICATION)
// ============================================================================

function getCurrentLearningDay() {
  const diff = diffDaysISO(state.settings.startDate, todayISO()) + 1;
  return {
    rawDay: diff,
    clampedDay: clamp(diff, 1, TOTAL_JOURNEY_DAYS),
    started: diff >= 1,
    completed: diff > TOTAL_JOURNEY_DAYS
  };
}

function getDailySummary(dateISO) {
  const rec = state.dailyChecklists[dateISO];
  if (!rec) {
    return {
      date: dateISO,
      completedCount: 0,
      totalActivities: ACTIVITY_DEFS.length,
      completionPct: 0,
      actualMinutes: 0,
      targetMinutes: state.settings.dailyTargetMin || 45,
      hasActivity: false
    };
  }
  let completedCount = 0;
  let actualMinutes = 0;
  ACTIVITY_DEFS.forEach(def => {
    const a = rec.activities && rec.activities[def.id];
    if (a) {
      if (a.completed) completedCount++;
      actualMinutes += numVal(a.actualMinutes, 0);
    }
  });
  const completionPct = Math.round((completedCount / ACTIVITY_DEFS.length) * 100);
  return {
    date: dateISO,
    completedCount,
    totalActivities: ACTIVITY_DEFS.length,
    completionPct,
    actualMinutes: Math.round(actualMinutes * 10) / 10,
    targetMinutes: state.settings.dailyTargetMin || 45,
    hasActivity: completedCount > 0 || actualMinutes > 0
  };
}

function isDayPracticed(dateISO) {
  if (isFutureDate(dateISO)) return false;
  return getDailySummary(dateISO).hasActivity;
}

function calculateStreak() {
  const today = todayISO();
  let streak = 0;
  let cursor = today;

  // If today hasn't been practiced yet, allow streak to count up to yesterday
  if (!isDayPracticed(cursor)) {
    cursor = addDaysISO(cursor, -1);
  }

  for (let i = 0; i < 400; i++) {
    if (isDayPracticed(cursor)) {
      streak++;
      cursor = addDaysISO(cursor, -1);
    } else {
      break;
    }
  }
  return streak;
}

function getTotalPracticeMinutes() {
  let total = 0;
  Object.values(state.dailyChecklists).forEach(rec => {
    if (!rec || !rec.activities) return;
    ACTIVITY_DEFS.forEach(def => {
      total += numVal(rec.activities[def.id]?.actualMinutes, 0);
    });
  });
  return Math.round(total);
}

function getWeeklyStats(weekStartISO) {
  const dates = getWeekDates(weekStartISO);
  const dateSet = new Set(dates);
  const weekRec = getWeekRecord(weekStartISO);
  const goals = state.settings.weeklyGoals;

  let practiceDays = 0;
  let totalMinutes = 0;
  let totalCompletedActivities = 0;
  let shadowingChecklistDays = 0;

  const dailyBreakdown = dates.map(iso => {
    const s = getDailySummary(iso);
    if (!isFutureDate(iso) && s.hasActivity) practiceDays++;
    totalMinutes += s.actualMinutes;
    totalCompletedActivities += s.completedCount;
    const rec = state.dailyChecklists[iso];
    if (rec && rec.activities?.shadowing?.completed) shadowingChecklistDays++;
    return {
      date: iso,
      label: parseLocalISO(iso).toLocaleDateString(undefined, { weekday: 'short' }),
      minutes: s.actualMinutes,
      completedCount: s.completedCount,
      completionPct: s.completionPct
    };
  });

  const speakingSessions = state.speakingSessions.filter(s => dateSet.has(s.date));
  const shadowingLogs = state.shadowingLogs.filter(s => dateSet.has(s.date));
  const shadowingTotal = Math.max(shadowingChecklistDays, shadowingLogs.length);
  const communications = state.communications.filter(c => dateSet.has(c.date));
  const conversationCount = communications.filter(c =>
    ['Conversations with classmates', 'Discussions with professors', 'Group discussions', 'Mock interviews'].includes(c.type)
  ).length;
  const techExplanations = communications.filter(c => c.type === 'Explaining technical concepts').length +
    speakingSessions.filter(s => s.mode === 'technical' || s.category === 'Technology and CSE').length;
  const presentations = state.presentations.filter(p => dateSet.has(p.date));
  const vocabLearned = state.vocabulary.filter(v => dateSet.has(v.dateLearned)).length;
  const recordingsReviewed = speakingSessions.filter(s => s.recordingReviewed).length +
    numVal(weekRec.manualReviews?.recordingsReviewed, 0);
  const mistakeReviews = numVal(weekRec.manualReviews?.mistakeReviews, 0);

  // Weekly goal completion rate
  const ratios = [
    goals.practiceDays > 0 ? Math.min(1, practiceDays / goals.practiceDays) : 1,
    goals.speakingSessions > 0 ? Math.min(1, speakingSessions.length / goals.speakingSessions) : 1,
    goals.shadowingSessions > 0 ? Math.min(1, shadowingTotal / goals.shadowingSessions) : 1,
    goals.conversations > 0 ? Math.min(1, conversationCount / goals.conversations) : 1,
    goals.techExplanations > 0 ? Math.min(1, techExplanations / goals.techExplanations) : 1,
    goals.presentations > 0 ? Math.min(1, presentations.length / goals.presentations) : 1,
    goals.recordingsReviewed > 0 ? Math.min(1, recordingsReviewed / goals.recordingsReviewed) : 1,
    goals.mistakeReviews > 0 ? Math.min(1, mistakeReviews / goals.mistakeReviews) : 1
  ];
  const weeklyGoalPct = Math.round(avg(ratios) * 100);
  const checklistPct = Math.round((totalCompletedActivities / (7 * ACTIVITY_DEFS.length)) * 100);

  // Strongest & weakest activity this week
  const actCounts = ACTIVITY_DEFS.map(def => {
    let count = 0;
    let mins = 0;
    dates.forEach(iso => {
      const a = state.dailyChecklists[iso]?.activities?.[def.id];
      if (a?.completed) count++;
      mins += numVal(a?.actualMinutes, 0);
    });
    return { id: def.id, title: def.title, count, mins };
  });
  const anyAct = actCounts.some(a => a.count > 0 || a.mins > 0);
  const sortedAct = [...actCounts].sort((a, b) => (b.count - a.count) || (b.mins - a.mins));
  const strongestSkill = anyAct ? sortedAct[0].title : null;
  const weakestSkill = anyAct ? sortedAct[sortedAct.length - 1].title : null;

  return {
    weekStartISO,
    dates,
    dailyBreakdown,
    practiceDays,
    totalMinutes: Math.round(totalMinutes),
    totalHours: Math.round((totalMinutes / 60) * 10) / 10,
    checklistPct,
    weeklyGoalPct,
    speakingCount: speakingSessions.length,
    shadowingCount: shadowingTotal,
    conversationCount,
    techExplanations,
    presentationsCount: presentations.length,
    vocabLearned,
    recordingsReviewed,
    mistakeReviews,
    strongestSkill,
    weakestSkill,
    actCounts
  };
}

function getMonthlyStats(monthKey) {
  const dates = getMonthDates(monthKey);
  const dateSet = new Set(dates);
  let practiceDays = 0;
  let totalMinutes = 0;
  let completionSum = 0;
  let elapsedDays = 0;

  const actCounts = ACTIVITY_DEFS.map(def => ({ id: def.id, title: def.title, count: 0, mins: 0 }));

  dates.forEach(iso => {
    const s = getDailySummary(iso);
    if (!isFutureDate(iso)) {
      elapsedDays++;
      completionSum += s.completionPct;
      if (s.hasActivity) practiceDays++;
    }
    totalMinutes += s.actualMinutes;
    const rec = state.dailyChecklists[iso];
    if (rec && rec.activities) {
      actCounts.forEach(ac => {
        const a = rec.activities[ac.id];
        if (a?.completed) ac.count++;
        ac.mins += numVal(a?.actualMinutes, 0);
      });
    }
  });

  const speakingCount = state.speakingSessions.filter(s => dateSet.has(s.date)).length;
  const conversationsCount = state.communications.filter(c => dateSet.has(c.date)).length;
  const presentationsCount = state.presentations.filter(p => dateSet.has(p.date)).length;
  const vocabCount = state.vocabulary.filter(v => dateSet.has(v.dateLearned)).length;
  const avgDailyCompletion = elapsedDays > 0 ? Math.round(completionSum / elapsedDays) : 0;

  const anyAct = actCounts.some(a => a.count > 0 || a.mins > 0);
  const sortedAct = [...actCounts].sort((a, b) => (b.count - a.count) || (b.mins - a.mins));

  return {
    monthKey,
    practiceDays,
    totalMinutes: Math.round(totalMinutes),
    totalHours: Math.round((totalMinutes / 60) * 10) / 10,
    speakingCount,
    conversationsCount,
    presentationsCount,
    vocabCount,
    avgDailyCompletion,
    bestSkill: anyAct ? sortedAct[0].title : null,
    leastSkill: anyAct ? sortedAct[sortedAct.length - 1].title : null,
    actCounts
  };
}

function getDueVocabCount() {
  const today = todayISO();
  return state.vocabulary.filter(v => v.status !== 'Comfortable' || (v.nextReview && v.nextReview <= today))
    .filter(v => !v.nextReview || v.nextReview <= today).length;
}

function getDailyTopic(offset = 0) {
  const allTopics = Object.entries(SPEAKING_TOPICS).flatMap(([cat, list]) =>
    list.map(topic => ({ category: cat, topic }))
  );
  const dayNum = getCurrentLearningDay().clampedDay;
  const idx = (dayNum * 7 + offset + (state.settings.lastTopicShuffleOffset || 0)) % allTopics.length;
  return allTopics[idx];
}

function getLeastPracticedActivity() {
  const last7 = Array.from({ length: 7 }, (_, i) => addDaysISO(todayISO(), -i));
  const counts = ACTIVITY_DEFS.map(def => {
    let completed = 0;
    let mins = 0;
    last7.forEach(iso => {
      const a = state.dailyChecklists[iso]?.activities?.[def.id];
      if (a?.completed) completed++;
      mins += numVal(a?.actualMinutes, 0);
    });
    return { def, completed, mins };
  });
  const any = counts.some(c => c.completed > 0 || c.mins > 0);
  if (!any) return { def: ACTIVITY_DEFS[2], hasData: false }; // Default focus: Speaking
  counts.sort((a, b) => (a.completed - b.completed) || (a.mins - b.mins));
  return { def: counts[0].def, hasData: true };
}

function getWindowMetrics(startDay, endDay) {
  const startISO = addDaysISO(state.settings.startDate, startDay - 1);
  const endISO = addDaysISO(state.settings.startDate, endDay - 1);
  const inWindow = (iso) => iso >= startISO && iso <= endISO;

  const speaking = state.speakingSessions.filter(s => inWindow(s.date));
  const listening = state.listeningLogs.filter(l => inWindow(l.date));
  const presentations = state.presentations.filter(p => inWindow(p.date));

  const durations = speaking.map(s => numVal(s.durationMin, 0)).filter(n => n > 0);
  const fillersPerMin = speaking
    .filter(s => numVal(s.durationMin, 0) > 0)
    .map(s => numVal(s.fillers, 0) / numVal(s.durationMin, 1));
  const pauses = speaking.map(s => numVal(s.pauses, NaN)).filter(Number.isFinite);
  const fluency = speaking.map(s => numVal(s.fluency, NaN)).filter(Number.isFinite);
  const confidence = speaking.map(s => numVal(s.confidence, NaN)).filter(Number.isFinite);

  // Include daily checklist listening ratings too
  const listenRatings = listening.map(l => numVal(l.understanding, NaN)).filter(Number.isFinite);
  Object.values(state.dailyChecklists).forEach(rec => {
    if (inWindow(rec.date)) {
      const r = numVal(rec.activities?.listening?.details?.understanding, NaN);
      if (Number.isFinite(r) && r > 0) listenRatings.push(r);
    }
  });

  const presScores = presentations.map(p => {
    const c = numVal(p.confidence, NaN);
    const cl = numVal(p.clarity, NaN);
    const vals = [c, cl].filter(Number.isFinite);
    return vals.length ? avg(vals) : NaN;
  }).filter(Number.isFinite);

  return {
    speakingDuration: avg(durations),
    fillersPerMin: avg(fillersPerMin),
    pauses: avg(pauses),
    fluency: avg(fluency),
    confidence: avg(confidence),
    listening: avg(listenRatings),
    presentation: avg(presScores),
    count: speaking.length + listening.length + presentations.length
  };
}

function getLatestMonthlyAssessment() {
  if (!state.monthlyAssessments.length) return null;
  const sorted = [...state.monthlyAssessments].sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  return sorted[0];
}

// ============================================================================
// 5. UI STATE & CHART MANAGER
// ============================================================================

const ui = {
  currentView: 'dashboard',
  selectedDate: todayISO(),
  selectedWeekStart: getWeekStartISO(todayISO()),
  selectedMonth: getMonthKey(todayISO()),
  expandedActivities: new Set(['listening']),
  speakingModeId: '1-min',
  generatedTopic: null,
  presentationTab: 'presentations',
  lsTab: 'listening',
  vgTab: 'vocabulary',
  editingSpeakingId: null,
  editingPresentationId: null,
  editingCommId: null,
  editingListeningId: null,
  editingShadowingId: null,
  editingVocabId: null,
  editingMistakeId: null,
  editingJournalId: null,
  flashcardRevealed: false,
  flashcardIndex: 0
};

const chartInstances = {};

function destroyCharts() {
  Object.keys(chartInstances).forEach(k => {
    try { chartInstances[k].destroy(); } catch (_) { /* ignore */ }
    delete chartInstances[k];
  });
}

function getThemeColors() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const style = getComputedStyle(document.documentElement);
  return {
    accent: style.getPropertyValue('--accent').trim() || '#4f46e5',
    success: '#10b981',
    warning: '#f59e0b',
    danger: '#ef4444',
    info: '#0ea5e9',
    text: isDark ? '#cbd5e1' : '#475569',
    muted: isDark ? '#94a3b8' : '#64748b',
    grid: isDark ? 'rgba(148, 163, 184, 0.14)' : 'rgba(15, 23, 42, 0.06)'
  };
}

function renderChart(canvasId, config) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  if (typeof window.Chart === 'undefined') {
    const parent = canvas.parentElement;
    if (parent) {
      parent.innerHTML = `<div class="empty-state" style="height:100%;padding:16px;"><p class="text-sm">Charts require Chart.js CDN (offline mode detected). All data and tables remain fully available.</p></div>`;
    }
    return;
  }
  if (chartInstances[canvasId]) {
    chartInstances[canvasId].destroy();
  }
  chartInstances[canvasId] = new Chart(canvas.getContext('2d'), config);
}

// ============================================================================
// 6. TOASTS, MODALS & THEME
// ============================================================================

function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const el = document.createElement('div');
  el.className = `toast toast-${type}`;
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transition = 'opacity 200ms ease';
    setTimeout(() => el.remove(), 220);
  }, 3000);
}

function openModal({ title, bodyHtml, footerHtml = '', size = '' }) {
  const overlay = document.getElementById('modal-overlay');
  const dialog = document.getElementById('modal-dialog');
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-body').innerHTML = bodyHtml;
  const footer = document.getElementById('modal-footer');
  if (footerHtml) {
    footer.innerHTML = footerHtml;
    footer.classList.remove('hidden');
  } else {
    footer.innerHTML = '';
    footer.classList.add('hidden');
  }
  dialog.className = `modal-dialog ${size}`;
  overlay.classList.remove('hidden');
  hydrateStaticIcons(overlay);
}

function closeModal() {
  document.getElementById('modal-overlay').classList.add('hidden');
}

function applyTheme() {
  const theme = state.settings.theme === 'dark' ? 'dark' : 'light';
  const accent = ['indigo', 'blue', 'emerald'].includes(state.settings.accent) ? state.settings.accent : 'indigo';
  document.documentElement.setAttribute('data-theme', theme);
  document.documentElement.setAttribute('data-accent', accent);
  const toggleBtn = document.getElementById('theme-toggle-btn');
  if (toggleBtn) {
    toggleBtn.innerHTML = icon(theme === 'dark' ? 'sun' : 'moon');
    toggleBtn.setAttribute('title', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  }
}

// ============================================================================
// 7. TIMERS & BROWSER VOICE RECORDER
// ============================================================================

const ActivityTimers = {
  intervals: {},
  seconds: {},

  toggle(activityId, defaultMin) {
    if (this.intervals[activityId]) {
      this.pause(activityId);
      return;
    }
    if (this.seconds[activityId] === undefined) {
      this.seconds[activityId] = 0;
    }
    this.intervals[activityId] = setInterval(() => {
      this.seconds[activityId]++;
      const el = document.getElementById(`timer-display-${activityId}`);
      if (el) el.textContent = formatTimer(this.seconds[activityId]);
    }, 1000);
    const btn = document.getElementById(`timer-btn-${activityId}`);
    if (btn) btn.innerHTML = `${icon('pause')}<span>Pause</span>`;
  },

  pause(activityId) {
    if (this.intervals[activityId]) {
      clearInterval(this.intervals[activityId]);
      delete this.intervals[activityId];
    }
    const btn = document.getElementById(`timer-btn-${activityId}`);
    if (btn) btn.innerHTML = `${icon('play')}<span>Start</span>`;
  },

  reset(activityId) {
    this.pause(activityId);
    this.seconds[activityId] = 0;
    const el = document.getElementById(`timer-display-${activityId}`);
    if (el) el.textContent = '00:00';
  },

  applyToInput(activityId) {
    const secs = this.seconds[activityId] || 0;
    const mins = Math.max(1, Math.round((secs / 60) * 10) / 10);
    if (secs === 0) {
      showToast('Start the timer first before logging elapsed time.', 'warning');
      return;
    }
    const rec = getDailyRecord(ui.selectedDate, true);
    rec.activities[activityId].actualMinutes = mins;
    saveState();
    const input = document.getElementById(`act-mins-${activityId}`);
    if (input) input.value = mins;
    showToast(`Logged ${mins} min for ${ACTIVITY_DEFS.find(a => a.id === activityId)?.title || 'activity'}.`, 'success');
    updateDailyHeaderMetrics();
  }
};

const SpeakingTimer = {
  interval: null,
  stageIndex: 0,
  remaining: 60,
  running: false,

  reset() {
    this.stop();
    const mode = SPEAKING_MODES.find(m => m.id === ui.speakingModeId) || SPEAKING_MODES[0];
    this.stageIndex = 0;
    this.remaining = mode.durations[0];
    this.updateDOM();
  },

  toggle() {
    if (this.running) {
      this.stop();
    } else {
      this.running = true;
      const mode = SPEAKING_MODES.find(m => m.id === ui.speakingModeId) || SPEAKING_MODES[0];
      if (this.remaining <= 0) {
        this.stageIndex = 0;
        this.remaining = mode.durations[0];
      }
      this.interval = setInterval(() => {
        this.remaining--;
        if (this.remaining <= 0) {
          if (this.stageIndex < mode.durations.length - 1) {
            this.stageIndex++;
            this.remaining = mode.durations[this.stageIndex];
            showToast(`Round ${this.stageIndex + 1}: Speak faster now (${Math.round(this.remaining / 60)} min)!`, 'info');
          } else {
            this.remaining = 0;
            this.stop();
            showToast('Speaking timer finished! Great job.', 'success');
          }
        }
        this.updateDOM();
      }, 1000);
      this.updateDOM();
    }
  },

  stop() {
    if (this.interval) clearInterval(this.interval);
    this.interval = null;
    this.running = false;
    this.updateDOM();
  },

  updateDOM() {
    const mode = SPEAKING_MODES.find(m => m.id === ui.speakingModeId) || SPEAKING_MODES[0];
    const disp = document.getElementById('spk-timer-display');
    const stage = document.getElementById('spk-timer-stage');
    const btn = document.getElementById('spk-timer-toggle');
    if (disp) disp.textContent = formatTimer(this.remaining);
    if (stage) {
      stage.textContent = mode.durations.length > 1
        ? `Round ${this.stageIndex + 1} of ${mode.durations.length} (${Math.round(mode.durations[this.stageIndex] / 60)} min)`
        : `${mode.name}`;
    }
    if (btn) btn.innerHTML = this.running ? `${icon('pause')}<span>Pause</span>` : `${icon('play')}<span>Start Timer</span>`;
  }
};

const VoiceRecorder = {
  mediaRecorder: null,
  chunks: [],
  stream: null,
  recording: false,
  pendingBlob: null,
  pendingName: '',
  pendingUrl: '',
  elapsed: 0,
  elapsedInterval: null,

  async start() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      showToast('Voice recording is not supported in this browser. You can upload an audio file instead.', 'warning');
      return;
    }
    try {
      this.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      this.chunks = [];
      this.mediaRecorder = new MediaRecorder(this.stream);
      this.mediaRecorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) this.chunks.push(e.data);
      };
      this.mediaRecorder.onstop = () => {
        const mimeType = this.mediaRecorder.mimeType || 'audio/webm';
        this.pendingBlob = new Blob(this.chunks, { type: mimeType });
        this.pendingName = `speaking-${todayISO()}-${Date.now()}.webm`;
        if (this.pendingUrl) URL.revokeObjectURL(this.pendingUrl);
        this.pendingUrl = URL.createObjectURL(this.pendingBlob);
        this.stream.getTracks().forEach(t => t.stop());
        this.stream = null;
        this.updateUI();
        showToast('Recording captured! Submit the session form to save it locally.', 'success');
      };
      this.mediaRecorder.start();
      this.recording = true;
      this.elapsed = 0;
      this.elapsedInterval = setInterval(() => {
        this.elapsed++;
        const el = document.getElementById('rec-elapsed');
        if (el) el.textContent = formatTimer(this.elapsed);
      }, 1000);
      this.updateUI();
    } catch (err) {
      showToast('Microphone permission denied or unavailable.', 'error');
    }
  },

  stop() {
    if (this.mediaRecorder && this.recording) {
      this.mediaRecorder.stop();
      this.recording = false;
      clearInterval(this.elapsedInterval);
      this.updateUI();
    }
  },

  clearPending() {
    if (this.pendingUrl) URL.revokeObjectURL(this.pendingUrl);
    this.pendingBlob = null;
    this.pendingName = '';
    this.pendingUrl = '';
    this.elapsed = 0;
    this.updateUI();
  },

  updateUI() {
    const status = document.getElementById('rec-status');
    const startBtn = document.getElementById('rec-start-btn');
    const stopBtn = document.getElementById('rec-stop-btn');
    const preview = document.getElementById('rec-preview');
    const durInput = document.getElementById('spk-duration');
    if (status) {
      status.innerHTML = this.recording
        ? `<span class="rec-dot"></span> Recording... <span id="rec-elapsed" class="tabular fw-600">${formatTimer(this.elapsed)}</span>`
        : this.pendingBlob
          ? `Ready to attach: <strong>${esc(this.pendingName)}</strong>`
          : 'Ready to record directly in your browser (stored locally).';
    }
    if (startBtn) startBtn.classList.toggle('hidden', this.recording);
    if (stopBtn) stopBtn.classList.toggle('hidden', !this.recording);
    if (preview) {
      if (this.pendingUrl && !this.recording) {
        preview.innerHTML = `<audio controls class="audio-player" src="${this.pendingUrl}"></audio>`;
        if (durInput && this.elapsed > 0 && !durInput.value) {
          durInput.value = Math.max(0.5, Math.round((this.elapsed / 60) * 10) / 10);
        }
      } else {
        preview.innerHTML = '';
      }
    }
  }
};

// ============================================================================
// 8. CHROME UPDATES & ROUTER
// ============================================================================

function updateChromeStats() {
  const day = getCurrentLearningDay();
  const todaySum = getDailySummary(todayISO());
  const streak = calculateStreak();
  const pct = Math.round((day.clampedDay / TOTAL_JOURNEY_DAYS) * 100);
  const dueVocab = getDueVocabCount();

  const elDay = document.getElementById('sidebar-day-label');
  const elPct = document.getElementById('sidebar-pct-label');
  const elFill = document.getElementById('sidebar-progress-fill');
  const elStreak = document.getElementById('sidebar-streak-label');
  const elDailyBadge = document.getElementById('nav-daily-badge');
  const elVocabBadge = document.getElementById('nav-vocab-badge');
  const elDateText = document.getElementById('topbar-date-text');
  const elAvatar = document.getElementById('topbar-avatar-initials');

  if (elDay) elDay.textContent = `Day ${day.clampedDay} of 90`;
  if (elPct) elPct.textContent = `${pct}%`;
  if (elFill) elFill.style.width = `${pct}%`;
  if (elStreak) elStreak.textContent = `${streak} day${streak === 1 ? '' : 's'} streak`;
  if (elDailyBadge) elDailyBadge.textContent = `${todaySum.completedCount}/6`;
  if (elVocabBadge) {
    elVocabBadge.textContent = String(dueVocab);
    elVocabBadge.classList.toggle('hidden', dueVocab === 0);
  }
  if (elDateText) elDateText.textContent = formatShortDate(todayISO());
  if (elAvatar) elAvatar.textContent = getInitials(state.settings.userName);
}

function navigate(viewId, opts = {}) {
  const target = NAV_ITEMS.find(n => n.id === viewId) || NAV_ITEMS[0];
  ui.currentView = target.id;
  if (opts.date) ui.selectedDate = opts.date;
  if (opts.weekStart) ui.selectedWeekStart = opts.weekStart;

  if (window.location.hash !== `#${target.id}`) {
    history.replaceState(null, '', `#${target.id}`);
  }

  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.nav === target.id);
  });

  const titleEl = document.getElementById('topbar-title');
  if (titleEl) titleEl.textContent = target.title;

  // Close mobile sidebar
  document.getElementById('app-shell').classList.remove('mobile-nav-open');

  renderCurrentView();
  const main = document.getElementById('main-content');
  if (main) main.scrollTop = 0;
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function renderCurrentView() {
  destroyCharts();
  updateChromeStats();
  const main = document.getElementById('main-content');
  if (!main) return;

  switch (ui.currentView) {
    case 'dashboard': renderDashboard(main); break;
    case 'daily-checklist': renderDailyChecklist(main); break;
    case 'weekly-progress': renderWeeklyProgress(main); break;
    case 'monthly-review': renderMonthlyReview(main); break;
    case 'roadmap': renderRoadmap(main); break;
    case 'speaking': renderSpeakingLab(main); break;
    case 'presentation': renderPresentationPage(main); break;
    case 'listening-shadowing': renderListeningShadowingPage(main); break;
    case 'vocabulary-grammar': renderVocabGrammarPage(main); break;
    case 'analytics': renderAnalyticsPage(main); break;
    case 'journal': renderJournalPage(main); break;
    case 'settings': renderSettingsPage(main); break;
    default: renderDashboard(main);
  }
}

// Helper for reusable empty states
function emptyStateHtml(iconName, title, text, ctaHtml = '') {
  return `
    <div class="empty-state">
      <div class="empty-state-icon">${icon(iconName)}</div>
      <h4>${esc(title)}</h4>
      <p>${esc(text)}</p>
      ${ctaHtml ? `<div class="mt-2">${ctaHtml}</div>` : ''}
    </div>
  `;
}

// Helper for rating badge
function ratingBadge(val) {
  const n = numVal(val, 0);
  const cls = n >= 8 ? 'badge-success' : n >= 5 ? 'badge-accent' : 'badge-warning';
  return `<span class="badge ${cls}">${n}/10</span>`;
}

// ============================================================================
// 9. PAGE RENDERER 1: DASHBOARD
// ============================================================================

function renderDashboard(root) {
  const today = todayISO();
  const dayInfo = getCurrentLearningDay();
  const todaySum = getDailySummary(today);
  const todayRec = getDailyRecord(today);
  const totalMinutes = getTotalPracticeMinutes();
  const streak = calculateStreak();
  const weekStats = getWeeklyStats(getWeekStartISO(today));
  const journeyPct = Math.round((dayInfo.clampedDay / TOTAL_JOURNEY_DAYS) * 100);
  const remainingMin = Math.max(0, todaySum.targetMinutes - todaySum.actualMinutes);
  const focus = getLeastPracticedActivity();
  const dailyTopic = getDailyTopic();

  const currentPhase = ROADMAP_PHASES.find(p => dayInfo.clampedDay >= p.days[0] && dayInfo.clampedDay <= p.days[1]) || ROADMAP_PHASES[0];

  root.innerHTML = `
    <div class="greeting-banner">
      <div>
        <h2>Good Morning! Ready to improve your English today?</h2>
        <div class="greeting-meta">
          <span class="badge badge-accent">${icon('milestone')} Day ${dayInfo.clampedDay} of 90</span>
          <span class="badge badge-neutral">${esc(currentPhase.name)}</span>
          <span>${esc(formatReadableDate(today))}</span>
        </div>
      </div>
      <div class="flex gap-2 flex-wrap">
        <button type="button" class="btn btn-secondary" data-action="go-speaking">${icon('mic')} Log Speaking</button>
        <button type="button" class="btn btn-primary" data-action="go-daily">${icon('check-square')} Open Daily Checklist</button>
      </div>
    </div>

    <div class="grid grid-6">
      <div class="kpi-card">
        <div class="kpi-top">
          <span class="kpi-label">Current Day</span>
          <div class="kpi-icon">${icon('calendar')}</div>
        </div>
        <div class="kpi-value">Day ${dayInfo.clampedDay}</div>
        <div class="kpi-sub">of ${TOTAL_JOURNEY_DAYS} days</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-top">
          <span class="kpi-label">Journey Progress</span>
          <div class="kpi-icon blue">${icon('trending-up')}</div>
        </div>
        <div class="kpi-value">${journeyPct}%</div>
        <div class="kpi-sub">${Object.values(state.roadmapMilestones).filter(m => m.completed).length}/12 milestones</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-top">
          <span class="kpi-label">Total Practice</span>
          <div class="kpi-icon green">${icon('clock')}</div>
        </div>
        <div class="kpi-value">${totalMinutes} min</div>
        <div class="kpi-sub">${(totalMinutes / 60).toFixed(1)} hours logged</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-top">
          <span class="kpi-label">Learning Streak</span>
          <div class="kpi-icon amber">${icon('flame')}</div>
        </div>
        <div class="kpi-value">${streak} ${streak === 1 ? 'day' : 'days'}</div>
        <div class="kpi-sub">${streak > 0 ? 'Keep going today!' : 'Start your streak today'}</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-top">
          <span class="kpi-label">Speaking Sessions</span>
          <div class="kpi-icon">${icon('mic')}</div>
        </div>
        <div class="kpi-value">${state.speakingSessions.length}</div>
        <div class="kpi-sub">${weekStats.speakingCount} this week</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-top">
          <span class="kpi-label">Weekly Goals</span>
          <div class="kpi-icon green">${icon('target')}</div>
        </div>
        <div class="kpi-value">${weekStats.weeklyGoalPct}%</div>
        <div class="kpi-sub">${weekStats.practiceDays}/${state.settings.weeklyGoals.practiceDays} days active</div>
      </div>
    </div>

    <div class="grid grid-main-aside section-gap">
      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">${icon('check-square')} Today's Progress</h3>
            <p class="card-subtitle">${todaySum.completedCount} of 6 activities completed • ${todaySum.actualMinutes} / ${todaySum.targetMinutes} min (${remainingMin} min remaining)</p>
          </div>
          <span class="badge ${todaySum.completionPct === 100 ? 'badge-success' : 'badge-accent'} tabular">${todaySum.completionPct}%</span>
        </div>
        <div class="progress-bar progress-bar-lg mb-4">
          <div class="progress-fill ${todaySum.completionPct === 100 ? 'green' : ''}" style="width:${todaySum.completionPct}%"></div>
        </div>
        <div class="activity-mini-list">
          ${ACTIVITY_DEFS.map(def => {
            const act = todayRec.activities[def.id] || {};
            const done = !!act.completed;
            const mins = numVal(act.actualMinutes, 0);
            return `
              <div class="activity-mini-row ${done ? 'completed' : ''}">
                <button type="button" class="check-btn ${done ? 'checked' : ''}" data-action="dash-toggle-activity" data-act-id="${def.id}" aria-label="Toggle ${esc(def.title)}">
                  ${done ? icon('check') : ''}
                </button>
                <div>
                  <div class="activity-mini-name">${esc(def.title)}</div>
                  <div class="activity-mini-desc hide-sm">${esc(def.objective.slice(0, 62))}${def.objective.length > 62 ? '…' : ''}</div>
                </div>
                <div class="text-sm text-muted tabular hide-sm">Target: ${def.target}m</div>
                <div class="tabular hide-sm">
                  <input type="number" min="0" max="240" step="0.5" class="input input-sm" value="${mins || ''}" placeholder="${def.target} min" data-action="dash-act-mins" data-act-id="${def.id}" aria-label="${esc(def.title)} actual minutes">
                </div>
                <div>
                  <span class="badge ${done ? 'badge-success' : 'badge-neutral'}">${done ? 'Done' : 'Pending'}</span>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <div class="flex-col gap-4">
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">${icon('sparkles')} Today's Focus</h3>
            <button type="button" class="btn btn-ghost btn-xs" data-action="shuffle-daily-topic">${icon('shuffle')} New Topic</button>
          </div>
          <div class="focus-item">
            <div class="focus-label">Priority Skill</div>
            <div class="focus-value">${esc(focus.def.title)}</div>
            <div class="text-xs text-muted mt-1">${focus.hasData ? 'Least practiced over the last 7 days.' : 'Start with clear speaking from Day 1.'}</div>
          </div>
          <div class="focus-item">
            <div class="focus-label">Recommended Exercise</div>
            <div class="text-sm">${esc(focus.def.exercises[0])}</div>
          </div>
          <div class="focus-item">
            <div class="focus-label">Speaking Topic of the Day • ${esc(dailyTopic.category)}</div>
            <div class="focus-value">${esc(dailyTopic.topic)}</div>
            <button type="button" class="btn btn-secondary btn-xs mt-2" data-action="practice-daily-topic" data-topic="${esc(dailyTopic.topic)}" data-category="${esc(dailyTopic.category)}">${icon('mic')} Practice in Lab</button>
          </div>
          <div class="focus-item">
            <div class="focus-label">Personal Improvement Target</div>
            <input type="text" class="input input-sm mt-1" id="dash-personal-target" value="${esc(state.settings.personalTarget)}" placeholder="e.g., Reduce 'um' and pause cleanly for 1 second">
          </div>
        </div>
      </div>
    </div>

    <div class="grid grid-2 section-gap">
      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Weekly Practice Time</h3>
            <p class="card-subtitle">Actual minutes logged Mon–Sun vs ${state.settings.dailyTargetMin} min target</p>
          </div>
          <span class="badge badge-neutral tabular">${weekStats.totalMinutes} min</span>
        </div>
        <div class="chart-box"><canvas id="chart-dash-weekly"></canvas></div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Daily Consistency (Last 14 Days)</h3>
            <p class="card-subtitle">Daily checklist completion percentage</p>
          </div>
        </div>
        <div class="chart-box"><canvas id="chart-dash-consistency"></canvas></div>
      </div>
    </div>

    <div class="grid grid-3 section-gap">
      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Skill-wise Progress</h3>
            <p class="card-subtitle">${getLatestMonthlyAssessment() ? 'Latest self-assessment (1–10)' : 'Weekly checklist distribution'}</p>
          </div>
        </div>
        <div class="chart-box chart-box-sm"><canvas id="chart-dash-skills"></canvas></div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Speaking Sessions Trend</h3>
            <p class="card-subtitle">Sessions logged per week (last 6 weeks)</p>
          </div>
        </div>
        <div class="chart-box chart-box-sm"><canvas id="chart-dash-speaking"></canvas></div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">90-Day Journey Progress</h3>
            <p class="card-subtitle">Practiced vs remaining days</p>
          </div>
        </div>
        <div class="chart-box chart-box-sm"><canvas id="chart-dash-journey"></canvas></div>
      </div>
    </div>
  `;

  initDashboardCharts(weekStats);
}

function initDashboardCharts(weekStats) {
  const c = getThemeColors();

  // 1. Weekly Practice Time
  renderChart('chart-dash-weekly', {
    type: 'bar',
    data: {
      labels: weekStats.dailyBreakdown.map(d => d.label),
      datasets: [
        {
          label: 'Minutes Practiced',
          data: weekStats.dailyBreakdown.map(d => d.minutes),
          backgroundColor: c.accent,
          borderRadius: 6,
          maxBarThickness: 36
        },
        {
          label: 'Daily Target',
          data: weekStats.dailyBreakdown.map(() => state.settings.dailyTargetMin || 45),
          type: 'line',
          borderColor: c.muted,
          borderDash: [5, 5],
          borderWidth: 1.5,
          pointRadius: 0,
          fill: false
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { labels: { color: c.text, boxWidth: 12 } } },
      scales: {
        x: { grid: { display: false }, ticks: { color: c.muted } },
        y: { beginAtZero: true, grid: { color: c.grid }, ticks: { color: c.muted } }
      }
    }
  });

  // 2. Daily Consistency (last 14 days)
  const last14 = Array.from({ length: 14 }, (_, i) => addDaysISO(todayISO(), -(13 - i)));
  renderChart('chart-dash-consistency', {
    type: 'line',
    data: {
      labels: last14.map(d => formatShortDate(d)),
      datasets: [{
        label: 'Completion %',
        data: last14.map(d => getDailySummary(d).completionPct),
        borderColor: c.success,
        backgroundColor: 'rgba(16,185,129,0.12)',
        fill: true,
        tension: 0.3,
        pointRadius: 3
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { display: false }, ticks: { color: c.muted, maxRotation: 45 } },
        y: { beginAtZero: true, max: 100, grid: { color: c.grid }, ticks: { color: c.muted, callback: v => `${v}%` } }
      }
    }
  });

  // 3. Skill-wise progress
  const latestAssess = getLatestMonthlyAssessment();
  const skillLabels = latestAssess ? SKILL_LIST.map(s => s.split(' ')[0]) : weekStats.actCounts.map(a => a.title.split(' ')[0]);
  const skillVals = latestAssess ? SKILL_LIST.map(s => numVal(latestAssess.ratings[s], 0)) : weekStats.actCounts.map(a => a.count);
  renderChart('chart-dash-skills', {
    type: 'bar',
    data: {
      labels: skillLabels,
      datasets: [{
        label: latestAssess ? 'Rating (1–10)' : 'Days Completed',
        data: skillVals,
        backgroundColor: c.accent,
        borderRadius: 4
      }]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { beginAtZero: true, max: latestAssess ? 10 : 7, grid: { color: c.grid }, ticks: { color: c.muted } },
        y: { grid: { display: false }, ticks: { color: c.text, font: { size: 11 } } }
      }
    }
  });

  // 4. Speaking sessions trend (6 weeks)
  const curWeek = getWeekStartISO(todayISO());
  const weeks = Array.from({ length: 6 }, (_, i) => addDaysISO(curWeek, -(5 - i) * 7));
  renderChart('chart-dash-speaking', {
    type: 'bar',
    data: {
      labels: weeks.map(w => formatShortDate(w)),
      datasets: [{
        label: 'Speaking Sessions',
        data: weeks.map(w => {
          const set = new Set(getWeekDates(w));
          return state.speakingSessions.filter(s => set.has(s.date)).length;
        }),
        backgroundColor: c.info,
        borderRadius: 5,
        maxBarThickness: 28
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { display: false }, ticks: { color: c.muted } },
        y: { beginAtZero: true, ticks: { stepSize: 1, color: c.muted }, grid: { color: c.grid } }
      }
    }
  });

  // 5. 90-day journey doughnut
  let practiced = 0;
  let missed = 0;
  let upcoming = 0;
  for (let i = 0; i < TOTAL_JOURNEY_DAYS; i++) {
    const iso = addDaysISO(state.settings.startDate, i);
    if (isFutureDate(iso)) upcoming++;
    else if (isDayPracticed(iso)) practiced++;
    else missed++;
  }
  renderChart('chart-dash-journey', {
    type: 'doughnut',
    data: {
      labels: ['Practiced', 'Missed', 'Upcoming'],
      datasets: [{
        data: [practiced, missed, upcoming],
        backgroundColor: [c.success, c.danger, c.grid],
        borderWidth: 0
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '66%',
      plugins: { legend: { position: 'bottom', labels: { color: c.text, boxWidth: 10, font: { size: 11 } } } }
    }
  });
}

// ============================================================================
// 10. PAGE RENDERER 2: DAILY CHECKLIST SYSTEM
// ============================================================================

function renderDailyChecklist(root) {
  const dateISO = ui.selectedDate;
  const future = isFutureDate(dateISO);
  const rec = getDailyRecord(dateISO, false);
  const sum = getDailySummary(dateISO);
  const dayNum = diffDaysISO(state.settings.startDate, dateISO) + 1;
  const isToday = dateISO === todayISO();

  root.innerHTML = `
    <div class="page-header">
      <div class="page-header-left">
        <h2>Daily Checklist</h2>
        <p>${esc(formatReadableDate(dateISO))} ${dayNum >= 1 && dayNum <= 90 ? `• Day ${dayNum} of 90` : ''} ${isToday ? '• <strong style="color:var(--accent-text)">Today</strong>' : ''}</p>
      </div>
      <div class="page-header-actions">
        <div class="date-navigator">
          <button type="button" class="icon-btn" style="width:28px;height:28px" data-action="daily-prev-day" aria-label="Previous day">${icon('chevron-left')}</button>
          <input type="date" id="daily-date-picker" value="${dateISO}" aria-label="Select date">
          <button type="button" class="icon-btn" style="width:28px;height:28px" data-action="daily-next-day" aria-label="Next day">${icon('chevron-right')}</button>
        </div>
        ${!isToday ? `<button type="button" class="btn btn-secondary btn-sm" data-action="daily-jump-today">Today</button>` : ''}
        <button type="button" class="btn btn-secondary btn-sm" data-action="open-report" data-report-type="daily">${icon('file-text')} Daily Report</button>
      </div>
    </div>

    ${future ? `<div class="callout callout-warning mb-4">${icon('alert-triangle')}<div><strong>Future date selected.</strong> You can plan notes ahead, but future days cannot be marked as completed until that date arrives.</div></div>` : ''}

    <div class="grid grid-4 mb-4">
      <div class="kpi-card">
        <div class="kpi-label">Daily Completion</div>
        <div class="kpi-value tabular" id="daily-sum-pct">${sum.completionPct}%</div>
        <div class="progress-bar progress-bar-sm"><div class="progress-fill ${sum.completionPct === 100 ? 'green' : ''}" id="daily-sum-bar" style="width:${sum.completionPct}%"></div></div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Activities Completed</div>
        <div class="kpi-value tabular" id="daily-sum-count">${sum.completedCount} / 6</div>
        <div class="kpi-sub">6 core daily pillars</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Actual Practice Time</div>
        <div class="kpi-value tabular" id="daily-sum-mins">${sum.actualMinutes} min</div>
        <div class="kpi-sub">Target: ${sum.targetMinutes} min</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Remaining Time</div>
        <div class="kpi-value tabular" id="daily-sum-rem">${Math.max(0, Math.round((sum.targetMinutes - sum.actualMinutes) * 10) / 10)} min</div>
        <div class="kpi-sub">To hit daily target</div>
      </div>
    </div>

    <div class="checklist-stack">
      ${ACTIVITY_DEFS.map((def, idx) => renderActivityCard(def, idx + 1, rec.activities[def.id], future)).join('')}
    </div>

    <div class="card section-gap">
      <div class="card-header">
        <div>
          <h3 class="card-title">${icon('notebook-pen')} End-of-Day Summary</h3>
          <p class="card-subtitle">All records are saved automatically per date and never overwritten.</p>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" data-action="open-report" data-report-type="daily">${icon('printer')} Print / Export Report</button>
      </div>
      <div class="form-grid">
        <div class="field">
          <label for="daily-reflection">Daily Reflection (What went well? What was tough?)</label>
          <textarea class="textarea" id="daily-reflection" placeholder="Summarize your energy, fluency, and key takeaways from today...">${esc(rec.dailyReflection)}</textarea>
        </div>
        <div class="field">
          <label for="daily-tomorrow-target">Tomorrow's Improvement Target</label>
          <textarea class="textarea" id="daily-tomorrow-target" placeholder="One concrete adjustment for tomorrow's practice...">${esc(rec.tomorrowTarget)}</textarea>
        </div>
      </div>
    </div>
  `;
}

function renderActivityCard(def, num, act, future) {
  const expanded = ui.expandedActivities.has(def.id);
  const done = !!act.completed;
  const d = act.details || {};
  const exDone = Array.isArray(act.exercisesDone) ? act.exercisesDone : [];
  const elapsed = ActivityTimers.seconds[def.id] || 0;
  const running = !!ActivityTimers.intervals[def.id];

  let specificFieldsHtml = '';

  if (def.id === 'listening') {
    specificFieldsHtml = `
      <div class="form-grid">
        <div class="field">
          <label>Audio / Video Source</label>
          <input type="text" class="input" data-detail="source" data-act-id="${def.id}" value="${esc(d.source || '')}" placeholder="e.g., BBC 6 Minute English">
        </div>
        <div class="field">
          <label>Topic</label>
          <input type="text" class="input" data-detail="topic" data-act-id="${def.id}" value="${esc(d.topic || '')}" placeholder="e.g., Remote work habits">
        </div>
        <div class="field">
          <label>Understanding Rating (1–10)</label>
          <div class="range-wrap">
            <input type="range" min="1" max="10" data-detail="understanding" data-act-id="${def.id}" value="${d.understanding || 5}">
            <span class="range-val" id="rv-${def.id}-understanding">${d.understanding || 5}/10</span>
          </div>
        </div>
        <div class="field">
          <label>Words or Phrases Missed</label>
          <input type="text" class="input" data-detail="missedWords" data-act-id="${def.id}" value="${esc(d.missedWords || '')}" placeholder="Comma-separated phrases">
        </div>
        <div class="field form-full">
          <label>Two-Sentence Summary</label>
          <textarea class="textarea" data-detail="summary" data-act-id="${def.id}" placeholder="Write a concise 2-sentence summary without replaying everything...">${esc(d.summary || '')}</textarea>
        </div>
      </div>
    `;
  } else if (def.id === 'shadowing') {
    specificFieldsHtml = `
      <div class="form-grid-3">
        <div class="field">
          <label>Audio Source</label>
          <input type="text" class="input" data-detail="source" data-act-id="${def.id}" value="${esc(d.source || '')}" placeholder="TED / Podcast / Video">
        </div>
        <div class="field">
          <label>Speaker</label>
          <input type="text" class="input" data-detail="speaker" data-act-id="${def.id}" value="${esc(d.speaker || '')}" placeholder="Speaker name">
        </div>
        <div class="field">
          <label>Clip Duration (seconds)</label>
          <input type="number" min="5" max="600" class="input" data-detail="clipDuration" data-act-id="${def.id}" value="${esc(d.clipDuration || '')}" placeholder="e.g., 45">
        </div>
        <div class="field">
          <label>Number of Repetitions</label>
          <input type="number" min="1" max="50" class="input" data-detail="repetitions" data-act-id="${def.id}" value="${esc(d.repetitions || '')}" placeholder="e.g., 6">
        </div>
        <div class="field">
          <label>Difficulty</label>
          <select class="select" data-detail="difficulty" data-act-id="${def.id}">
            ${['Easy', 'Medium', 'Challenging', 'Hard'].map(opt => `<option ${d.difficulty === opt ? 'selected' : ''}>${opt}</option>`).join('')}
          </select>
        </div>
        <div class="field">
          <label>Self-Assessment (1–10)</label>
          <div class="range-wrap">
            <input type="range" min="1" max="10" data-detail="selfRating" data-act-id="${def.id}" value="${d.selfRating || 5}">
            <span class="range-val" id="rv-${def.id}-selfRating">${d.selfRating || 5}/10</span>
          </div>
        </div>
      </div>
    `;
  } else if (def.id === 'speaking') {
    specificFieldsHtml = `
      <div class="form-grid-3">
        <div class="field form-full">
          <div class="flex justify-between items-center gap-2">
            <label>Speaking Topic</label>
            <button type="button" class="btn btn-ghost btn-xs" data-action="daily-random-speaking-topic">${icon('shuffle')} Random Topic</button>
          </div>
          <input type="text" class="input" id="daily-spk-topic" data-detail="topic" data-act-id="${def.id}" value="${esc(d.topic || '')}" placeholder="Topic you spoke on today...">
        </div>
        <div class="field">
          <label>Speaking Duration (min)</label>
          <input type="number" step="0.5" min="0" class="input" data-detail="speakingDuration" data-act-id="${def.id}" value="${esc(d.speakingDuration || '')}" placeholder="e.g., 2">
        </div>
        <div class="field">
          <label>Number of Pauses</label>
          <input type="number" min="0" class="input" data-detail="pauses" data-act-id="${def.id}" value="${esc(d.pauses ?? '')}" placeholder="0">
        </div>
        <div class="field">
          <label>Filler Words (um, uh, like)</label>
          <input type="number" min="0" class="input" data-detail="fillers" data-act-id="${def.id}" value="${esc(d.fillers ?? '')}" placeholder="0">
        </div>
        <div class="field">
          <label>Fluency Rating (1–10)</label>
          <div class="range-wrap">
            <input type="range" min="1" max="10" data-detail="fluency" data-act-id="${def.id}" value="${d.fluency || 5}">
            <span class="range-val" id="rv-${def.id}-fluency">${d.fluency || 5}/10</span>
          </div>
        </div>
        <div class="field">
          <label>Confidence Rating (1–10)</label>
          <div class="range-wrap">
            <input type="range" min="1" max="10" data-detail="confidence" data-act-id="${def.id}" value="${d.confidence || 5}">
            <span class="range-val" id="rv-${def.id}-confidence">${d.confidence || 5}/10</span>
          </div>
        </div>
        <div class="field">
          <label>Recording Reference / URL</label>
          <input type="text" class="input" data-detail="recordingRef" data-act-id="${def.id}" value="${esc(d.recordingRef || '')}" placeholder="File name or Drive link">
        </div>
        <div class="field form-full">
          <label>Improvement Notes</label>
          <textarea class="textarea" data-detail="improvement" data-act-id="${def.id}" placeholder="What will you improve on your second attempt?">${esc(d.improvement || '')}</textarea>
        </div>
      </div>
    `;
  } else if (def.id === 'readingAloud') {
    specificFieldsHtml = `
      <div class="form-grid">
        <div class="field">
          <label>Article Title</label>
          <input type="text" class="input" data-detail="articleTitle" data-act-id="${def.id}" value="${esc(d.articleTitle || '')}" placeholder="e.g., How to write clearly">
        </div>
        <div class="field">
          <label>Source URL</label>
          <input type="url" class="input" data-detail="sourceUrl" data-act-id="${def.id}" value="${esc(d.sourceUrl || '')}" placeholder="https://...">
        </div>
        <div class="field form-full">
          <label>Five Useful Phrases Identified</label>
          <textarea class="textarea" data-detail="newPhrases" data-act-id="${def.id}" placeholder="List 5 natural phrases from the article...">${esc(d.newPhrases || '')}</textarea>
        </div>
        <div class="field form-full">
          <label>Three-Sentence Summary</label>
          <textarea class="textarea" data-detail="summary" data-act-id="${def.id}" placeholder="Summarize the article in three clear sentences...">${esc(d.summary || '')}</textarea>
        </div>
      </div>
    `;
  } else if (def.id === 'thinkingInEnglish') {
    specificFieldsHtml = `
      <div class="form-grid">
        <div class="field">
          <label>Difficulty Level</label>
          <select class="select" data-detail="difficulty" data-act-id="${def.id}">
            ${['Easy', 'Moderate', 'Challenging', 'Hard'].map(opt => `<option ${d.difficulty === opt ? 'selected' : ''}>${opt}</option>`).join('')}
          </select>
        </div>
        <div class="field">
          <label>Did you catch yourself translating from Hindi?</label>
          <select class="select" data-detail="translatedCheck" data-act-id="${def.id}">
            ${['Rarely', 'A few times', 'Often', 'Not at all'].map(opt => `<option ${d.translatedCheck === opt ? 'selected' : ''}>${opt}</option>`).join('')}
          </select>
        </div>
        <div class="field form-full">
          <label>Reflection Notes</label>
          <textarea class="textarea" data-detail="reflection" data-act-id="${def.id}" placeholder="Which thoughts came easily? Where did you pause to translate?">${esc(d.reflection || '')}</textarea>
        </div>
      </div>
    `;
  } else if (def.id === 'vocabGrammar') {
    specificFieldsHtml = `
      <div class="form-grid">
        <div class="field">
          <label>Grammar Topic Practiced</label>
          <select class="select" data-detail="grammarTopic" data-act-id="${def.id}">
            <option value="">Select grammar topic...</option>
            ${GRAMMAR_TOPICS.map(t => `<option value="${esc(t.name)}" ${d.grammarTopic === t.name ? 'selected' : ''}>${esc(t.name)}</option>`).join('')}
          </select>
        </div>
        <div class="field flex-col justify-between">
          <label>Quick Sync</label>
          <div class="flex gap-2 flex-wrap">
            <button type="button" class="btn btn-secondary btn-sm" data-action="quick-add-vocab">${icon('plus')} Add to Vocabulary</button>
            <button type="button" class="btn btn-secondary btn-sm" data-action="quick-add-mistake">${icon('plus')} Log Mistake</button>
          </div>
        </div>
        <div class="field form-full">
          <label>New Phrases Learned Today (aim for 5)</label>
          <textarea class="textarea" data-detail="newPhrases" data-act-id="${def.id}" placeholder="Write phrases + quick example sentences...">${esc(d.newPhrases || '')}</textarea>
        </div>
        <div class="field form-full">
          <label>Grammar Mistakes / Corrections Noticed</label>
          <textarea class="textarea" data-detail="mistakes" data-act-id="${def.id}" placeholder="Incorrect → Corrected">${esc(d.mistakes || '')}</textarea>
        </div>
      </div>
    `;
  }

  return `
    <article class="activity-card ${done ? 'completed' : ''}" id="act-card-${def.id}">
      <div class="activity-card-header" data-action="toggle-expand-activity" data-act-id="${def.id}">
        <button type="button" class="check-btn ${done ? 'checked' : ''}" data-action="daily-toggle-activity" data-act-id="${def.id}" ${future ? 'disabled' : ''} aria-label="Mark ${esc(def.title)} complete">
          ${done ? icon('check') : ''}
        </button>
        <div class="activity-card-info">
          <div class="activity-card-title-row">
            <h3 class="activity-card-title">${num}. ${esc(def.title)}</h3>
            <span class="badge ${done ? 'badge-success' : 'badge-neutral'}">${done ? 'Completed' : 'Pending'}</span>
            ${act.completedAt ? `<span class="text-xs text-muted">Done at ${formatTimestamp(act.completedAt)}</span>` : ''}
          </div>
          <p class="activity-card-objective">${esc(def.objective)}</p>
        </div>
        <div class="activity-card-meta">
          <span class="duration-pill">${icon('clock')} ${numVal(act.actualMinutes, 0)} / ${def.target} min</span>
          <span class="icon-btn" style="pointer-events:none">${icon(expanded ? 'chevron-up' : 'chevron-down')}</span>
        </div>
      </div>

      ${expanded ? `
        <div class="activity-card-body">
          <div class="timer-bar">
            <span class="text-sm fw-600">Practice Timer:</span>
            <span class="timer-display" id="timer-display-${def.id}">${formatTimer(elapsed)}</span>
            <button type="button" class="btn btn-primary btn-sm" id="timer-btn-${def.id}" data-action="timer-toggle" data-act-id="${def.id}">${icon(running ? 'pause' : 'play')}<span>${running ? 'Pause' : 'Start'}</span></button>
            <button type="button" class="btn btn-secondary btn-sm" data-action="timer-reset" data-act-id="${def.id}">${icon('rotate-ccw')} Reset</button>
            <button type="button" class="btn btn-success btn-sm" data-action="timer-apply" data-act-id="${def.id}">Use Elapsed Time</button>
            <div style="margin-left:auto;display:flex;align-items:center;gap:6px;">
              <label for="act-mins-${def.id}" class="text-sm fw-600">Actual min:</label>
              <input type="number" min="0" max="240" step="0.5" class="input input-sm tabular" style="width:82px" id="act-mins-${def.id}" data-action="daily-act-mins" data-act-id="${def.id}" value="${numVal(act.actualMinutes, 0) || ''}" placeholder="${def.target}">
            </div>
          </div>

          <div class="activity-exercises-box">
            <h4>Exercises Checklist</h4>
            <div class="exercise-list">
              ${def.exercises.map((ex, i) => `
                <label class="inline-check ${exDone.includes(i) ? 'done' : ''}">
                  <input type="checkbox" data-action="daily-toggle-exercise" data-act-id="${def.id}" data-ex-idx="${i}" ${exDone.includes(i) ? 'checked' : ''}>
                  <span>${esc(ex)}</span>
                </label>
              `).join('')}
            </div>
            ${def.resources.length ? `
              <div class="resource-chips">
                ${def.resources.map(r => `<a class="resource-chip" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${esc(r.label)} ${icon('external-link')}</a>`).join('')}
              </div>
            ` : ''}
          </div>

          ${specificFieldsHtml}

          <div class="field">
            <label>General Notes</label>
            <textarea class="textarea" data-action="daily-act-notes" data-act-id="${def.id}" placeholder="Additional notes for this activity...">${esc(act.notes || '')}</textarea>
          </div>
        </div>
      ` : ''}
    </article>
  `;
}

function updateDailyHeaderMetrics() {
  const sum = getDailySummary(ui.selectedDate);
  const elPct = document.getElementById('daily-sum-pct');
  const elBar = document.getElementById('daily-sum-bar');
  const elCnt = document.getElementById('daily-sum-count');
  const elMin = document.getElementById('daily-sum-mins');
  const elRem = document.getElementById('daily-sum-rem');
  if (elPct) elPct.textContent = `${sum.completionPct}%`;
  if (elBar) {
    elBar.style.width = `${sum.completionPct}%`;
    elBar.classList.toggle('green', sum.completionPct === 100);
  }
  if (elCnt) elCnt.textContent = `${sum.completedCount} / 6`;
  if (elMin) elMin.textContent = `${sum.actualMinutes} min`;
  if (elRem) elRem.textContent = `${Math.max(0, Math.round((sum.targetMinutes - sum.actualMinutes) * 10) / 10)} min`;
}

// ============================================================================
// 11. PAGE RENDERER 3: WEEKLY PROGRESS TRACKER
// ============================================================================

function renderWeeklyProgress(root) {
  const ws = ui.selectedWeekStart;
  const we = addDaysISO(ws, 6);
  const stats = getWeeklyStats(ws);
  const weekRec = getWeekRecord(ws);
  const goals = state.settings.weeklyGoals;

  const goalItems = [
    { label: 'Complete daily English practice (days)', current: stats.practiceDays, target: goals.practiceDays },
    { label: 'Speaking sessions', current: stats.speakingCount, target: goals.speakingSessions },
    { label: 'Shadowing sessions', current: stats.shadowingCount, target: goals.shadowingSessions },
    { label: 'Conversations (classmates, prof, GD, mock)', current: stats.conversationCount, target: goals.conversations },
    { label: 'Explain technical concepts', current: stats.techExplanations, target: goals.techExplanations },
    { label: 'Presentations practiced', current: stats.presentationsCount, target: goals.presentations },
    { label: 'Recordings reviewed', current: stats.recordingsReviewed, target: goals.recordingsReviewed },
    { label: 'Vocabulary & grammar mistake reviews', current: stats.mistakeReviews, target: goals.mistakeReviews }
  ];

  root.innerHTML = `
    <div class="page-header">
      <div class="page-header-left">
        <h2>Weekly Progress</h2>
        <p>${formatShortDate(ws)} – ${formatReadableDate(we)}</p>
      </div>
      <div class="page-header-actions">
        <div class="date-navigator">
          <button type="button" class="icon-btn" style="width:28px;height:28px" data-action="week-prev" aria-label="Previous week">${icon('chevron-left')}</button>
          <span class="text-sm fw-600" style="padding:0 8px">${formatShortDate(ws)} – ${formatShortDate(we)}</span>
          <button type="button" class="icon-btn" style="width:28px;height:28px" data-action="week-next" aria-label="Next week">${icon('chevron-right')}</button>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" data-action="edit-weekly-goals">${icon('settings')} Customize Goals</button>
        <button type="button" class="btn btn-secondary btn-sm" data-action="open-report" data-report-type="weekly">${icon('file-text')} Weekly Report</button>
      </div>
    </div>

    <div class="grid grid-4 mb-4">
      <div class="kpi-card">
        <div class="kpi-label">Total Practice Hours</div>
        <div class="kpi-value tabular">${stats.totalHours} h</div>
        <div class="kpi-sub">${stats.totalMinutes} minutes total</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Practice Days</div>
        <div class="kpi-value tabular">${stats.practiceDays} / 7</div>
        <div class="kpi-sub">Active this week</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Checklist Completion</div>
        <div class="kpi-value tabular">${stats.checklistPct}%</div>
        <div class="kpi-sub">All 6 daily tasks × 7 days</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Weekly Goal Score</div>
        <div class="kpi-value tabular">${stats.weeklyGoalPct}%</div>
        <div class="kpi-sub">Based on custom targets</div>
      </div>
    </div>

    <div class="grid grid-4 mb-4">
      <div class="kpi-card card-compact"><div class="kpi-label">Speaking Sessions</div><div class="kpi-value">${stats.speakingCount}</div></div>
      <div class="kpi-card card-compact"><div class="kpi-label">Conversations</div><div class="kpi-value">${stats.conversationCount}</div></div>
      <div class="kpi-card card-compact"><div class="kpi-label">Presentations</div><div class="kpi-value">${stats.presentationsCount}</div></div>
      <div class="kpi-card card-compact"><div class="kpi-label">Shadowing / Vocab / Reviews</div><div class="kpi-value">${stats.shadowingCount} / ${stats.vocabLearned} / ${stats.recordingsReviewed}</div></div>
    </div>

    <div class="grid grid-equal-aside">
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">${icon('target')} Weekly Goals Tracker</h3>
          <span class="badge ${stats.weeklyGoalPct >= 80 ? 'badge-success' : 'badge-accent'}">${stats.weeklyGoalPct}%</span>
        </div>
        ${goalItems.map(g => {
          const pct = g.target > 0 ? Math.min(100, Math.round((g.current / g.target) * 100)) : 100;
          const met = g.current >= g.target;
          return `
            <div class="goal-row">
              <div class="goal-row-top">
                <span class="goal-row-label">${met ? `<span style="color:var(--success)">${icon('check')}</span>` : ''}${esc(g.label)}</span>
                <span class="goal-row-count">${g.current} / ${g.target}</span>
              </div>
              <div class="progress-bar progress-bar-sm"><div class="progress-fill ${met ? 'green' : ''}" style="width:${pct}%"></div></div>
            </div>
          `;
        }).join('')}

        <div class="form-grid mt-4 pt-3" style="border-top:1px solid var(--border-subtle);padding-top:14px;">
          <div class="field">
            <label>Log Extra Recording Reviews This Week</label>
            <input type="number" min="0" max="50" class="input input-sm" id="week-manual-rec" value="${numVal(weekRec.manualReviews?.recordingsReviewed, 0)}">
          </div>
          <div class="field">
            <label>Log Vocab/Grammar Mistake Reviews</label>
            <input type="number" min="0" max="50" class="input input-sm" id="week-manual-mistake" value="${numVal(weekRec.manualReviews?.mistakeReviews, 0)}">
          </div>
        </div>
      </div>

      <div class="flex-col gap-4">
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">Daily Minutes (Mon–Sun)</h3>
          </div>
          <div class="chart-box chart-box-sm"><canvas id="chart-week-bars"></canvas></div>
        </div>
        <div class="card">
          <h3 class="card-title mb-2">${icon('sparkles')} Generated Weekly Summary</h3>
          ${stats.practiceDays === 0 && stats.speakingCount === 0
            ? `<p class="text-sm text-muted mb-0">No activity recorded for this week yet. Log daily practice or speaking sessions to generate your summary.</p>`
            : `<ul class="text-sm" style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:6px;">
                <li>You practiced on <strong>${stats.practiceDays}</strong> day(s) for <strong>${stats.totalMinutes} minutes</strong> (${stats.totalHours} hours).</li>
                <li>Completed <strong>${stats.speakingCount}</strong> speaking session(s), <strong>${stats.conversationCount}</strong> conversation(s), and <strong>${stats.presentationsCount}</strong> presentation(s).</li>
                <li>Strongest daily pillar: <strong>${esc(stats.strongestSkill || '—')}</strong>.</li>
                <li>Needs more attention: <strong>${esc(stats.weakestSkill || '—')}</strong>.</li>
              </ul>`
          }
        </div>
      </div>
    </div>

    <div class="card section-gap">
      <div class="card-header">
        <div>
          <h3 class="card-title">${icon('notebook-pen')} Weekly Reflection</h3>
          <p class="card-subtitle">Saved automatically for the week of ${formatShortDate(ws)}</p>
        </div>
      </div>
      <div class="form-grid">
        <div class="field"><label>1. What did I learn this week?</label><textarea class="textarea" data-week-ref="learned">${esc(weekRec.reflection.learned)}</textarea></div>
        <div class="field"><label>2. What improved in my speaking?</label><textarea class="textarea" data-week-ref="improved">${esc(weekRec.reflection.improved)}</textarea></div>
        <div class="field"><label>3. What mistakes did I repeatedly make?</label><textarea class="textarea" data-week-ref="mistakes">${esc(weekRec.reflection.mistakes)}</textarea></div>
        <div class="field"><label>4. What was difficult?</label><textarea class="textarea" data-week-ref="difficult">${esc(weekRec.reflection.difficult)}</textarea></div>
        <div class="field"><label>5. Which skill needs more attention?</label><textarea class="textarea" data-week-ref="needsAttention">${esc(weekRec.reflection.needsAttention)}</textarea></div>
        <div class="field"><label>6. What should I focus on next week?</label><textarea class="textarea" data-week-ref="nextWeekFocus">${esc(weekRec.reflection.nextWeekFocus)}</textarea></div>
      </div>
    </div>
  `;

  const c = getThemeColors();
  renderChart('chart-week-bars', {
    type: 'bar',
    data: {
      labels: stats.dailyBreakdown.map(d => d.label),
      datasets: [{
        label: 'Minutes',
        data: stats.dailyBreakdown.map(d => d.minutes),
        backgroundColor: c.accent,
        borderRadius: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { display: false }, ticks: { color: c.muted } },
        y: { beginAtZero: true, grid: { color: c.grid }, ticks: { color: c.muted } }
      }
    }
  });
}

function openWeeklyGoalsModal() {
  const g = state.settings.weeklyGoals;
  openModal({
    title: 'Customize Weekly Goals',
    size: 'modal-sm',
    bodyHtml: `
      <form id="weekly-goals-form" class="form-grid">
        <div class="field"><label>Practice Days</label><input type="number" min="1" max="7" class="input" name="practiceDays" value="${g.practiceDays}"></div>
        <div class="field"><label>Speaking Sessions</label><input type="number" min="0" max="50" class="input" name="speakingSessions" value="${g.speakingSessions}"></div>
        <div class="field"><label>Shadowing Sessions</label><input type="number" min="0" max="50" class="input" name="shadowingSessions" value="${g.shadowingSessions}"></div>
        <div class="field"><label>Conversations</label><input type="number" min="0" max="50" class="input" name="conversations" value="${g.conversations}"></div>
        <div class="field"><label>Technical Explanations</label><input type="number" min="0" max="50" class="input" name="techExplanations" value="${g.techExplanations}"></div>
        <div class="field"><label>Presentations</label><input type="number" min="0" max="50" class="input" name="presentations" value="${g.presentations}"></div>
        <div class="field"><label>Recordings Reviewed</label><input type="number" min="0" max="50" class="input" name="recordingsReviewed" value="${g.recordingsReviewed}"></div>
        <div class="field"><label>Mistake Reviews</label><input type="number" min="0" max="50" class="input" name="mistakeReviews" value="${g.mistakeReviews}"></div>
      </form>
    `,
    footerHtml: `
      <button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button>
      <button type="button" class="btn btn-primary" data-action="save-weekly-goals">Save Goals</button>
    `
  });
}

// ============================================================================
// 12. PAGE RENDERER 4: MONTHLY REVIEW SYSTEM
// ============================================================================

function renderMonthlyReview(root) {
  const mk = ui.selectedMonth;
  const stats = getMonthlyStats(mk);
  const reflection = getMonthReflection(mk);
  const existingForMonth = state.monthlyAssessments.filter(a => a.monthKey === mk).sort((a, b) => b.date.localeCompare(a.date));
  const latestForMonth = existingForMonth[0] || null;
  const defaultRatings = {};
  SKILL_LIST.forEach(s => { defaultRatings[s] = latestForMonth ? (latestForMonth.ratings[s] || 5) : 5; });

  root.innerHTML = `
    <div class="page-header">
      <div class="page-header-left">
        <h2>Monthly Review</h2>
        <p>${formatMonthLabel(mk)} performance metrics, self-assessments &amp; reflection</p>
      </div>
      <div class="page-header-actions">
        <input type="month" class="input input-sm" id="monthly-picker" value="${mk}" style="width:auto">
        <button type="button" class="btn btn-secondary btn-sm" data-action="open-report" data-report-type="monthly">${icon('file-text')} Monthly Report</button>
      </div>
    </div>

    <div class="grid grid-4 mb-4">
      <div class="kpi-card"><div class="kpi-label">Practice Days</div><div class="kpi-value tabular">${stats.practiceDays}</div><div class="kpi-sub">${stats.totalHours} hrs (${stats.totalMinutes} min)</div></div>
      <div class="kpi-card"><div class="kpi-label">Avg Daily Completion</div><div class="kpi-value tabular">${stats.avgDailyCompletion}%</div><div class="kpi-sub">Elapsed days this month</div></div>
      <div class="kpi-card"><div class="kpi-label">Output Sessions</div><div class="kpi-value tabular">${stats.speakingCount} / ${stats.conversationsCount} / ${stats.presentationsCount}</div><div class="kpi-sub">Speaking / Conv / Pres</div></div>
      <div class="kpi-card"><div class="kpi-label">Vocabulary Learned</div><div class="kpi-value tabular">${stats.vocabCount}</div><div class="kpi-sub">Best: ${esc(stats.bestSkill || '—')} • Least: ${esc(stats.leastSkill || '—')}</div></div>
    </div>

    <div class="grid grid-equal-aside">
      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">${icon('bar-chart-3')} Monthly Skill Self-Assessment</h3>
            <p class="card-subtitle">Rate each skill honestly from 1 to 10 (clearly tracked as self-assessment).</p>
          </div>
          <span class="badge badge-warning">Self-Assessment</span>
        </div>
        <form id="monthly-assessment-form">
          <div class="field mb-3" style="max-width:200px">
            <label for="assess-date">Assessment Date</label>
            <input type="date" id="assess-date" class="input input-sm" value="${todayISO()}">
          </div>
          <div class="form-grid">
            ${SKILL_LIST.map((skill, idx) => `
              <div class="field">
                <label>${idx + 1}. ${esc(skill)}</label>
                <div class="range-wrap">
                  <input type="range" min="1" max="10" name="skill_${idx}" data-skill="${esc(skill)}" value="${defaultRatings[skill]}" class="assess-slider">
                  <span class="range-val" id="assess-val-${idx}">${defaultRatings[skill]}/10</span>
                </div>
              </div>
            `).join('')}
          </div>
          <div class="mt-4 flex gap-2">
            <button type="submit" class="btn btn-primary">${icon('check')} Save Assessment</button>
          </div>
        </form>
      </div>

      <div class="flex-col gap-4">
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">Monthly Skill Comparison</h3>
          </div>
          ${state.monthlyAssessments.length > 0
            ? `<div class="chart-box"><canvas id="chart-monthly-compare"></canvas></div>`
            : emptyStateHtml('bar-chart-3', 'No assessments saved yet', 'Save your first skill assessment to begin tracking month-over-month progress.')
          }
        </div>
        <div class="card">
          <h3 class="card-title mb-2">Saved Assessment History</h3>
          ${state.monthlyAssessments.length === 0
            ? `<p class="text-sm text-muted mb-0">No saved assessments yet.</p>`
            : `<div class="record-list">
                ${[...state.monthlyAssessments].sort((a, b) => b.date.localeCompare(a.date)).map(a => {
                  const mean = avg(SKILL_LIST.map(s => numVal(a.ratings[s], 0))) || 0;
                  return `
                    <div class="record-item" style="padding:10px 12px">
                      <div class="record-item-main">
                        <div class="record-item-title">${formatMonthLabel(a.monthKey)} <span class="badge badge-accent">${mean.toFixed(1)}/10 avg</span></div>
                        <div class="record-item-meta">Assessed on ${formatReadableDate(a.date)}</div>
                      </div>
                      <button type="button" class="icon-btn" data-action="delete-assessment" data-id="${a.id}" title="Delete assessment">${icon('trash')}</button>
                    </div>
                  `;
                }).join('')}
              </div>`
          }
        </div>
      </div>
    </div>

    <div class="card section-gap">
      <div class="card-header">
        <h3 class="card-title">${icon('notebook-pen')} Monthly Reflection — ${formatMonthLabel(mk)}</h3>
      </div>
      <div class="form-grid">
        <div class="field"><label>What has improved?</label><textarea class="textarea" data-month-ref="improved">${esc(reflection.improved)}</textarea></div>
        <div class="field"><label>What can I do now that I couldn't do last month?</label><textarea class="textarea" data-month-ref="canDoNow">${esc(reflection.canDoNow)}</textarea></div>
        <div class="field"><label>What are my biggest weaknesses?</label><textarea class="textarea" data-month-ref="weaknesses">${esc(reflection.weaknesses)}</textarea></div>
        <div class="field"><label>Which mistakes have reduced?</label><textarea class="textarea" data-month-ref="reducedMistakes">${esc(reflection.reducedMistakes)}</textarea></div>
        <div class="field form-full"><label>What should I focus on next month?</label><textarea class="textarea" data-month-ref="nextMonthFocus">${esc(reflection.nextMonthFocus)}</textarea></div>
      </div>
    </div>
  `;

  if (state.monthlyAssessments.length > 0) {
    const c = getThemeColors();
    const byMonth = {};
    state.monthlyAssessments.forEach(a => {
      if (!byMonth[a.monthKey] || a.date > byMonth[a.monthKey].date) {
        byMonth[a.monthKey] = a;
      }
    });
    const months = Object.keys(byMonth).sort().slice(-3);
    const palette = [c.muted, c.info, c.accent];
    renderChart('chart-monthly-compare', {
      type: 'bar',
      data: {
        labels: SKILL_LIST.map(s => s.split(' ')[0]),
        datasets: months.map((m, idx) => ({
          label: formatMonthLabel(m).split(' ')[0],
          data: SKILL_LIST.map(s => numVal(byMonth[m].ratings[s], 0)),
          backgroundColor: palette[palette.length - months.length + idx] || c.accent,
          borderRadius: 4
        }))
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: { grid: { display: false }, ticks: { color: c.muted, font: { size: 10 } } },
          y: { beginAtZero: true, max: 10, grid: { color: c.grid }, ticks: { color: c.muted } }
        },
        plugins: { legend: { labels: { color: c.text, boxWidth: 10 } } }
      }
    });
  }
}

// ============================================================================
// 13. PAGE RENDERER 5: 90-DAY LEARNING ROADMAP
// ============================================================================

function renderRoadmap(root) {
  const dayInfo = getCurrentLearningDay();
  const totalMilestones = ROADMAP_PHASES.reduce((sum, p) => sum + p.milestones.length, 0);
  const doneMilestones = Object.values(state.roadmapMilestones).filter(m => m.completed).length;

  root.innerHTML = `
    <div class="page-header">
      <div class="page-header-left">
        <h2>90-Day Learning Roadmap</h2>
        <p>Start Date: ${formatReadableDate(state.settings.startDate)} • Currently Day ${dayInfo.clampedDay} of 90</p>
      </div>
      <div class="page-header-actions">
        <span class="badge badge-accent">${doneMilestones} / ${totalMilestones} milestones achieved</span>
      </div>
    </div>

    <div class="callout callout-info mb-4">${icon('info')}<div>Milestones are <strong>never</strong> marked automatically as time passes. Check each milestone off only once you have genuinely demonstrated it in practice.</div></div>

    <div class="grid grid-3 mb-4">
      ${ROADMAP_PHASES.map(phase => {
        const isCurrent = dayInfo.clampedDay >= phase.days[0] && dayInfo.clampedDay <= phase.days[1];
        const phaseStart = addDaysISO(state.settings.startDate, phase.days[0] - 1);
        const phaseEnd = addDaysISO(state.settings.startDate, phase.days[1] - 1);
        let practicedDays = 0;
        let phaseMinutes = 0;
        for (let d = phase.days[0]; d <= phase.days[1]; d++) {
          const iso = addDaysISO(state.settings.startDate, d - 1);
          const s = getDailySummary(iso);
          if (!isFutureDate(iso) && s.hasActivity) practicedDays++;
          phaseMinutes += s.actualMinutes;
        }
        const phaseSpeaking = state.speakingSessions.filter(s => s.date >= phaseStart && s.date <= phaseEnd).length;
        const mDone = phase.milestones.filter(m => state.roadmapMilestones[m.id]?.completed).length;

        return `
          <div class="roadmap-phase-card ${isCurrent ? 'active-phase' : ''}">
            <div class="flex justify-between items-center gap-2 mb-2">
              <span class="badge ${isCurrent ? 'badge-accent' : 'badge-neutral'}">Days ${phase.days[0]}–${phase.days[1]}</span>
              ${isCurrent ? `<span class="badge badge-success">Current Phase</span>` : ''}
            </div>
            <h3 class="card-title mb-1">${esc(phase.name)}</h3>
            <p class="text-sm text-muted mb-3">${esc(phase.subtitle)}</p>

            <div class="flex justify-between text-xs text-muted mb-3 tabular" style="padding:8px 10px;background:var(--bg-canvas);border-radius:var(--radius-md);border:1px solid var(--border-subtle)">
              <span><strong>${practicedDays}</strong>/30 days</span>
              <span><strong>${Math.round(phaseMinutes)}</strong> min</span>
              <span><strong>${phaseSpeaking}</strong> speaking</span>
            </div>

            <div class="text-xs fw-600 text-muted mb-2" style="text-transform:uppercase;letter-spacing:.04em">Objectives</div>
            <ul class="text-sm mb-3" style="margin:0;padding-left:18px;color:var(--text-secondary)">
              ${phase.objectives.map(o => `<li style="margin-bottom:3px">${esc(o)}</li>`).join('')}
            </ul>

            <div class="flex justify-between items-center mb-2">
              <span class="text-xs fw-600 text-muted" style="text-transform:uppercase;letter-spacing:.04em">Milestones (${mDone}/${phase.milestones.length})</span>
            </div>
            ${phase.milestones.map(m => {
              const st = state.roadmapMilestones[m.id] || { completed: false, completedDate: '' };
              return `
                <div class="milestone-item ${st.completed ? 'done' : ''}">
                  <button type="button" class="check-btn ${st.completed ? 'checked' : ''}" data-action="toggle-milestone" data-id="${m.id}" aria-label="Toggle ${esc(m.title)}">
                    ${st.completed ? icon('check') : ''}
                  </button>
                  <div class="milestone-text">
                    <div class="milestone-title">${esc(m.title)}</div>
                    ${st.completed && st.completedDate ? `<div class="milestone-date">Achieved ${formatReadableDate(st.completedDate)}</div>` : `<div class="milestone-date">Click checkbox when achieved</div>`}
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        `;
      }).join('')}
    </div>

    <div class="card">
      <div class="card-header">
        <div>
          <h3 class="card-title">90-Day Visual Journey Grid</h3>
          <p class="card-subtitle">Click any day to open or review its Daily Checklist.</p>
        </div>
      </div>
      ${renderHeatmapGridHtml()}
    </div>
  `;
}

function renderHeatmapGridHtml() {
  const today = todayISO();
  let cells = '';
  for (let i = 0; i < TOTAL_JOURNEY_DAYS; i++) {
    const iso = addDaysISO(state.settings.startDate, i);
    const s = getDailySummary(iso);
    const future = iso > today;
    const isToday = iso === today;
    let lvl = 0;
    if (!future) {
      if (s.completionPct >= 100) lvl = 4;
      else if (s.completionPct >= 66) lvl = 3;
      else if (s.completionPct >= 33) lvl = 2;
      else if (s.hasActivity) lvl = 1;
    }
    const label = `Day ${i + 1} (${formatReadableDate(iso)}): ${future ? 'Upcoming' : `${s.completedCount}/6 tasks, ${s.actualMinutes} min`}`;
    cells += `<button type="button" class="heatmap-cell lvl-${lvl} ${isToday ? 'is-today' : ''} ${future ? 'is-future' : ''}" data-action="jump-date" data-date="${iso}" title="${esc(label)}">${i + 1}</button>`;
  }
  return `
    <div class="heatmap-grid">${cells}</div>
    <div class="heatmap-legend">
      <span>Less</span>
      <span class="legend-swatch" style="background:var(--heat-0)"></span>
      <span class="legend-swatch" style="background:var(--heat-1)"></span>
      <span class="legend-swatch" style="background:var(--heat-2)"></span>
      <span class="legend-swatch" style="background:var(--heat-3)"></span>
      <span class="legend-swatch" style="background:var(--heat-4)"></span>
      <span>100%</span>
    </div>
  `;
}

// ============================================================================
// 14. PAGE RENDERER 6: SPEAKING PRACTICE LAB
// ============================================================================

function renderSpeakingLab(root) {
  const sessions = [...state.speakingSessions].sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  const totalTime = sessions.reduce((acc, s) => acc + numVal(s.durationMin, 0), 0);
  const avgDur = sessions.length ? totalTime / sessions.length : 0;
  const editing = ui.editingSpeakingId ? state.speakingSessions.find(s => s.id === ui.editingSpeakingId) : null;
  const activeMode = SPEAKING_MODES.find(m => m.id === ui.speakingModeId) || SPEAKING_MODES[0];

  if (!ui.generatedTopic) {
    const dt = getDailyTopic();
    ui.generatedTopic = dt;
  }

  const fillerRates = sessions.filter(s => numVal(s.durationMin, 0) > 0).map(s => numVal(s.fillers, 0) / numVal(s.durationMin, 1));
  const avgFillersPerMin = fillerRates.length ? avg(fillerRates) : null;

  root.innerHTML = `
    <div class="page-header">
      <div class="page-header-left">
        <h2>Speaking Practice Lab</h2>
        <p>Timed speaking modes, topic generator, browser voice recording &amp; fluency analytics</p>
      </div>
    </div>

    <div class="grid grid-4 mb-4">
      <div class="kpi-card"><div class="kpi-label">Total Sessions</div><div class="kpi-value tabular">${sessions.length}</div><div class="kpi-sub">All recorded practices</div></div>
      <div class="kpi-card"><div class="kpi-label">Total Speaking Time</div><div class="kpi-value tabular">${totalTime.toFixed(1)} min</div><div class="kpi-sub">${(totalTime / 60).toFixed(1)} hrs speaking</div></div>
      <div class="kpi-card"><div class="kpi-label">Average Duration</div><div class="kpi-value tabular">${avgDur.toFixed(1)} min</div><div class="kpi-sub">Per speaking session</div></div>
      <div class="kpi-card"><div class="kpi-label">Avg Filler Rate</div><div class="kpi-value tabular">${avgFillersPerMin !== null ? avgFillersPerMin.toFixed(1) : '—'}</div><div class="kpi-sub">Fillers per minute</div></div>
    </div>

    <div class="grid grid-equal-aside mb-4">
      <div class="card">
        <h3 class="card-title mb-3">${icon('clock')} Practice Modes &amp; Timer</h3>
        <div class="mode-grid mb-3">
          ${SPEAKING_MODES.map(m => `
            <button type="button" class="mode-card ${ui.speakingModeId === m.id ? 'active' : ''}" data-action="select-speaking-mode" data-mode="${m.id}">
              <div class="mode-card-title">${esc(m.name)}</div>
              <div class="mode-card-desc">${esc(m.desc)}</div>
            </button>
          `).join('')}
        </div>
        <div class="timer-bar">
          <div>
            <div class="text-xs fw-600 text-muted" id="spk-timer-stage">${activeMode.durations.length > 1 ? `Round 1 of ${activeMode.durations.length} (${Math.round(activeMode.durations[0] / 60)} min)` : esc(activeMode.name)}</div>
            <div class="timer-display" style="font-size:24px" id="spk-timer-display">${formatTimer(SpeakingTimer.remaining)}</div>
          </div>
          <div class="flex gap-2" style="margin-left:auto">
            <button type="button" class="btn btn-primary btn-sm" id="spk-timer-toggle" data-action="spk-timer-toggle">${icon(SpeakingTimer.running ? 'pause' : 'play')}<span>${SpeakingTimer.running ? 'Pause' : 'Start Timer'}</span></button>
            <button type="button" class="btn btn-secondary btn-sm" data-action="spk-timer-reset">${icon('rotate-ccw')} Reset</button>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h3 class="card-title">${icon('shuffle')} Random Topic Generator</h3>
          <select class="select select-sm" id="topic-gen-category" style="width:auto">
            <option value="ALL">All Categories</option>
            ${SPEAKING_CATEGORIES.map(cat => `<option value="${esc(cat)}">${esc(cat)}</option>`).join('')}
          </select>
        </div>
        <div class="topic-box">
          <span class="badge badge-accent" style="align-self:flex-start" id="gen-topic-cat">${esc(ui.generatedTopic.category)}</span>
          <div class="topic-text" id="gen-topic-text">${esc(ui.generatedTopic.topic)}</div>
          <div class="flex gap-2 flex-wrap">
            <button type="button" class="btn btn-secondary btn-sm" data-action="generate-topic">${icon('shuffle')} Generate New</button>
            <button type="button" class="btn btn-primary btn-sm" data-action="use-generated-topic">${icon('arrow-right')} Use Topic Below</button>
          </div>
        </div>
      </div>
    </div>

    <div class="card mb-4">
      <div class="card-header">
        <h3 class="card-title">${icon('mic')} ${editing ? 'Edit Speaking Session' : 'Log New Speaking Session'}</h3>
        ${editing ? `<button type="button" class="btn btn-ghost btn-sm" data-action="cancel-edit-speaking">Cancel Edit</button>` : ''}
      </div>

      <div class="recorder-box mb-4">
        <div class="flex justify-between items-center flex-wrap gap-2">
          <div class="text-sm" id="rec-status">Ready to record directly in your browser (stored locally).</div>
          <div class="flex gap-2">
            <button type="button" class="btn btn-primary btn-sm" id="rec-start-btn" data-action="rec-start">${icon('mic')} Record Voice</button>
            <button type="button" class="btn btn-danger btn-sm hidden" id="rec-stop-btn" data-action="rec-stop">${icon('square')} Stop Recording</button>
            <button type="button" class="btn btn-secondary btn-sm" data-action="rec-clear">Clear</button>
          </div>
        </div>
        <div id="rec-preview"></div>
      </div>

      <form id="speaking-session-form" class="form-grid-3">
        <div class="field">
          <label for="spk-date">Date *</label>
          <input type="date" id="spk-date" class="input" required value="${esc(editing?.date || todayISO())}">
        </div>
        <div class="field">
          <label for="spk-category">Category *</label>
          <select id="spk-category" class="select" required>
            ${SPEAKING_CATEGORIES.map(c => `<option value="${esc(c)}" ${editing?.category === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}
          </select>
        </div>
        <div class="field">
          <label for="spk-mode">Practice Mode</label>
          <select id="spk-mode" class="select">
            ${SPEAKING_MODES.map(m => `<option value="${m.id}" ${(editing?.mode || ui.speakingModeId) === m.id ? 'selected' : ''}>${esc(m.name)}</option>`).join('')}
          </select>
        </div>
        <div class="field form-full">
          <label for="spk-topic">Topic *</label>
          <input type="text" id="spk-topic" class="input" required value="${esc(editing?.topic || '')}" placeholder="Enter or paste your speaking topic...">
        </div>
        <div class="field">
          <label for="spk-duration">Duration (minutes) *</label>
          <input type="number" step="0.1" min="0.1" id="spk-duration" class="input" required value="${esc(editing?.durationMin || '')}" placeholder="e.g., 2.0">
        </div>
        <div class="field">
          <label for="spk-pauses">Number of Pauses</label>
          <input type="number" min="0" id="spk-pauses" class="input" value="${esc(editing?.pauses ?? '')}" placeholder="e.g., 4">
        </div>
        <div class="field">
          <label for="spk-fillers">Filler Words (um, uh, like)</label>
          <input type="number" min="0" id="spk-fillers" class="input" value="${esc(editing?.fillers ?? '')}" placeholder="e.g., 3">
        </div>
        <div class="field">
          <label>Fluency Rating (1–10)</label>
          <div class="range-wrap">
            <input type="range" min="1" max="10" id="spk-fluency" value="${editing?.fluency || 5}">
            <span class="range-val" id="spk-fluency-val">${editing?.fluency || 5}/10</span>
          </div>
        </div>
        <div class="field">
          <label>Confidence Rating (1–10)</label>
          <div class="range-wrap">
            <input type="range" min="1" max="10" id="spk-confidence" value="${editing?.confidence || 5}">
            <span class="range-val" id="spk-confidence-val">${editing?.confidence || 5}/10</span>
          </div>
        </div>
        <div class="field">
          <label for="spk-url">Recording URL (optional)</label>
          <input type="url" id="spk-url" class="input" value="${esc(editing?.recordingUrl || '')}" placeholder="https://drive.google.com/...">
        </div>
        <div class="field form-full">
          <label for="spk-file">Or Upload Audio File (stored locally in IndexedDB)</label>
          <input type="file" id="spk-file" class="input" accept="audio/*">
          ${editing?.audioName ? `<span class="hint">Attached file: ${esc(editing.audioName)}</span>` : ''}
        </div>
        <div class="field form-full">
          <label for="spk-notes">Notes &amp; Areas to Improve</label>
          <textarea id="spk-notes" class="textarea" placeholder="What went well? Which words or transitions slowed you down?">${esc(editing?.notes || '')}</textarea>
        </div>
        <div class="field form-full flex justify-between items-center" style="flex-direction:row;flex-wrap:wrap;gap:10px">
          <label class="inline-check">
            <input type="checkbox" id="spk-reviewed" ${editing?.recordingReviewed ? 'checked' : ''}>
            <span>I reviewed this recording carefully</span>
          </label>
          <button type="submit" class="btn btn-primary">${icon('check')} ${editing ? 'Update Session' : 'Save Speaking Session'}</button>
        </div>
      </form>
    </div>

    <div class="grid grid-2 mb-4">
      <div class="card">
        <h3 class="card-title mb-2">Fluency &amp; Confidence Trend</h3>
        ${sessions.length >= 2
          ? `<div class="chart-box chart-box-sm"><canvas id="chart-spk-fluency"></canvas></div>`
          : emptyStateHtml('trending-up', 'Log at least 2 sessions', 'Trend lines appear automatically once you record 2 or more speaking sessions.')
        }
      </div>
      <div class="card">
        <h3 class="card-title mb-2">Filler Words per Minute</h3>
        ${fillerRates.length >= 2
          ? `<div class="chart-box chart-box-sm"><canvas id="chart-spk-fillers"></canvas></div>`
          : emptyStateHtml('bar-chart-3', 'Need more session data', 'Track filler words and duration on at least 2 sessions to view your reduction trend.')
        }
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <h3 class="card-title">Speaking History (${sessions.length})</h3>
        <input type="search" id="spk-search" class="input input-sm" style="max-width:240px" placeholder="Search topic or category...">
      </div>
      <div id="spk-history-list">
        ${renderSpeakingHistoryHtml(sessions)}
      </div>
    </div>
  `;

  VoiceRecorder.updateUI();
  SpeakingTimer.updateDOM();
  initSpeakingCharts(sessions);
}

function renderSpeakingHistoryHtml(sessions) {
  if (!sessions.length) {
    return emptyStateHtml('mic', 'No speaking sessions yet', 'Record or log your first speaking session above to build your baseline.');
  }
  return `
    <div class="record-list">
      ${sessions.map(s => {
        const fpm = numVal(s.durationMin, 0) > 0 ? (numVal(s.fillers, 0) / numVal(s.durationMin, 1)).toFixed(1) : '—';
        const modeObj = SPEAKING_MODES.find(m => m.id === s.mode);
        const safeUrl = getSafeUrl(s.recordingUrl);
        return `
          <div class="record-item">
            <div class="record-item-main">
              <div class="record-item-title">
                <span>${esc(s.topic)}</span>
                <span class="badge badge-neutral">${esc(s.category)}</span>
                ${modeObj ? `<span class="badge badge-info">${esc(modeObj.name)}</span>` : ''}
                ${s.recordingReviewed ? `<span class="badge badge-success">Reviewed</span>` : ''}
              </div>
              <div class="record-item-meta tabular">
                <span>${formatReadableDate(s.date)}</span>
                <span>${numVal(s.durationMin, 0)} min</span>
                <span>Pauses: ${numVal(s.pauses, 0)}</span>
                <span>Fillers: ${numVal(s.fillers, 0)} (${fpm}/min)</span>
                <span>Fluency: ${ratingBadge(s.fluency)}</span>
                <span>Confidence: ${ratingBadge(s.confidence)}</span>
              </div>
              ${s.notes ? `<div class="record-item-body">${esc(s.notes)}</div>` : ''}
              <div class="flex gap-2 flex-wrap mt-2">
                ${s.audioId ? `<button type="button" class="btn btn-secondary btn-xs" data-action="play-audio-id" data-audio-id="${esc(s.audioId)}" data-session-id="${s.id}">${icon('play')} Play Recording (${esc(s.audioName || 'Audio')})</button>` : ''}
                ${safeUrl ? `<a class="btn btn-secondary btn-xs" href="${esc(safeUrl)}" target="_blank" rel="noopener noreferrer">${icon('external-link')} Open Recording URL</a>` : ''}
              </div>
              <div id="audio-slot-${s.id}"></div>
            </div>
            <div class="record-item-actions">
              <button type="button" class="icon-btn" data-action="edit-speaking" data-id="${s.id}" title="Edit">${icon('edit')}</button>
              <button type="button" class="icon-btn" data-action="delete-speaking" data-id="${s.id}" title="Delete">${icon('trash')}</button>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function initSpeakingCharts(sessionsDesc) {
  const asc = [...sessionsDesc].reverse().slice(-20);
  if (asc.length < 2) return;
  const c = getThemeColors();
  const labels = asc.map(s => formatShortDate(s.date));

  renderChart('chart-spk-fluency', {
    type: 'line',
    data: {
      labels,
      datasets: [
        { label: 'Fluency', data: asc.map(s => numVal(s.fluency, 0)), borderColor: c.accent, tension: 0.3, fill: false },
        { label: 'Confidence', data: asc.map(s => numVal(s.confidence, 0)), borderColor: c.success, tension: 0.3, fill: false }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: { grid: { display: false }, ticks: { color: c.muted } },
        y: { beginAtZero: true, max: 10, grid: { color: c.grid }, ticks: { color: c.muted } }
      },
      plugins: { legend: { labels: { color: c.text, boxWidth: 10 } } }
    }
  });

  const valid = asc.filter(s => numVal(s.durationMin, 0) > 0);
  if (valid.length >= 2) {
    renderChart('chart-spk-fillers', {
      type: 'line',
      data: {
        labels: valid.map(s => formatShortDate(s.date)),
        datasets: [{
          label: 'Fillers / min',
          data: valid.map(s => Number((numVal(s.fillers, 0) / numVal(s.durationMin, 1)).toFixed(2))),
          borderColor: c.warning,
          backgroundColor: 'rgba(245,158,11,0.12)',
          fill: true,
          tension: 0.3
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { display: false }, ticks: { color: c.muted } },
          y: { beginAtZero: true, grid: { color: c.grid }, ticks: { color: c.muted } }
        }
      }
    });
  }
}

// ============================================================================
// 15. PAGE RENDERER 7: PRESENTATION & COMMUNICATION TRACKER
// ============================================================================

function renderPresentationPage(root) {
  const isPres = ui.presentationTab === 'presentations';
  root.innerHTML = `
    <div class="page-header">
      <div class="page-header-left">
        <h2>Presentation &amp; Communication</h2>
        <p>Structure clear talks, log real conversations, and build confident delivery</p>
      </div>
    </div>

    <div class="tabs">
      <button type="button" class="tab-btn ${isPres ? 'active' : ''}" data-action="set-pres-tab" data-tab="presentations">Presentations (${state.presentations.length})</button>
      <button type="button" class="tab-btn ${!isPres ? 'active' : ''}" data-action="set-pres-tab" data-tab="communication">Communication Practice (${state.communications.length})</button>
    </div>

    ${isPres ? renderPresentationsTab() : renderCommunicationTab()}
  `;
}

function renderPresentationsTab() {
  const editing = ui.editingPresentationId ? state.presentations.find(p => p.id === ui.editingPresentationId) : null;
  const list = [...state.presentations].sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  const delivered = list.filter(p => p.deliveryStatus === 'Delivered').length;
  const avgConf = list.length ? avg(list.map(p => numVal(p.confidence, 0))) : null;
  const avgClarity = list.length ? avg(list.map(p => numVal(p.clarity, 0))) : null;

  return `
    <div class="grid grid-4 mb-4">
      <div class="kpi-card card-compact"><div class="kpi-label">Total Presentations</div><div class="kpi-value">${list.length}</div></div>
      <div class="kpi-card card-compact"><div class="kpi-label">Delivered</div><div class="kpi-value">${delivered}</div></div>
      <div class="kpi-card card-compact"><div class="kpi-label">Avg Confidence</div><div class="kpi-value">${avgConf !== null ? avgConf.toFixed(1) + '/10' : '—'}</div></div>
      <div class="kpi-card card-compact"><div class="kpi-label">Avg Clarity</div><div class="kpi-value">${avgClarity !== null ? avgClarity.toFixed(1) + '/10' : '—'}</div></div>
    </div>

    <div class="card mb-4">
      <h3 class="card-title mb-3">${icon('presentation')} 6-Part Presentation Structure</h3>
      <div class="framework-grid">
        ${PRESENTATION_FRAMEWORK.map(f => `
          <div class="framework-step">
            <div class="framework-step-num">Step ${f.num}</div>
            <div class="framework-step-name">${esc(f.name)}</div>
            <div class="framework-step-tip">${esc(f.tip)}</div>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="card mb-4">
      <div class="card-header">
        <h3 class="card-title">${editing ? 'Edit Presentation' : 'Add Presentation'}</h3>
        ${editing ? `<button type="button" class="btn btn-ghost btn-sm" data-action="cancel-edit-pres">Cancel</button>` : ''}
      </div>
      <form id="presentation-form" class="form-grid-3">
        <div class="field form-full"><label>Presentation Topic *</label><input type="text" id="pres-topic" class="input" required value="${esc(editing?.topic || '')}" placeholder="e.g., How Neural Networks Learn"></div>
        <div class="field"><label>Date *</label><input type="date" id="pres-date" class="input" required value="${esc(editing?.date || todayISO())}"></div>
        <div class="field"><label>Duration (min)</label><input type="number" step="0.5" min="0.5" id="pres-duration" class="input" value="${esc(editing?.duration || '')}" placeholder="5"></div>
        <div class="field"><label>Audience Type</label>
          <select id="pres-audience" class="select">
            ${['Solo practice', 'Friends / Classmates', 'Professor / Mentor', 'Seminar / Class', 'Interview Panel', 'Online Audience'].map(o => `<option ${editing?.audience === o ? 'selected' : ''}>${o}</option>`).join('')}
          </select>
        </div>
        <div class="field"><label>Preparation Status</label>
          <select id="pres-prep" class="select">
            ${['Not started', 'Outlining', 'Practicing', 'Ready'].map(o => `<option ${editing?.prepStatus === o ? 'selected' : ''}>${o}</option>`).join('')}
          </select>
        </div>
        <div class="field"><label>Delivery Status</label>
          <select id="pres-delivery" class="select">
            ${['Planned', 'Rehearsed', 'Delivered'].map(o => `<option ${editing?.deliveryStatus === o ? 'selected' : ''}>${o}</option>`).join('')}
          </select>
        </div>
        <div class="field"><label>Confidence (1–10)</label><div class="range-wrap"><input type="range" min="1" max="10" id="pres-conf" value="${editing?.confidence || 5}"><span class="range-val" id="pres-conf-val">${editing?.confidence || 5}/10</span></div></div>
        <div class="field"><label>Clarity (1–10)</label><div class="range-wrap"><input type="range" min="1" max="10" id="pres-clarity" value="${editing?.clarity || 5}"><span class="range-val" id="pres-clarity-val">${editing?.clarity || 5}/10</span></div></div>
        <div class="field form-full"><label>Outline Notes (Hook → Intro → Problem → Explanation → Example → Conclusion)</label><textarea id="pres-outline" class="textarea" placeholder="Draft your 6-part structure...">${esc(editing?.outline || '')}</textarea></div>
        <div class="field"><label>Feedback Received</label><textarea id="pres-feedback" class="textarea" placeholder="Self-review or audience comments...">${esc(editing?.feedback || '')}</textarea></div>
        <div class="field"><label>Areas for Improvement</label><textarea id="pres-improve" class="textarea" placeholder="Pace, eye contact, transitions...">${esc(editing?.improvements || '')}</textarea></div>
        <div class="field form-full" style="align-items:flex-end"><button type="submit" class="btn btn-primary">${icon('check')} ${editing ? 'Update Presentation' : 'Save Presentation'}</button></div>
      </form>
    </div>

    <div class="card">
      <h3 class="card-title mb-3">Presentation History</h3>
      ${!list.length
        ? emptyStateHtml('presentation', 'No presentations logged yet', 'Plan and review your presentations using the 6-part structure above.')
        : `<div class="record-list">${list.map(p => `
            <div class="record-item">
              <div class="record-item-main">
                <div class="record-item-title">
                  ${esc(p.topic)}
                  <span class="badge badge-neutral">${esc(p.prepStatus)}</span>
                  <span class="badge ${p.deliveryStatus === 'Delivered' ? 'badge-success' : 'badge-accent'}">${esc(p.deliveryStatus)}</span>
                </div>
                <div class="record-item-meta">
                  <span>${formatReadableDate(p.date)}</span>
                  <span>${numVal(p.duration, 0)} min</span>
                  <span>${esc(p.audience)}</span>
                  <span>Confidence: ${ratingBadge(p.confidence)}</span>
                  <span>Clarity: ${ratingBadge(p.clarity)}</span>
                </div>
                ${p.outline ? `<div class="record-item-body"><strong>Outline:</strong> ${esc(p.outline)}</div>` : ''}
                ${p.feedback ? `<div class="record-item-body"><strong>Feedback:</strong> ${esc(p.feedback)}</div>` : ''}
                ${p.improvements ? `<div class="record-item-body"><strong>Improve:</strong> ${esc(p.improvements)}</div>` : ''}
              </div>
              <div class="record-item-actions">
                <button type="button" class="icon-btn" data-action="edit-pres" data-id="${p.id}" title="Edit">${icon('edit')}</button>
                <button type="button" class="icon-btn" data-action="delete-pres" data-id="${p.id}" title="Delete">${icon('trash')}</button>
              </div>
            </div>
          `).join('')}</div>`
      }
    </div>
  `;
}

function renderCommunicationTab() {
  const editing = ui.editingCommId ? state.communications.find(c => c.id === ui.editingCommId) : null;
  const list = [...state.communications].sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  const totalConv = list.reduce((s, c) => s + numVal(c.count, 1), 0);
  const totalMin = list.reduce((s, c) => s + numVal(c.duration, 0), 0);

  return `
    <div class="grid grid-3 mb-4">
      <div class="kpi-card card-compact"><div class="kpi-label">Logged Interactions</div><div class="kpi-value">${totalConv}</div></div>
      <div class="kpi-card card-compact"><div class="kpi-label">Total Minutes</div><div class="kpi-value">${totalMin} min</div></div>
      <div class="kpi-card card-compact"><div class="kpi-label">Avg Confidence</div><div class="kpi-value">${list.length ? avg(list.map(c => numVal(c.confidence, 0))).toFixed(1) + '/10' : '—'}</div></div>
    </div>

    <div class="card mb-4">
      <div class="card-header">
        <h3 class="card-title">${editing ? 'Edit Communication Record' : 'Log Real-World Communication'}</h3>
        ${editing ? `<button type="button" class="btn btn-ghost btn-sm" data-action="cancel-edit-comm">Cancel</button>` : ''}
      </div>
      <form id="comm-form" class="form-grid-3">
        <div class="field"><label>Date *</label><input type="date" id="comm-date" class="input" required value="${esc(editing?.date || todayISO())}"></div>
        <div class="field"><label>Communication Type *</label>
          <select id="comm-type" class="select" required>
            ${COMMUNICATION_TYPES.map(t => `<option value="${esc(t)}" ${editing?.type === t ? 'selected' : ''}>${esc(t)}</option>`).join('')}
          </select>
        </div>
        <div class="field"><label>Duration (min) *</label><input type="number" step="0.5" min="1" id="comm-duration" class="input" required value="${esc(editing?.duration || '')}" placeholder="10"></div>
        <div class="field"><label>Conversation Count</label><input type="number" min="1" id="comm-count" class="input" value="${esc(editing?.count || 1)}"></div>
        <div class="field"><label>Confidence (1–10)</label><div class="range-wrap"><input type="range" min="1" max="10" id="comm-conf" value="${editing?.confidence || 5}"><span class="range-val" id="comm-conf-val">${editing?.confidence || 5}/10</span></div></div>
        <div class="field"><label>Topic / Context</label><input type="text" id="comm-topic" class="input" value="${esc(editing?.topic || '')}" placeholder="e.g., Explained DBMS normalization"></div>
        <div class="field form-full"><label>Reflection</label><textarea id="comm-reflection" class="textarea" placeholder="How did you handle questions, pauses, or disagreements?">${esc(editing?.reflection || '')}</textarea></div>
        <div class="field form-full" style="align-items:flex-end"><button type="submit" class="btn btn-primary">${icon('check')} ${editing ? 'Update Record' : 'Log Interaction'}</button></div>
      </form>
    </div>

    <div class="card">
      <h3 class="card-title mb-3">Communication History</h3>
      ${!list.length
        ? emptyStateHtml('mic', 'No conversations logged yet', 'Track real conversations, mock interviews, and technical explanations here.')
        : `<div class="record-list">${list.map(c => `
            <div class="record-item">
              <div class="record-item-main">
                <div class="record-item-title">${esc(c.topic || c.type)} <span class="badge badge-info">${esc(c.type)}</span></div>
                <div class="record-item-meta">
                  <span>${formatReadableDate(c.date)}</span>
                  <span>Count: ${numVal(c.count, 1)}</span>
                  <span>${numVal(c.duration, 0)} min</span>
                  <span>Confidence: ${ratingBadge(c.confidence)}</span>
                </div>
                ${c.reflection ? `<div class="record-item-body">${esc(c.reflection)}</div>` : ''}
              </div>
              <div class="record-item-actions">
                <button type="button" class="icon-btn" data-action="edit-comm" data-id="${c.id}" title="Edit">${icon('edit')}</button>
                <button type="button" class="icon-btn" data-action="delete-comm" data-id="${c.id}" title="Delete">${icon('trash')}</button>
              </div>
            </div>
          `).join('')}</div>`
      }
    </div>
  `;
}

// ============================================================================
// 16. PAGE RENDERER 8: LISTENING & SHADOWING TRACKER
// ============================================================================

function renderListeningShadowingPage(root) {
  const isListen = ui.lsTab === 'listening';
  root.innerHTML = `
    <div class="page-header">
      <div class="page-header-left">
        <h2>Listening &amp; Shadowing Tracker</h2>
        <p>Train real-time comprehension, rhythm, stress, intonation, and connected speech</p>
      </div>
    </div>

    <div class="callout callout-info mb-4">${icon('info')}<div><strong>Remember:</strong> The goal is clear, understandable English — not copying a foreign accent.</div></div>

    <div class="tabs">
      <button type="button" class="tab-btn ${isListen ? 'active' : ''}" data-action="set-ls-tab" data-tab="listening">Listening Tracker (${state.listeningLogs.length})</button>
      <button type="button" class="tab-btn ${!isListen ? 'active' : ''}" data-action="set-ls-tab" data-tab="shadowing">Shadowing Tracker (${state.shadowingLogs.length})</button>
    </div>

    ${isListen ? renderListeningTab() : renderShadowingTab()}
  `;

  if (!isListen) initShadowingChart();
}

function renderListeningTab() {
  const editing = ui.editingListeningId ? state.listeningLogs.find(l => l.id === ui.editingListeningId) : null;
  const list = [...state.listeningLogs].sort((a, b) => (b.date || '').localeCompare(a.date || ''));

  return `
    <div class="card mb-4">
      <div class="card-header">
        <h3 class="card-title">${editing ? 'Edit Listening Log' : 'Add Listening Practice'}</h3>
        ${editing ? `<button type="button" class="btn btn-ghost btn-sm" data-action="cancel-edit-listen">Cancel</button>` : ''}
      </div>
      <form id="listening-form" class="form-grid-3">
        <div class="field"><label>Date *</label><input type="date" id="lis-date" class="input" required value="${esc(editing?.date || todayISO())}"></div>
        <div class="field"><label>Audio/Video Source *</label><input type="text" id="lis-source" class="input" required value="${esc(editing?.source || '')}" placeholder="BBC 6 Minute English / TED"></div>
        <div class="field"><label>Speaker</label><input type="text" id="lis-speaker" class="input" value="${esc(editing?.speaker || '')}" placeholder="Speaker / Host"></div>
        <div class="field form-full"><label>Topic *</label><input type="text" id="lis-topic" class="input" required value="${esc(editing?.topic || '')}" placeholder="Episode or talk title"></div>
        <div class="field"><label>Duration (min) *</label><input type="number" step="0.5" min="1" id="lis-duration" class="input" required value="${esc(editing?.duration || '')}" placeholder="6"></div>
        <div class="field"><label>Accent</label>
          <select id="lis-accent" class="select">
            ${['British', 'American', 'Indian', 'Australian', 'Mixed / Global', 'Other'].map(o => `<option ${editing?.accent === o ? 'selected' : ''}>${o}</option>`).join('')}
          </select>
        </div>
        <div class="field"><label>Understanding (1–10)</label><div class="range-wrap"><input type="range" min="1" max="10" id="lis-rating" value="${editing?.understanding || 6}"><span class="range-val" id="lis-rating-val">${editing?.understanding || 6}/10</span></div></div>
        <div class="field form-full"><label>New Phrases / Missed Words</label><input type="text" id="lis-phrases" class="input" value="${esc(editing?.newPhrases || '')}" placeholder="Phrases noticed while listening..."></div>
        <div class="field form-full"><label>Summary</label><textarea id="lis-summary" class="textarea" placeholder="2–3 sentence comprehension summary...">${esc(editing?.summary || '')}</textarea></div>
        <div class="field form-full" style="align-items:flex-end"><button type="submit" class="btn btn-primary">${icon('check')} ${editing ? 'Update Log' : 'Save Listening Log'}</button></div>
      </form>
    </div>

    <div class="card">
      <h3 class="card-title mb-3">Listening History</h3>
      ${!list.length
        ? emptyStateHtml('headphones', 'No listening logs yet', 'Track podcasts, talks, and technical videos with your comprehension rating.')
        : `<div class="record-list">${list.map(l => `
            <div class="record-item">
              <div class="record-item-main">
                <div class="record-item-title">${esc(l.topic)} <span class="badge badge-neutral">${esc(l.accent)}</span> ${ratingBadge(l.understanding)}</div>
                <div class="record-item-meta"><span>${formatReadableDate(l.date)}</span><span>${esc(l.source)}${l.speaker ? ` • ${esc(l.speaker)}` : ''}</span><span>${numVal(l.duration, 0)} min</span></div>
                ${l.newPhrases ? `<div class="record-item-body"><strong>Phrases:</strong> ${esc(l.newPhrases)}</div>` : ''}
                ${l.summary ? `<div class="record-item-body">${esc(l.summary)}</div>` : ''}
              </div>
              <div class="record-item-actions">
                <button type="button" class="icon-btn" data-action="edit-listen" data-id="${l.id}" title="Edit">${icon('edit')}</button>
                <button type="button" class="icon-btn" data-action="delete-listen" data-id="${l.id}" title="Delete">${icon('trash')}</button>
              </div>
            </div>
          `).join('')}</div>`
      }
    </div>
  `;
}

function renderShadowingTab() {
  const editing = ui.editingShadowingId ? state.shadowingLogs.find(s => s.id === ui.editingShadowingId) : null;
  const list = [...state.shadowingLogs].sort((a, b) => (b.date || '').localeCompare(a.date || ''));

  return `
    <div class="grid grid-equal-aside mb-4">
      <div class="card">
        <h3 class="card-title mb-2">Weekly Shadowing Consistency</h3>
        <p class="card-subtitle mb-3">Sessions logged per week (shadowing logs + daily checklist)</p>
        <div class="chart-box chart-box-sm"><canvas id="chart-shadow-weekly"></canvas></div>
      </div>
      <div class="card">
        <h3 class="card-title mb-2">Pronunciation Focus Categories</h3>
        <div class="flex flex-wrap gap-2 mt-3">
          ${PRONUNCIATION_CATEGORIES.map(cat => {
            const cnt = state.shadowingLogs.filter(s => s.category === cat).length;
            return `<span class="badge badge-neutral" style="padding:6px 12px;font-size:12.5px">${esc(cat)}: <strong>${cnt}</strong></span>`;
          }).join('')}
        </div>
        <p class="text-xs text-muted mt-3 mb-0">Tip: Record one 45-second clip once a week and compare sentence stress, pausing, and clarity against the original speaker.</p>
      </div>
    </div>

    <div class="card mb-4">
      <div class="card-header">
        <h3 class="card-title">${editing ? 'Edit Shadowing Log' : 'Add Shadowing Session'}</h3>
        ${editing ? `<button type="button" class="btn btn-ghost btn-sm" data-action="cancel-edit-shadow">Cancel</button>` : ''}
      </div>
      <form id="shadowing-form" class="form-grid-3">
        <div class="field"><label>Date *</label><input type="date" id="shd-date" class="input" required value="${esc(editing?.date || todayISO())}"></div>
        <div class="field"><label>Audio Source *</label><input type="text" id="shd-source" class="input" required value="${esc(editing?.source || '')}" placeholder="TED Talk clip / Podcast"></div>
        <div class="field"><label>Speaker</label><input type="text" id="shd-speaker" class="input" value="${esc(editing?.speaker || '')}" placeholder="Speaker name"></div>
        <div class="field"><label>Clip Duration (sec)</label><input type="number" min="5" max="600" id="shd-clip" class="input" value="${esc(editing?.clipDuration || '')}" placeholder="45"></div>
        <div class="field"><label>Practice Duration (min) *</label><input type="number" step="0.5" min="1" id="shd-practice" class="input" required value="${esc(editing?.practiceDuration || '')}" placeholder="10"></div>
        <div class="field"><label>Repetitions</label><input type="number" min="1" max="50" id="shd-reps" class="input" value="${esc(editing?.repetitions || '')}" placeholder="6"></div>
        <div class="field"><label>Pronunciation Focus</label>
          <select id="shd-cat" class="select">
            ${PRONUNCIATION_CATEGORIES.map(c => `<option ${editing?.category === c ? 'selected' : ''}>${c}</option>`).join('')}
          </select>
        </div>
        <div class="field"><label>Difficulty</label>
          <select id="shd-diff" class="select">
            ${['Easy', 'Medium', 'Challenging', 'Hard'].map(o => `<option ${editing?.difficulty === o ? 'selected' : ''}>${o}</option>`).join('')}
          </select>
        </div>
        <div class="field"><label>Transcript Available?</label>
          <select id="shd-transcript" class="select">
            <option value="Yes" ${editing?.transcript === 'Yes' ? 'selected' : ''}>Yes</option>
            <option value="No" ${editing?.transcript === 'No' ? 'selected' : ''}>No</option>
          </select>
        </div>
        <div class="field form-full"><label>Recording Reference / URL</label><input type="text" id="shd-ref" class="input" value="${esc(editing?.recordingRef || '')}" placeholder="Optional file reference or link"></div>
        <div class="field form-full"><label>Improvement Notes</label><textarea id="shd-notes" class="textarea" placeholder="Which sounds, word stress, or rhythm patterns felt tricky?">${esc(editing?.notes || '')}</textarea></div>
        <div class="field form-full" style="align-items:flex-end"><button type="submit" class="btn btn-primary">${icon('check')} ${editing ? 'Update Log' : 'Save Shadowing Log'}</button></div>
      </form>
    </div>

    <div class="card">
      <h3 class="card-title mb-3">Shadowing History</h3>
      ${!list.length
        ? emptyStateHtml('headphones', 'No shadowing logs yet', 'Log your shadowing sessions to track consistency and pronunciation focus.')
        : `<div class="record-list">${list.map(s => `
            <div class="record-item">
              <div class="record-item-main">
                <div class="record-item-title">${esc(s.source)} <span class="badge badge-accent">${esc(s.category)}</span> <span class="badge badge-neutral">${esc(s.difficulty)}</span></div>
                <div class="record-item-meta"><span>${formatReadableDate(s.date)}</span>${s.speaker ? `<span>${esc(s.speaker)}</span>` : ''}<span>Clip: ${numVal(s.clipDuration, 0)}s</span><span>${numVal(s.repetitions, 0)} reps</span><span>${numVal(s.practiceDuration, 0)} min</span><span>Transcript: ${esc(s.transcript)}</span></div>
                ${s.notes ? `<div class="record-item-body">${esc(s.notes)}</div>` : ''}
              </div>
              <div class="record-item-actions">
                <button type="button" class="icon-btn" data-action="edit-shadow" data-id="${s.id}" title="Edit">${icon('edit')}</button>
                <button type="button" class="icon-btn" data-action="delete-shadow" data-id="${s.id}" title="Delete">${icon('trash')}</button>
              </div>
            </div>
          `).join('')}</div>`
      }
    </div>
  `;
}

function initShadowingChart() {
  const c = getThemeColors();
  const curW = getWeekStartISO(todayISO());
  const weeks = Array.from({ length: 6 }, (_, i) => addDaysISO(curW, -(5 - i) * 7));
  renderChart('chart-shadow-weekly', {
    type: 'bar',
    data: {
      labels: weeks.map(w => formatShortDate(w)),
      datasets: [{
        label: 'Shadowing Sessions',
        data: weeks.map(w => {
          const dates = getWeekDates(w);
          const set = new Set(dates);
          const logs = state.shadowingLogs.filter(s => set.has(s.date)).length;
          const chk = dates.filter(d => state.dailyChecklists[d]?.activities?.shadowing?.completed).length;
          return Math.max(logs, chk);
        }),
        backgroundColor: c.info,
        borderRadius: 5
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { display: false }, ticks: { color: c.muted } },
        y: { beginAtZero: true, ticks: { stepSize: 1, color: c.muted }, grid: { color: c.grid } }
      }
    }
  });
}

// ============================================================================
// 17. PAGE RENDERER 9: VOCABULARY & GRAMMAR MANAGER
// ============================================================================

function computeNextReview(status, prevInterval = 1) {
  const today = todayISO();
  if (status === 'New') return addDaysISO(today, 1);
  if (status === 'Needs revision') return addDaysISO(today, 1);
  if (status === 'Learning') return addDaysISO(today, 3);
  if (status === 'Comfortable') {
    const next = prevInterval >= 14 ? 30 : prevInterval >= 7 ? 14 : 7;
    return addDaysISO(today, next);
  }
  return addDaysISO(today, 1);
}

function renderVocabGrammarPage(root) {
  const isVocab = ui.vgTab === 'vocabulary';
  root.innerHTML = `
    <div class="page-header">
      <div class="page-header-left">
        <h2>Vocabulary &amp; Grammar Manager</h2>
        <p>Prioritize usable phrases &amp; collocations with spaced repetition, plus track recurring grammar patterns</p>
      </div>
    </div>

    <div class="tabs">
      <button type="button" class="tab-btn ${isVocab ? 'active' : ''}" data-action="set-vg-tab" data-tab="vocabulary">Vocabulary Database (${state.vocabulary.length})</button>
      <button type="button" class="tab-btn ${!isVocab ? 'active' : ''}" data-action="set-vg-tab" data-tab="grammar">Grammar Tracker (${state.grammarMistakes.length} mistakes)</button>
    </div>

    ${isVocab ? renderVocabTab() : renderGrammarTab()}
  `;
}

function renderVocabTab() {
  const today = todayISO();
  const learnedToday = state.vocabulary.filter(v => v.dateLearned === today).length;
  const dueList = state.vocabulary.filter(v => !v.nextReview || v.nextReview <= today);
  const comfortableCount = state.vocabulary.filter(v => v.status === 'Comfortable').length;
  const editing = ui.editingVocabId ? state.vocabulary.find(v => v.id === ui.editingVocabId) : null;
  const currentCard = dueList.length ? dueList[ui.flashcardIndex % dueList.length] : null;
  const goal = state.settings.dailyVocabTarget || 5;

  return `
    <div class="grid grid-4 mb-4">
      <div class="kpi-card card-compact"><div class="kpi-label">Today's Goal</div><div class="kpi-value tabular">${learnedToday} / ${goal}</div><div class="kpi-sub">Phrases added today</div></div>
      <div class="kpi-card card-compact"><div class="kpi-label">Total Phrases</div><div class="kpi-value tabular">${state.vocabulary.length}</div><div class="kpi-sub">In personal bank</div></div>
      <div class="kpi-card card-compact"><div class="kpi-label">Due for Revision</div><div class="kpi-value tabular">${dueList.length}</div><div class="kpi-sub">Spaced repetition queue</div></div>
      <div class="kpi-card card-compact"><div class="kpi-label">Comfortable</div><div class="kpi-value tabular">${comfortableCount}</div><div class="kpi-sub">Ready for active speech</div></div>
    </div>

    ${currentCard ? `
      <div class="card mb-4">
        <div class="card-header">
          <h3 class="card-title">${icon('sparkles')} Spaced Repetition Review Queue (${dueList.length} due)</h3>
          <span class="badge badge-warning">Status: ${esc(currentCard.status)}</span>
        </div>
        <div class="flashcard">
          <div class="flashcard-term">${esc(currentCard.phrase)}</div>
          <p class="text-sm text-muted mb-2">Try saying a natural sentence aloud using this phrase before revealing.</p>
          ${ui.flashcardRevealed
            ? `<div class="flashcard-reveal">
                <div><strong>Meaning:</strong> ${esc(currentCard.meaning)}</div>
                ${currentCard.example ? `<div class="mt-2"><strong>Example:</strong> ${esc(currentCard.example)}</div>` : ''}
                ${currentCard.mySentence ? `<div class="mt-2"><strong>My sentence:</strong> ${esc(currentCard.mySentence)}</div>` : ''}
              </div>
              <div class="flex gap-2 justify-between flex-wrap mt-4" style="justify-content:center">
                <button type="button" class="btn btn-danger btn-sm" data-action="srs-review" data-id="${currentCard.id}" data-status="Needs revision">Needs revision (1d)</button>
                <button type="button" class="btn btn-secondary btn-sm" data-action="srs-review" data-id="${currentCard.id}" data-status="Learning">Learning (3d)</button>
                <button type="button" class="btn btn-success btn-sm" data-action="srs-review" data-id="${currentCard.id}" data-status="Comfortable">Comfortable (7–30d)</button>
              </div>`
            : `<button type="button" class="btn btn-primary btn-sm mt-2" data-action="srs-reveal">Reveal Meaning &amp; Examples</button>`
          }
        </div>
      </div>
    ` : ''}

    <div class="card mb-4">
      <div class="card-header">
        <h3 class="card-title">${editing ? 'Edit Phrase' : 'Add New Word or Phrase'}</h3>
        ${editing ? `<button type="button" class="btn btn-ghost btn-sm" data-action="cancel-edit-vocab">Cancel</button>` : ''}
      </div>
      <form id="vocab-form" class="form-grid">
        <div class="field"><label>Word or Phrase (prefer collocations) *</label><input type="text" id="voc-phrase" class="input" required value="${esc(editing?.phrase || '')}" placeholder="e.g., break the ice, on the same page"></div>
        <div class="field"><label>Date Learned</label><input type="date" id="voc-date" class="input" value="${esc(editing?.dateLearned || todayISO())}"></div>
        <div class="field form-full"><label>Meaning *</label><input type="text" id="voc-meaning" class="input" required value="${esc(editing?.meaning || '')}" placeholder="Simple English explanation (avoid direct translation)"></div>
        <div class="field"><label>Example Sentence</label><input type="text" id="voc-example" class="input" value="${esc(editing?.example || '')}" placeholder="Natural context sentence..."></div>
        <div class="field"><label>My Own Sentence</label><input type="text" id="voc-own" class="input" value="${esc(editing?.mySentence || '')}" placeholder="A sentence about your own life or work..."></div>
        <div class="field"><label>Review Status</label>
          <select id="voc-status" class="select">
            ${['New', 'Learning', 'Needs revision', 'Comfortable'].map(s => `<option ${editing?.status === s ? 'selected' : ''}>${s}</option>`).join('')}
          </select>
        </div>
        <div class="field" style="justify-content:flex-end"><button type="submit" class="btn btn-primary">${icon('check')} ${editing ? 'Update Phrase' : 'Add Phrase'}</button></div>
      </form>
    </div>

    <div class="card">
      <div class="card-header">
        <h3 class="card-title">Vocabulary Library</h3>
        <div class="flex gap-2 flex-wrap">
          <input type="search" id="voc-search" class="input input-sm" style="width:190px" placeholder="Search phrases...">
          <select id="voc-filter" class="select select-sm" style="width:150px">
            <option value="ALL">All Statuses</option>
            <option value="DUE">Due Today</option>
            <option value="New">New</option>
            <option value="Learning">Learning</option>
            <option value="Needs revision">Needs revision</option>
            <option value="Comfortable">Comfortable</option>
          </select>
        </div>
      </div>
      <div id="voc-table-wrap">
        ${renderVocabListHtml(state.vocabulary)}
      </div>
    </div>
  `;
}

function renderVocabListHtml(list) {
  if (!list.length) {
    return emptyStateHtml('book-open', 'No phrases found', 'Add natural phrases and collocations to build active speaking vocabulary.');
  }
  const sorted = [...list].sort((a, b) => (b.dateLearned || '').localeCompare(a.dateLearned || ''));
  return `
    <div class="table-wrap">
      <table class="table">
        <thead>
          <tr><th>Phrase</th><th>Meaning &amp; Example</th><th>Learned</th><th>Next Review</th><th>Status</th><th>Actions</th></tr>
        </thead>
        <tbody>
          ${sorted.map(v => {
            const cls = v.status === 'Comfortable' ? 'badge-success' : v.status === 'Needs revision' ? 'badge-danger' : v.status === 'Learning' ? 'badge-info' : 'badge-neutral';
            return `
              <tr>
                <td><strong>${esc(v.phrase)}</strong></td>
                <td>
                  <div>${esc(v.meaning)}</div>
                  ${v.mySentence ? `<div class="text-xs text-muted mt-1">My sentence: ${esc(v.mySentence)}</div>` : v.example ? `<div class="text-xs text-muted mt-1">${esc(v.example)}</div>` : ''}
                </td>
                <td class="text-sm text-muted tabular">${formatShortDate(v.dateLearned)}</td>
                <td class="text-sm text-muted tabular">${v.nextReview ? formatShortDate(v.nextReview) : 'Today'}</td>
                <td><span class="badge ${cls}">${esc(v.status)}</span></td>
                <td>
                  <div class="flex gap-1">
                    <button type="button" class="icon-btn" style="width:28px;height:28px" data-action="edit-vocab" data-id="${v.id}" title="Edit">${icon('edit')}</button>
                    <button type="button" class="icon-btn" style="width:28px;height:28px" data-action="delete-vocab" data-id="${v.id}" title="Delete">${icon('trash')}</button>
                  </div>
                </td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    </div>
  `;
}

function renderGrammarTab() {
  const editing = ui.editingMistakeId ? state.grammarMistakes.find(m => m.id === ui.editingMistakeId) : null;
  const mistakes = [...state.grammarMistakes].sort((a, b) => (b.date || '').localeCompare(a.date || ''));

  return `
    <div class="card mb-4">
      <h3 class="card-title mb-3">Grammar Topics Mastery</h3>
      <div class="table-wrap">
        <table class="table">
          <thead><tr><th>Grammar Topic</th><th>Focus</th><th>Status</th><th>Practice Notes</th></tr></thead>
          <tbody>
            ${GRAMMAR_TOPICS.map(t => {
              const st = state.grammarTopics[t.id] || { status: 'Not started', notes: '' };
              return `
                <tr>
                  <td><strong>${esc(t.name)}</strong></td>
                  <td class="text-xs text-muted">${esc(t.hint)}</td>
                  <td style="width:160px">
                    <select class="select select-sm" data-action="grammar-topic-status" data-topic-id="${t.id}">
                      ${['Not started', 'Learning', 'Practicing', 'Comfortable'].map(opt => `<option ${st.status === opt ? 'selected' : ''}>${opt}</option>`).join('')}
                    </select>
                  </td>
                  <td style="min-width:200px">
                    <input type="text" class="input input-sm" data-action="grammar-topic-notes" data-topic-id="${t.id}" value="${esc(st.notes || '')}" placeholder="Write a pattern or example...">
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>

    <div class="card mb-4">
      <div class="card-header">
        <h3 class="card-title">${editing ? 'Edit Mistake Record' : 'Recurring Mistakes Tracker'}</h3>
        ${editing ? `<button type="button" class="btn btn-ghost btn-sm" data-action="cancel-edit-mistake">Cancel</button>` : ''}
      </div>
      <form id="mistake-form" class="form-grid">
        <div class="field"><label>Incorrect Sentence *</label><input type="text" id="mst-wrong" class="input" required value="${esc(editing?.incorrect || '')}" placeholder="e.g., I am working here since 2 years."></div>
        <div class="field"><label>Corrected Sentence *</label><input type="text" id="mst-right" class="input" required value="${esc(editing?.corrected || '')}" placeholder="e.g., I have been working here for 2 years."></div>
        <div class="field"><label>Grammar Category</label>
          <select id="mst-cat" class="select">
            ${GRAMMAR_TOPICS.map(t => `<option ${editing?.category === t.name ? 'selected' : ''}>${esc(t.name)}</option>`).join('')}
            <option ${editing?.category === 'Other' ? 'selected' : ''}>Other</option>
          </select>
        </div>
        <div class="field"><label>Date</label><input type="date" id="mst-date" class="input" value="${esc(editing?.date || todayISO())}"></div>
        <div class="field"><label>Review Status</label>
          <select id="mst-status" class="select">
            ${['Needs review', 'Improved', 'Mastered'].map(s => `<option ${editing?.status === s ? 'selected' : ''}>${s}</option>`).join('')}
          </select>
        </div>
        <div class="field" style="justify-content:flex-end"><button type="submit" class="btn btn-primary">${icon('check')} ${editing ? 'Update Mistake' : 'Log Mistake'}</button></div>
      </form>
    </div>

    <div class="card">
      <h3 class="card-title mb-3">Logged Mistakes (${mistakes.length})</h3>
      ${!mistakes.length
        ? emptyStateHtml('check-square', 'No mistakes logged yet', 'Catching and fixing recurring errors is one of the fastest paths to accuracy.')
        : `<div class="record-list">${mistakes.map(m => `
            <div class="record-item">
              <div class="record-item-main">
                <div class="text-sm"><span style="color:var(--danger-text);text-decoration:line-through">${esc(m.incorrect)}</span> → <strong style="color:var(--success-text)">${esc(m.corrected)}</strong></div>
                <div class="record-item-meta mt-1">
                  <span>${esc(m.category)}</span>
                  <span>${formatReadableDate(m.date)}</span>
                  <span class="badge ${m.status === 'Mastered' ? 'badge-success' : m.status === 'Improved' ? 'badge-info' : 'badge-warning'}">${esc(m.status)}</span>
                </div>
              </div>
              <div class="record-item-actions">
                <button type="button" class="icon-btn" data-action="edit-mistake" data-id="${m.id}">${icon('edit')}</button>
                <button type="button" class="icon-btn" data-action="delete-mistake" data-id="${m.id}">${icon('trash')}</button>
              </div>
            </div>
          `).join('')}</div>`
      }
    </div>
  `;
}

// ============================================================================
// 18. PAGE RENDERER 10: PROGRESS ANALYTICS
// ============================================================================

function renderAnalyticsPage(root) {
  const w1 = getWindowMetrics(1, 7);      // Day 1 baseline window
  const w30 = getWindowMetrics(24, 34);   // Around Day 30
  const w60 = getWindowMetrics(54, 64);   // Around Day 60
  const w90 = getWindowMetrics(83, 95);   // Around Day 90

  const metricsRows = [
    { key: 'speakingDuration', label: 'Speaking Duration (min)', type: 'Calculated', unit: 'min', higherBetter: true },
    { key: 'fillersPerMin', label: 'Filler Words / min', type: 'Calculated', unit: '/min', higherBetter: false },
    { key: 'pauses', label: 'Avg Pauses / Session', type: 'Calculated', unit: '', higherBetter: false },
    { key: 'fluency', label: 'Fluency Rating (1–10)', type: 'Self-Assessment', unit: '', higherBetter: true },
    { key: 'confidence', label: 'Confidence Rating (1–10)', type: 'Self-Assessment', unit: '', higherBetter: true },
    { key: 'listening', label: 'Listening Rating (1–10)', type: 'Self-Assessment', unit: '', higherBetter: true },
    { key: 'presentation', label: 'Presentation Score (1–10)', type: 'Self-Assessment', unit: '', higherBetter: true }
  ];

  const fmtCell = (val, unit) => val === null || val === undefined ? '<span class="text-muted">—</span>' : `${val.toFixed(1)}${unit ? ' ' + unit : ''}`;
  const fmtDelta = (base, latest, higherBetter) => {
    if (base === null || latest === null || base === 0) return '<span class="delta-flat">Insufficient data</span>';
    const pct = ((latest - base) / base) * 100;
    if (Math.abs(pct) < 0.5) return '<span class="delta-flat">0%</span>';
    const good = higherBetter ? pct > 0 : pct < 0;
    const sign = pct > 0 ? '+' : '';
    return `<span class="${good ? 'delta-up' : 'delta-down'}">${sign}${pct.toFixed(0)}%</span>`;
  };

  // First vs Latest speaking session quick comparison (objective honesty)
  const spkSorted = [...state.speakingSessions].sort((a, b) => (a.date || '').localeCompare(b.date || ''));
  const hasFirstLatest = spkSorted.length >= 2;
  const firstSpk = hasFirstLatest ? spkSorted[0] : null;
  const latestSpk = hasFirstLatest ? spkSorted[spkSorted.length - 1] : null;

  root.innerHTML = `
    <div class="page-header">
      <div class="page-header-left">
        <h2>Progress Analytics</h2>
        <p>Honest, data-driven progress — calculated metrics and self-assessments are clearly separated</p>
      </div>
      <div class="page-header-actions">
        <span class="badge badge-info">Calculated Metric</span>
        <span class="badge badge-warning">Self-Assessment</span>
      </div>
    </div>

    <div class="card mb-4">
      <div class="card-header">
        <div>
          <h3 class="card-title">${icon('trending-up')} Actual Improvement Tracker (Day 1 → 30 → 60 → 90)</h3>
          <p class="card-subtitle">Never fabricated. Empty cells indicate no records exist in that time window yet.</p>
        </div>
      </div>
      <div class="table-wrap">
        <table class="table">
          <thead>
            <tr>
              <th>Metric</th>
              <th>Type</th>
              <th>Day 1 Window<br><span class="text-xs text-muted">(Days 1–7)</span></th>
              <th>Day 30 Window<br><span class="text-xs text-muted">(Days 24–34)</span></th>
              <th>Day 60 Window<br><span class="text-xs text-muted">(Days 54–64)</span></th>
              <th>Day 90 Window<br><span class="text-xs text-muted">(Days 83–95)</span></th>
              <th>Change vs Day 1</th>
            </tr>
          </thead>
          <tbody>
            ${metricsRows.map(m => {
              const latestVal = [w90[m.key], w60[m.key], w30[m.key]].find(v => v !== null) ?? null;
              return `
                <tr>
                  <td><strong>${esc(m.label)}</strong></td>
                  <td><span class="badge ${m.type === 'Calculated' ? 'badge-info' : 'badge-warning'}">${m.type}</span></td>
                  <td class="tabular">${fmtCell(w1[m.key], m.unit)}</td>
                  <td class="tabular">${fmtCell(w30[m.key], m.unit)}</td>
                  <td class="tabular">${fmtCell(w60[m.key], m.unit)}</td>
                  <td class="tabular">${fmtCell(w90[m.key], m.unit)}</td>
                  <td class="tabular">${fmtDelta(w1[m.key], latestVal, m.higherBetter)}</td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>

      ${hasFirstLatest ? `
        <div class="mt-4" style="padding:12px 14px;background:var(--bg-canvas);border:1px solid var(--border);border-radius:var(--radius-md)">
          <div class="text-xs fw-600 text-muted mb-2" style="text-transform:uppercase;letter-spacing:.04em">First Recorded Speaking Session (${formatShortDate(firstSpk.date)}) vs Latest (${formatShortDate(latestSpk.date)})</div>
          <div class="flex gap-4 flex-wrap text-sm tabular">
            <span>Duration: ${numVal(firstSpk.durationMin, 0)} → <strong>${numVal(latestSpk.durationMin, 0)} min</strong></span>
            <span>Pauses: ${numVal(firstSpk.pauses, 0)} → <strong>${numVal(latestSpk.pauses, 0)}</strong></span>
            <span>Fillers: ${numVal(firstSpk.fillers, 0)} → <strong>${numVal(latestSpk.fillers, 0)}</strong></span>
            <span>Fluency: ${numVal(firstSpk.fluency, 0)} → <strong>${numVal(latestSpk.fluency, 0)}/10</strong></span>
            <span>Confidence: ${numVal(firstSpk.confidence, 0)} → <strong>${numVal(latestSpk.confidence, 0)}/10</strong></span>
          </div>
        </div>
      ` : `<p class="text-sm text-muted mt-3 mb-0">Log at least 2 speaking sessions to unlock instant First vs Latest comparison.</p>`}
    </div>

    <div class="grid grid-2 mb-4">
      <div class="card">
        <h3 class="card-title mb-2">1. Daily Practice Consistency (Last 30 Days)</h3>
        <div class="chart-box"><canvas id="chart-an-consistency"></canvas></div>
      </div>
      <div class="card">
        <h3 class="card-title mb-2">2. Weekly Practice Duration (Last 8 Weeks)</h3>
        <div class="chart-box"><canvas id="chart-an-weekly"></canvas></div>
      </div>
      <div class="card">
        <h3 class="card-title mb-2">3. Monthly Skill Improvement <span class="badge badge-warning">Self-Assessment</span></h3>
        ${state.monthlyAssessments.length
          ? `<div class="chart-box"><canvas id="chart-an-monthly-skills"></canvas></div>`
          : emptyStateHtml('bar-chart-3', 'No monthly assessments yet', 'Save assessments in Monthly Review to compare skills over time.')
        }
      </div>
      <div class="card">
        <h3 class="card-title mb-2">4. Speaking Sessions Over Time <span class="badge badge-info">Calculated</span></h3>
        ${state.speakingSessions.length
          ? `<div class="chart-box"><canvas id="chart-an-speaking"></canvas></div>`
          : emptyStateHtml('mic', 'No speaking sessions yet', 'Log sessions in Speaking Practice Lab to see volume and duration trends.')
        }
      </div>
      <div class="card">
        <h3 class="card-title mb-2">5. Skill-Wise Radar Chart <span class="badge badge-warning">Self-Assessment</span></h3>
        ${state.monthlyAssessments.length
          ? `<div class="chart-box chart-box-lg"><canvas id="chart-an-radar"></canvas></div>`
          : emptyStateHtml('target', 'Radar awaits assessment', 'Complete a 10-skill assessment in Monthly Review to render your radar profile.')
        }
      </div>
      <div class="card">
        <h3 class="card-title mb-2">6. Vocabulary Growth (Cumulative) <span class="badge badge-info">Calculated</span></h3>
        ${state.vocabulary.length
          ? `<div class="chart-box chart-box-lg"><canvas id="chart-an-vocab"></canvas></div>`
          : emptyStateHtml('book-open', 'No vocabulary logged yet', 'Add phrases in Vocabulary & Grammar to track cumulative growth.')
        }
      </div>
    </div>

    <div class="grid grid-equal-aside">
      <div class="card">
        <h3 class="card-title mb-2">7. Presentation History Scores <span class="badge badge-warning">Self-Assessment</span></h3>
        ${state.presentations.length
          ? `<div class="chart-box"><canvas id="chart-an-pres"></canvas></div>`
          : emptyStateHtml('presentation', 'No presentations logged yet', 'Add presentations to visualize confidence and clarity over time.')
        }
      </div>
      <div class="card">
        <h3 class="card-title mb-2">8. 90-Day Practice Completion Heatmap</h3>
        <p class="card-subtitle mb-3">Click any day cell to inspect its checklist.</p>
        ${renderHeatmapGridHtml()}
      </div>
    </div>
  `;

  initAnalyticsCharts();
}

function initAnalyticsCharts() {
  const c = getThemeColors();

  // 1. Daily consistency (30 days)
  const last30 = Array.from({ length: 30 }, (_, i) => addDaysISO(todayISO(), -(29 - i)));
  renderChart('chart-an-consistency', {
    type: 'bar',
    data: {
      labels: last30.map(d => formatShortDate(d)),
      datasets: [{
        label: 'Completion %',
        data: last30.map(d => getDailySummary(d).completionPct),
        backgroundColor: last30.map(d => getDailySummary(d).completionPct >= 100 ? c.success : c.accent),
        borderRadius: 3
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { display: false }, ticks: { color: c.muted, maxTicksLimit: 10 } },
        y: { beginAtZero: true, max: 100, grid: { color: c.grid }, ticks: { color: c.muted } }
      }
    }
  });

  // 2. Weekly duration (8 weeks)
  const curW = getWeekStartISO(todayISO());
  const weeks = Array.from({ length: 8 }, (_, i) => addDaysISO(curW, -(7 - i) * 7));
  renderChart('chart-an-weekly', {
    type: 'bar',
    data: {
      labels: weeks.map(w => formatShortDate(w)),
      datasets: [{
        label: 'Minutes',
        data: weeks.map(w => getWeeklyStats(w).totalMinutes),
        backgroundColor: c.info,
        borderRadius: 5
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { display: false }, ticks: { color: c.muted } },
        y: { beginAtZero: true, grid: { color: c.grid }, ticks: { color: c.muted } }
      }
    }
  });

  // 3. Monthly skill improvement
  if (state.monthlyAssessments.length) {
    const byMonth = {};
    state.monthlyAssessments.forEach(a => {
      if (!byMonth[a.monthKey] || a.date > byMonth[a.monthKey].date) byMonth[a.monthKey] = a;
    });
    const months = Object.keys(byMonth).sort().slice(-3);
    const palette = [c.muted, c.info, c.accent];
    renderChart('chart-an-monthly-skills', {
      type: 'bar',
      data: {
        labels: SKILL_LIST.map(s => s.split(' ')[0]),
        datasets: months.map((m, idx) => ({
          label: formatMonthLabel(m).split(' ')[0],
          data: SKILL_LIST.map(s => numVal(byMonth[m].ratings[s], 0)),
          backgroundColor: palette[palette.length - months.length + idx] || c.accent,
          borderRadius: 4
        }))
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: { grid: { display: false }, ticks: { color: c.muted, font: { size: 10 } } },
          y: { beginAtZero: true, max: 10, grid: { color: c.grid }, ticks: { color: c.muted } }
        },
        plugins: { legend: { labels: { color: c.text, boxWidth: 10 } } }
      }
    });

    // 5. Radar chart (latest)
    const latest = getLatestMonthlyAssessment();
    renderChart('chart-an-radar', {
      type: 'radar',
      data: {
        labels: SKILL_LIST.map(s => s.replace(' comprehension', '').replace(' formation', '')),
        datasets: [{
          label: formatMonthLabel(latest.monthKey),
          data: SKILL_LIST.map(s => numVal(latest.ratings[s], 0)),
          borderColor: c.accent,
          backgroundColor: 'rgba(79,70,229,0.18)',
          pointBackgroundColor: c.accent
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          r: {
            beginAtZero: true,
            max: 10,
            grid: { color: c.grid },
            angleLines: { color: c.grid },
            pointLabels: { color: c.text, font: { size: 10 } },
            ticks: { backdropColor: 'transparent', color: c.muted, stepSize: 2 }
          }
        },
        plugins: { legend: { labels: { color: c.text } } }
      }
    });
  }

  // 4. Speaking sessions over time
  if (state.speakingSessions.length) {
    renderChart('chart-an-speaking', {
      type: 'bar',
      data: {
        labels: weeks.map(w => formatShortDate(w)),
        datasets: [{
          label: 'Speaking Sessions',
          data: weeks.map(w => {
            const set = new Set(getWeekDates(w));
            return state.speakingSessions.filter(s => set.has(s.date)).length;
          }),
          backgroundColor: c.success,
          borderRadius: 5
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { display: false }, ticks: { color: c.muted } },
          y: { beginAtZero: true, ticks: { stepSize: 1, color: c.muted }, grid: { color: c.grid } }
        }
      }
    });
  }

  // 6. Vocabulary cumulative growth
  if (state.vocabulary.length) {
    const countsByDate = {};
    state.vocabulary.forEach(v => {
      const d = v.dateLearned || todayISO();
      countsByDate[d] = (countsByDate[d] || 0) + 1;
    });
    const dates = Object.keys(countsByDate).sort();
    let cum = 0;
    const cumVals = dates.map(d => { cum += countsByDate[d]; return cum; });
    renderChart('chart-an-vocab', {
      type: 'line',
      data: {
        labels: dates.map(d => formatShortDate(d)),
        datasets: [{
          label: 'Total Phrases',
          data: cumVals,
          borderColor: c.accent,
          backgroundColor: 'rgba(79,70,229,0.12)',
          fill: true,
          tension: 0.25
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { display: false }, ticks: { color: c.muted } },
          y: { beginAtZero: true, grid: { color: c.grid }, ticks: { color: c.muted } }
        }
      }
    });
  }

  // 7. Presentation history
  if (state.presentations.length) {
    const asc = [...state.presentations].sort((a, b) => (a.date || '').localeCompare(b.date || '')).slice(-12);
    renderChart('chart-an-pres', {
      type: 'bar',
      data: {
        labels: asc.map(p => formatShortDate(p.date)),
        datasets: [
          { label: 'Confidence', data: asc.map(p => numVal(p.confidence, 0)), backgroundColor: c.accent, borderRadius: 4 },
          { label: 'Clarity', data: asc.map(p => numVal(p.clarity, 0)), backgroundColor: c.success, borderRadius: 4 }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: { grid: { display: false }, ticks: { color: c.muted } },
          y: { beginAtZero: true, max: 10, grid: { color: c.grid }, ticks: { color: c.muted } }
        },
        plugins: { legend: { labels: { color: c.text, boxWidth: 10 } } }
      }
    });
  }
}

// ============================================================================
// 19. PAGE RENDERER 11: ENGLISH LEARNING JOURNAL
// ============================================================================

function renderJournalPage(root) {
  const editing = ui.editingJournalId ? state.journal.find(j => j.id === ui.editingJournalId) : null;
  const entries = [...state.journal].sort((a, b) => (b.date || '').localeCompare(a.date || ''));

  root.innerHTML = `
    <div class="page-header">
      <div class="page-header-left">
        <h2>English Learning Journal</h2>
        <p>Capture daily reflections, new phrases used, speaking challenges, and wins</p>
      </div>
    </div>

    <div class="card mb-4">
      <div class="card-header">
        <h3 class="card-title">${icon('notebook-pen')} ${editing ? 'Edit Journal Entry' : 'New Journal Entry'}</h3>
        ${editing ? `<button type="button" class="btn btn-ghost btn-sm" data-action="cancel-edit-journal">Cancel</button>` : ''}
      </div>
      <form id="journal-form" class="form-grid">
        <div class="field" style="max-width:220px"><label>Date *</label><input type="date" id="jrn-date" class="input" required value="${esc(editing?.date || todayISO())}"></div>
        <div class="field"></div>
        <div class="field"><label>Today's learning experience *</label><textarea id="jrn-exp" class="textarea" required placeholder="How did practice feel today?">${esc(editing?.experience || '')}</textarea></div>
        <div class="field"><label>New phrases I used</label><textarea id="jrn-phrases" class="textarea" placeholder="Phrases you actually said aloud...">${esc(editing?.phrasesUsed || '')}</textarea></div>
        <div class="field"><label>My speaking challenges</label><textarea id="jrn-challenges" class="textarea" placeholder="Where did you hesitate or translate?">${esc(editing?.challenges || '')}</textarea></div>
        <div class="field"><label>My biggest mistake</label><textarea id="jrn-mistake" class="textarea" placeholder="One mistake and how you'd say it correctly...">${esc(editing?.biggestMistake || '')}</textarea></div>
        <div class="field"><label>Something I explained confidently</label><textarea id="jrn-win" class="textarea" placeholder="Celebrate what went smoothly...">${esc(editing?.confidentMoment || '')}</textarea></div>
        <div class="field"><label>Tomorrow's improvement target</label><textarea id="jrn-target" class="textarea" placeholder="One small, concrete target for tomorrow...">${esc(editing?.tomorrowTarget || '')}</textarea></div>
        <div class="field form-full" style="align-items:flex-end"><button type="submit" class="btn btn-primary">${icon('check')} ${editing ? 'Update Entry' : 'Save Journal Entry'}</button></div>
      </form>
    </div>

    <div class="card">
      <div class="card-header">
        <h3 class="card-title">Journal History (${entries.length})</h3>
        <div class="flex gap-2 flex-wrap">
          <input type="search" id="jrn-search" class="input input-sm" style="width:200px" placeholder="Search entries...">
          <input type="month" id="jrn-month" class="input input-sm" style="width:160px">
        </div>
      </div>
      <div id="jrn-list">
        ${renderJournalListHtml(entries)}
      </div>
    </div>
  `;
}

function renderJournalListHtml(entries) {
  if (!entries.length) {
    return emptyStateHtml('notebook-pen', 'No journal entries yet', 'Write a short daily reflection in English to build clarity and self-awareness.');
  }
  return `
    <div class="record-list">
      ${entries.map(j => `
        <div class="journal-card">
          <div class="flex justify-between items-center gap-2">
            <strong>${formatReadableDate(j.date)}</strong>
            <div class="flex gap-1">
              <button type="button" class="icon-btn" style="width:28px;height:28px" data-action="edit-journal" data-id="${j.id}" title="Edit">${icon('edit')}</button>
              <button type="button" class="icon-btn" style="width:28px;height:28px" data-action="delete-journal" data-id="${j.id}" title="Delete">${icon('trash')}</button>
            </div>
          </div>
          <div class="journal-grid">
            ${j.experience ? `<div class="journal-section"><div class="journal-section-label">Learning Experience</div><div class="journal-section-text">${esc(j.experience)}</div></div>` : ''}
            ${j.phrasesUsed ? `<div class="journal-section"><div class="journal-section-label">New Phrases Used</div><div class="journal-section-text">${esc(j.phrasesUsed)}</div></div>` : ''}
            ${j.challenges ? `<div class="journal-section"><div class="journal-section-label">Speaking Challenges</div><div class="journal-section-text">${esc(j.challenges)}</div></div>` : ''}
            ${j.biggestMistake ? `<div class="journal-section"><div class="journal-section-label">Biggest Mistake</div><div class="journal-section-text">${esc(j.biggestMistake)}</div></div>` : ''}
            ${j.confidentMoment ? `<div class="journal-section"><div class="journal-section-label">Explained Confidently</div><div class="journal-section-text">${esc(j.confidentMoment)}</div></div>` : ''}
            ${j.tomorrowTarget ? `<div class="journal-section"><div class="journal-section-label">Tomorrow's Target</div><div class="journal-section-text">${esc(j.tomorrowTarget)}</div></div>` : ''}
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

// ============================================================================
// 20. PAGE RENDERER 12: SETTINGS, REPORTS & DATA MANAGEMENT
// ============================================================================

function renderSettingsPage(root) {
  const s = state.settings;
  const storageKB = (() => {
    try { return (new Blob([localStorage.getItem(STORAGE_KEY) || '']).size / 1024).toFixed(1); } catch (_) { return '—'; }
  })();

  root.innerHTML = `
    <div class="page-header">
      <div class="page-header-left">
        <h2>Settings &amp; Data Management</h2>
        <p>Customize targets, appearance, reports, and local backups without losing history</p>
      </div>
    </div>

    <div class="grid grid-2 mb-4">
      <div class="card">
        <h3 class="card-title mb-3">${icon('settings')} Journey &amp; Target Personalization</h3>
        <form id="settings-form" class="form-grid">
          <div class="field"><label>Your Name / Initials Label</label><input type="text" id="set-name" class="input" value="${esc(s.userName)}" placeholder="e.g., Aarav Sharma"></div>
          <div class="field"><label>Journey Start Date</label><input type="date" id="set-start" class="input" value="${esc(s.startDate)}" required></div>
          <div class="field"><label>Daily Practice Target (min)</label><input type="number" min="10" max="300" id="set-daily-min" class="input" value="${s.dailyTargetMin}"></div>
          <div class="field"><label>Daily Vocabulary Target</label><input type="number" min="1" max="30" id="set-vocab" class="input" value="${s.dailyVocabTarget}"></div>
          <div class="field"><label>Weekly Speaking Goal</label><input type="number" min="0" max="50" id="set-wk-spk" class="input" value="${s.weeklyGoals.speakingSessions}"></div>
          <div class="field"><label>Weekly Presentation Goal</label><input type="number" min="0" max="50" id="set-wk-pres" class="input" value="${s.weeklyGoals.presentations}"></div>
          <div class="field"><label>Weekly Shadowing Goal</label><input type="number" min="0" max="50" id="set-wk-shd" class="input" value="${s.weeklyGoals.shadowingSessions}"></div>
          <div class="field"><label>Weekly Conversations Goal</label><input type="number" min="0" max="50" id="set-wk-conv" class="input" value="${s.weeklyGoals.conversations}"></div>
          <div class="field"><label>Reminder Time (while tab open)</label><input type="time" id="set-rem-time" class="input" value="${esc(s.reminderTime || '08:00')}"></div>
          <div class="field" style="justify-content:center">
            <label class="inline-check mt-3"><input type="checkbox" id="set-notif" ${s.notificationsEnabled ? 'checked' : ''}><span>Enable in-browser reminder notification</span></label>
          </div>
          <div class="field form-full" style="align-items:flex-end"><button type="submit" class="btn btn-primary">${icon('check')} Save Preferences</button></div>
        </form>
      </div>

      <div class="flex-col gap-4">
        <div class="card">
          <h3 class="card-title mb-3">Appearance</h3>
          <div class="field mb-3">
            <label>Theme</label>
            <div class="swatch-group">
              <button type="button" class="swatch-btn ${s.theme === 'light' ? 'active' : ''}" data-action="set-theme" data-theme="light">${icon('sun')} Light</button>
              <button type="button" class="swatch-btn ${s.theme === 'dark' ? 'active' : ''}" data-action="set-theme" data-theme="dark">${icon('moon')} Dark</button>
            </div>
          </div>
          <div class="field">
            <label>Accent Color</label>
            <div class="swatch-group">
              <button type="button" class="swatch-btn ${s.accent === 'indigo' ? 'active' : ''}" data-action="set-accent" data-accent="indigo"><span class="swatch-dot" style="background:#4f46e5"></span> Indigo</button>
              <button type="button" class="swatch-btn ${s.accent === 'blue' ? 'active' : ''}" data-action="set-accent" data-accent="blue"><span class="swatch-dot" style="background:#2563eb"></span> Blue</button>
              <button type="button" class="swatch-btn ${s.accent === 'emerald' ? 'active' : ''}" data-action="set-accent" data-accent="emerald"><span class="swatch-dot" style="background:#059669"></span> Emerald</button>
            </div>
          </div>
        </div>

        <div class="card">
          <h3 class="card-title mb-2">${icon('file-text')} Reports Center</h3>
          <p class="card-subtitle mb-3">Preview, print to PDF, or export CSV summaries from actual saved data.</p>
          <div class="flex gap-2 flex-wrap">
            <button type="button" class="btn btn-secondary btn-sm" data-action="open-report" data-report-type="daily">${icon('file-text')} Daily Report</button>
            <button type="button" class="btn btn-secondary btn-sm" data-action="open-report" data-report-type="weekly">${icon('file-text')} Weekly Report</button>
            <button type="button" class="btn btn-secondary btn-sm" data-action="open-report" data-report-type="monthly">${icon('file-text')} Monthly Report</button>
          </div>
        </div>
      </div>
    </div>

    <div class="card mb-4">
      <div class="callout callout-warning mb-4">
        ${icon('alert-triangle')}
        <div>
          <strong>Local Storage Notice:</strong> SpeakFlow stores all structured data in your browser's <code>localStorage</code> (${storageKB} KB used) and audio blobs in <code>IndexedDB</code>. Clearing your browser's site data or switching browsers will erase local records. Export a JSON backup regularly!
        </div>
      </div>

      <div class="grid grid-3">
        <div>
          <h4 class="fw-600 mb-2">JSON Backup &amp; Restore</h4>
          <p class="text-xs text-muted mb-3">Full snapshot of every checklist, session, vocab item, reflection, and setting.</p>
          <div class="flex gap-2 flex-wrap">
            <button type="button" class="btn btn-primary btn-sm" data-action="export-json">${icon('download')} Export JSON</button>
            <label class="btn btn-secondary btn-sm" style="cursor:pointer">
              ${icon('upload')} Import JSON
              <input type="file" id="import-json-input" accept="application/json,.json" class="sr-only">
            </label>
          </div>
        </div>

        <div>
          <h4 class="fw-600 mb-2">CSV Exports</h4>
          <p class="text-xs text-muted mb-3">Open records in Excel, Google Sheets, or Notion.</p>
          <div class="flex gap-2 flex-wrap">
            <button type="button" class="btn btn-secondary btn-xs" data-action="export-csv" data-kind="daily">Daily Checklists</button>
            <button type="button" class="btn btn-secondary btn-xs" data-action="export-csv" data-kind="speaking">Speaking</button>
            <button type="button" class="btn btn-secondary btn-xs" data-action="export-csv" data-kind="vocab">Vocabulary</button>
            <button type="button" class="btn btn-secondary btn-xs" data-action="export-csv" data-kind="presentations">Presentations</button>
            <button type="button" class="btn btn-secondary btn-xs" data-action="export-csv" data-kind="journal">Journal</button>
          </div>
        </div>

        <div>
          <h4 class="fw-600 mb-2" style="color:var(--danger-text)">Danger Zone</h4>
          <p class="text-xs text-muted mb-3">Permanently delete all local records and audio recordings.</p>
          <button type="button" class="btn btn-danger btn-sm" data-action="open-reset-modal">${icon('trash')} Reset All Progress</button>
        </div>
      </div>
    </div>
  `;
}

// ============================================================================
// 21. REPORTS GENERATOR (DAILY, WEEKLY, MONTHLY -> PRINT/PDF & CSV)
// ============================================================================

function buildReportHtml(type) {
  const name = state.settings.userName ? ` — ${esc(state.settings.userName)}` : '';
  if (type === 'daily') {
    const dateISO = ui.selectedDate || todayISO();
    const rec = getDailyRecord(dateISO);
    const sum = getDailySummary(dateISO);
    const spkToday = state.speakingSessions.filter(s => s.date === dateISO);
    const vocToday = state.vocabulary.filter(v => v.dateLearned === dateISO);
    return `
      <div class="report-doc">
        <h1>SpeakFlow Daily Report${name}</h1>
        <p class="text-muted">${formatReadableDate(dateISO)} • Day ${clamp(diffDaysISO(state.settings.startDate, dateISO) + 1, 1, 90)} of 90</p>
        <div class="report-kpi-grid">
          <div class="report-kpi"><div class="report-kpi-label">Completed</div><div class="report-kpi-val">${sum.completedCount} / 6</div></div>
          <div class="report-kpi"><div class="report-kpi-label">Completion %</div><div class="report-kpi-val">${sum.completionPct}%</div></div>
          <div class="report-kpi"><div class="report-kpi-label">Practice Time</div><div class="report-kpi-val">${sum.actualMinutes} min</div></div>
          <div class="report-kpi"><div class="report-kpi-label">New Vocab</div><div class="report-kpi-val">${vocToday.length}</div></div>
        </div>
        <h2>Activities Completed</h2>
        <table>
          <thead><tr><th>Activity</th><th>Target</th><th>Actual</th><th>Status</th><th>Notes</th></tr></thead>
          <tbody>
            ${ACTIVITY_DEFS.map(def => {
              const a = rec.activities[def.id] || {};
              return `<tr><td>${esc(def.title)}</td><td>${def.target} min</td><td>${numVal(a.actualMinutes, 0)} min</td><td>${a.completed ? 'Done' : 'Pending'}</td><td>${esc(a.notes || '')}</td></tr>`;
            }).join('')}
          </tbody>
        </table>
        <h2>Speaking Sessions (${spkToday.length})</h2>
        ${spkToday.length
          ? `<table><thead><tr><th>Topic</th><th>Duration</th><th>Pauses</th><th>Fillers</th><th>Fluency</th><th>Confidence</th></tr></thead><tbody>${spkToday.map(s => `<tr><td>${esc(s.topic)}</td><td>${s.durationMin} min</td><td>${numVal(s.pauses, 0)}</td><td>${numVal(s.fillers, 0)}</td><td>${s.fluency}/10</td><td>${s.confidence}/10</td></tr>`).join('')}</tbody></table>`
          : `<p class="text-muted">No speaking sessions logged for this date.</p>`
        }
        <h2>New Vocabulary (${vocToday.length})</h2>
        <p>${vocToday.length ? vocToday.map(v => esc(v.phrase)).join(', ') : 'No vocabulary entries logged for this date.'}</p>
        <h2>Daily Reflection</h2>
        <p>${esc(rec.dailyReflection || '—')}</p>
        <h2>Tomorrow's Target</h2>
        <p>${esc(rec.tomorrowTarget || '—')}</p>
      </div>
    `;
  }

  if (type === 'weekly') {
    const ws = ui.selectedWeekStart || getWeekStartISO(todayISO());
    const we = addDaysISO(ws, 6);
    const st = getWeeklyStats(ws);
    const ref = getWeekRecord(ws).reflection;
    return `
      <div class="report-doc">
        <h1>SpeakFlow Weekly Report${name}</h1>
        <p class="text-muted">Week of ${formatShortDate(ws)} – ${formatReadableDate(we)}</p>
        <div class="report-kpi-grid">
          <div class="report-kpi"><div class="report-kpi-label">Practice Hours</div><div class="report-kpi-val">${st.totalHours} h</div></div>
          <div class="report-kpi"><div class="report-kpi-label">Active Days</div><div class="report-kpi-val">${st.practiceDays} / 7</div></div>
          <div class="report-kpi"><div class="report-kpi-label">Goal Score</div><div class="report-kpi-val">${st.weeklyGoalPct}%</div></div>
          <div class="report-kpi"><div class="report-kpi-label">Speaking Sessions</div><div class="report-kpi-val">${st.speakingCount}</div></div>
        </div>
        <h2>Summary</h2>
        <table>
          <tbody>
            <tr><td><strong>Checklist Completion</strong></td><td>${st.checklistPct}%</td></tr>
            <tr><td><strong>Conversations</strong></td><td>${st.conversationCount}</td></tr>
            <tr><td><strong>Presentations</strong></td><td>${st.presentationsCount}</td></tr>
            <tr><td><strong>Shadowing Sessions</strong></td><td>${st.shadowingCount}</td></tr>
            <tr><td><strong>New Phrases Learned</strong></td><td>${st.vocabLearned}</td></tr>
            <tr><td><strong>Strongest Skill</strong></td><td>${esc(st.strongestSkill || '—')}</td></tr>
            <tr><td><strong>Needs Attention</strong></td><td>${esc(st.weakestSkill || '—')}</td></tr>
          </tbody>
        </table>
        <h2>Weekly Reflection</h2>
        <table>
          <tbody>
            <tr><td><strong>What I learned</strong></td><td>${esc(ref.learned || '—')}</td></tr>
            <tr><td><strong>What improved</strong></td><td>${esc(ref.improved || '—')}</td></tr>
            <tr><td><strong>Repeated mistakes</strong></td><td>${esc(ref.mistakes || '—')}</td></tr>
            <tr><td><strong>What was difficult</strong></td><td>${esc(ref.difficult || '—')}</td></tr>
            <tr><td><strong>Needs attention</strong></td><td>${esc(ref.needsAttention || '—')}</td></tr>
            <tr><td><strong>Next week's focus</strong></td><td>${esc(ref.nextWeekFocus || '—')}</td></tr>
          </tbody>
        </table>
      </div>
    `;
  }

  // Monthly
  const mk = ui.selectedMonth || getMonthKey(todayISO());
  const ms = getMonthlyStats(mk);
  const mRef = getMonthReflection(mk);
  const assess = state.monthlyAssessments.filter(a => a.monthKey === mk).sort((a, b) => b.date.localeCompare(a.date))[0];
  return `
    <div class="report-doc">
      <h1>SpeakFlow Monthly Report${name}</h1>
      <p class="text-muted">${formatMonthLabel(mk)}</p>
      <div class="report-kpi-grid">
        <div class="report-kpi"><div class="report-kpi-label">Practice Days</div><div class="report-kpi-val">${ms.practiceDays}</div></div>
        <div class="report-kpi"><div class="report-kpi-label">Practice Hours</div><div class="report-kpi-val">${ms.totalHours} h</div></div>
        <div class="report-kpi"><div class="report-kpi-label">Avg Daily %</div><div class="report-kpi-val">${ms.avgDailyCompletion}%</div></div>
        <div class="report-kpi"><div class="report-kpi-label">Vocab Learned</div><div class="report-kpi-val">${ms.vocabCount}</div></div>
      </div>
      <h2>Output &amp; Highlights</h2>
      <table>
        <tbody>
          <tr><td><strong>Speaking Sessions</strong></td><td>${ms.speakingCount}</td></tr>
          <tr><td><strong>Conversations</strong></td><td>${ms.conversationsCount}</td></tr>
          <tr><td><strong>Presentations</strong></td><td>${ms.presentationsCount}</td></tr>
          <tr><td><strong>Best-Performing Skill</strong></td><td>${esc(ms.bestSkill || '—')}</td></tr>
          <tr><td><strong>Least-Practiced Skill</strong></td><td>${esc(ms.leastSkill || '—')}</td></tr>
        </tbody>
      </table>
      <h2>Skill Self-Assessment</h2>
      ${assess
        ? `<table><thead><tr><th>Skill</th><th>Rating (1–10)</th></tr></thead><tbody>${SKILL_LIST.map(sk => `<tr><td>${esc(sk)}</td><td>${numVal(assess.ratings[sk], 0)} / 10</td></tr>`).join('')}</tbody></table>`
        : `<p class="text-muted">No skill assessment saved for this month.</p>`
      }
      <h2>Monthly Reflection</h2>
      <table>
        <tbody>
          <tr><td><strong>What improved</strong></td><td>${esc(mRef.improved || '—')}</td></tr>
          <tr><td><strong>What I can do now</strong></td><td>${esc(mRef.canDoNow || '—')}</td></tr>
          <tr><td><strong>Biggest weaknesses</strong></td><td>${esc(mRef.weaknesses || '—')}</td></tr>
          <tr><td><strong>Reduced mistakes</strong></td><td>${esc(mRef.reducedMistakes || '—')}</td></tr>
          <tr><td><strong>Next month's focus</strong></td><td>${esc(mRef.nextMonthFocus || '—')}</td></tr>
        </tbody>
      </table>
    </div>
  `;
}

function openReportModal(type = 'daily') {
  const html = buildReportHtml(type);
  const label = type.charAt(0).toUpperCase() + type.slice(1);
  openModal({
    title: `${label} Report Preview`,
    size: 'modal-lg',
    bodyHtml: `
      <div class="tabs mb-3">
        <button type="button" class="tab-btn ${type === 'daily' ? 'active' : ''}" data-action="switch-report" data-report-type="daily">Daily</button>
        <button type="button" class="tab-btn ${type === 'weekly' ? 'active' : ''}" data-action="switch-report" data-report-type="weekly">Weekly</button>
        <button type="button" class="tab-btn ${type === 'monthly' ? 'active' : ''}" data-action="switch-report" data-report-type="monthly">Monthly</button>
      </div>
      <div id="report-preview-body">${html}</div>
    `,
    footerHtml: `
      <button type="button" class="btn btn-secondary" data-action="export-report-csv" data-report-type="${type}">${icon('download')} Export CSV</button>
      <button type="button" class="btn btn-primary" data-action="print-report" data-report-type="${type}">${icon('printer')} Print / Save as PDF</button>
    `
  });
}

function exportDatasetCSV(kind) {
  if (kind === 'daily') {
    const headers = ['Date', 'Activity', 'Completed', 'TargetMin', 'ActualMin', 'Notes', 'CompletedAt'];
    const rows = [];
    Object.keys(state.dailyChecklists).sort().forEach(d => {
      const rec = state.dailyChecklists[d];
      ACTIVITY_DEFS.forEach(def => {
        const a = rec.activities[def.id] || {};
        rows.push([d, def.title, a.completed ? 'Yes' : 'No', def.target, numVal(a.actualMinutes, 0), a.notes || '', a.completedAt || '']);
      });
    });
    downloadFile(`speakflow-daily-${todayISO()}.csv`, toCSV(headers, rows), 'text/csv;charset=utf-8');
  } else if (kind === 'speaking') {
    const headers = ['Date', 'Category', 'Mode', 'Topic', 'DurationMin', 'Pauses', 'Fillers', 'Fluency', 'Confidence', 'Reviewed', 'RecordingURL', 'Notes'];
    const rows = state.speakingSessions.map(s => [s.date, s.category, s.mode, s.topic, s.durationMin, s.pauses, s.fillers, s.fluency, s.confidence, s.recordingReviewed ? 'Yes' : 'No', s.recordingUrl || '', s.notes || '']);
    downloadFile(`speakflow-speaking-${todayISO()}.csv`, toCSV(headers, rows), 'text/csv;charset=utf-8');
  } else if (kind === 'vocab') {
    const headers = ['Phrase', 'Meaning', 'Example', 'MySentence', 'DateLearned', 'NextReview', 'Status'];
    const rows = state.vocabulary.map(v => [v.phrase, v.meaning, v.example || '', v.mySentence || '', v.dateLearned, v.nextReview || '', v.status]);
    downloadFile(`speakflow-vocabulary-${todayISO()}.csv`, toCSV(headers, rows), 'text/csv;charset=utf-8');
  } else if (kind === 'presentations') {
    const headers = ['Date', 'Topic', 'DurationMin', 'Audience', 'PrepStatus', 'DeliveryStatus', 'Confidence', 'Clarity', 'Feedback', 'Improvements'];
    const rows = state.presentations.map(p => [p.date, p.topic, p.duration, p.audience, p.prepStatus, p.deliveryStatus, p.confidence, p.clarity, p.feedback || '', p.improvements || '']);
    downloadFile(`speakflow-presentations-${todayISO()}.csv`, toCSV(headers, rows), 'text/csv;charset=utf-8');
  } else if (kind === 'journal') {
    const headers = ['Date', 'Experience', 'PhrasesUsed', 'Challenges', 'BiggestMistake', 'ConfidentMoment', 'TomorrowTarget'];
    const rows = state.journal.map(j => [j.date, j.experience, j.phrasesUsed, j.challenges, j.biggestMistake, j.confidentMoment, j.tomorrowTarget]);
    downloadFile(`speakflow-journal-${todayISO()}.csv`, toCSV(headers, rows), 'text/csv;charset=utf-8');
  } else if (kind === 'weekly') {
    const ws = ui.selectedWeekStart;
    const st = getWeeklyStats(ws);
    const headers = ['Date', 'Day', 'Minutes', 'ActivitiesCompleted', 'CompletionPct'];
    const rows = st.dailyBreakdown.map(d => [d.date, d.label, d.minutes, d.completedCount, d.completionPct]);
    downloadFile(`speakflow-weekly-${ws}.csv`, toCSV(headers, rows), 'text/csv;charset=utf-8');
  } else if (kind === 'monthly') {
    const mk = ui.selectedMonth;
    const ms = getMonthlyStats(mk);
    const headers = ['Activity', 'DaysCompleted', 'TotalMinutes'];
    const rows = ms.actCounts.map(a => [a.title, a.count, Math.round(a.mins)]);
    downloadFile(`speakflow-monthly-${mk}.csv`, toCSV(headers, rows), 'text/csv;charset=utf-8');
  }
  showToast(`Exported ${kind} CSV.`, 'success');
}

function openQuickVocabModal() {
  openModal({
    title: 'Quick Add Phrase',
    size: 'modal-sm',
    bodyHtml: `
      <form id="quick-vocab-form" class="flex-col gap-3">
        <div class="field"><label>Word or Phrase *</label><input type="text" class="input" name="phrase" required placeholder="e.g., get the hang of"></div>
        <div class="field"><label>Meaning *</label><input type="text" class="input" name="meaning" required placeholder="Simple meaning"></div>
        <div class="field"><label>My Example Sentence</label><input type="text" class="input" name="mySentence" placeholder="Your sentence..."></div>
      </form>
    `,
    footerHtml: `
      <button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button>
      <button type="button" class="btn btn-primary" data-action="save-quick-vocab">Save Phrase</button>
    `
  });
}

function openQuickMistakeModal() {
  openModal({
    title: 'Quick Log Grammar Mistake',
    size: 'modal-sm',
    bodyHtml: `
      <form id="quick-mistake-form" class="flex-col gap-3">
        <div class="field"><label>Incorrect Sentence *</label><input type="text" class="input" name="incorrect" required></div>
        <div class="field"><label>Corrected Sentence *</label><input type="text" class="input" name="corrected" required></div>
        <div class="field"><label>Category</label><select class="select" name="category">${GRAMMAR_TOPICS.map(t => `<option>${esc(t.name)}</option>`).join('')}</select></div>
      </form>
    `,
    footerHtml: `
      <button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button>
      <button type="button" class="btn btn-primary" data-action="save-quick-mistake">Log Mistake</button>
    `
  });
}

function openResetModal() {
  openModal({
    title: 'Reset All SpeakFlow Progress',
    size: 'modal-sm',
    bodyHtml: `
      <div class="callout callout-danger mb-3">${icon('alert-triangle')}<div>This permanently deletes <strong>all</strong> checklists, speaking sessions, audio recordings, presentations, vocabulary, journal entries, and settings.</div></div>
      <div class="field">
        <label>Type <strong>RESET</strong> to confirm</label>
        <input type="text" id="reset-confirm-input" class="input" placeholder="RESET">
      </div>
    `,
    footerHtml: `
      <button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button>
      <button type="button" class="btn btn-danger" data-action="confirm-reset">Permanently Reset</button>
    `
  });
}

// ============================================================================
// 22. GLOBAL EVENT DELEGATION & HANDLERS
// ============================================================================

function pickRandomTopic(categoryFilter = 'ALL') {
  const pool = categoryFilter === 'ALL'
    ? Object.entries(SPEAKING_TOPICS).flatMap(([cat, list]) => list.map(topic => ({ category: cat, topic })))
    : (SPEAKING_TOPICS[categoryFilter] || []).map(topic => ({ category: categoryFilter, topic }));
  if (!pool.length) return { category: 'Random topics', topic: 'Describe a habit you want to build.' };
  return pool[Math.floor(Math.random() * pool.length)];
}

function setupEventListeners() {
  // Navigation clicks
  document.addEventListener('click', async (e) => {
    const navBtn = e.target.closest('[data-nav]');
    if (navBtn) {
      e.preventDefault();
      navigate(navBtn.dataset.nav);
      return;
    }

    const actionEl = e.target.closest('[data-action]');
    if (!actionEl) return;
    const action = actionEl.dataset.action;

    // Prevent collapse toggle when clicking checkbox inside header
    if (action === 'daily-toggle-activity' || action === 'dash-toggle-activity') {
      e.stopPropagation();
      const actId = actionEl.dataset.actId;
      const dateISO = action === 'dash-toggle-activity' ? todayISO() : ui.selectedDate;
      if (isFutureDate(dateISO)) {
        showToast('Future days cannot be marked completed.', 'warning');
        return;
      }
      const rec = getDailyRecord(dateISO, true);
      const act = rec.activities[actId];
      act.completed = !act.completed;
      act.completedAt = act.completed ? new Date().toISOString() : null;
      if (act.completed && !numVal(act.actualMinutes, 0)) {
        const def = ACTIVITY_DEFS.find(d => d.id === actId);
        if (def) act.actualMinutes = def.target;
      }
      saveState();
      renderCurrentView();
      return;
    }

    switch (action) {
      case 'go-daily': navigate('daily-checklist', { date: todayISO() }); break;
      case 'go-speaking': navigate('speaking'); break;
      case 'close-modal': closeModal(); break;

      case 'shuffle-daily-topic':
        state.settings.lastTopicShuffleOffset = (state.settings.lastTopicShuffleOffset || 0) + 1;
        saveState();
        renderCurrentView();
        break;

      case 'practice-daily-topic':
        ui.generatedTopic = { category: actionEl.dataset.category, topic: actionEl.dataset.topic };
        navigate('speaking');
        setTimeout(() => {
          const inp = document.getElementById('spk-topic');
          const cat = document.getElementById('spk-category');
          if (inp) inp.value = actionEl.dataset.topic;
          if (cat) cat.value = actionEl.dataset.category;
        }, 20);
        break;

      case 'toggle-expand-activity': {
        if (e.target.closest('button')) return;
        const id = actionEl.dataset.actId;
        if (ui.expandedActivities.has(id)) ui.expandedActivities.delete(id);
        else ui.expandedActivities.add(id);
        renderCurrentView();
        break;
      }

      case 'daily-prev-day':
        ui.selectedDate = addDaysISO(ui.selectedDate, -1);
        renderCurrentView();
        break;
      case 'daily-next-day':
        ui.selectedDate = addDaysISO(ui.selectedDate, 1);
        renderCurrentView();
        break;
      case 'daily-jump-today':
        ui.selectedDate = todayISO();
        renderCurrentView();
        break;
      case 'jump-date':
        navigate('daily-checklist', { date: actionEl.dataset.date });
        break;

      case 'daily-random-speaking-topic': {
        const picked = pickRandomTopic('ALL');
        const rec = getDailyRecord(ui.selectedDate, true);
        rec.activities.speaking.details.topic = picked.topic;
        saveState();
        const inp = document.getElementById('daily-spk-topic');
        if (inp) inp.value = picked.topic;
        showToast(`Topic (${picked.category}): ${picked.topic}`, 'info');
        break;
      }

      case 'timer-toggle': ActivityTimers.toggle(actionEl.dataset.actId); break;
      case 'timer-reset': ActivityTimers.reset(actionEl.dataset.actId); break;
      case 'timer-apply': ActivityTimers.applyToInput(actionEl.dataset.actId); break;

      case 'quick-add-vocab': openQuickVocabModal(); break;
      case 'quick-add-mistake': openQuickMistakeModal(); break;

      case 'save-quick-vocab': {
        const form = document.getElementById('quick-vocab-form');
        const phrase = form.phrase.value.trim();
        const meaning = form.meaning.value.trim();
        if (!phrase || !meaning) return showToast('Please enter both phrase and meaning.', 'warning');
        state.vocabulary.push({
          id: uid('voc'), phrase, meaning, example: '', mySentence: form.mySentence.value.trim(),
          dateLearned: ui.selectedDate, status: 'New', nextReview: computeNextReview('New'), interval: 1
        });
        saveState();
        closeModal();
        showToast('Phrase added to Vocabulary Manager!', 'success');
        break;
      }

      case 'save-quick-mistake': {
        const form = document.getElementById('quick-mistake-form');
        const incorrect = form.incorrect.value.trim();
        const corrected = form.corrected.value.trim();
        if (!incorrect || !corrected) return showToast('Enter both incorrect and corrected sentences.', 'warning');
        state.grammarMistakes.push({
          id: uid('mst'), incorrect, corrected, category: form.category.value, date: ui.selectedDate, status: 'Needs review'
        });
        saveState();
        closeModal();
        showToast('Mistake logged in Grammar Tracker!', 'success');
        break;
      }

      case 'week-prev':
        ui.selectedWeekStart = addDaysISO(ui.selectedWeekStart, -7);
        renderCurrentView();
        break;
      case 'week-next':
        ui.selectedWeekStart = addDaysISO(ui.selectedWeekStart, 7);
        renderCurrentView();
        break;
      case 'edit-weekly-goals': openWeeklyGoalsModal(); break;
      case 'save-weekly-goals': {
        const f = document.getElementById('weekly-goals-form');
        const g = state.settings.weeklyGoals;
        Object.keys(g).forEach(k => {
          if (f[k]) g[k] = Math.max(0, parseInt(f[k].value, 10) || 0);
        });
        saveState();
        closeModal();
        showToast('Weekly goals updated!', 'success');
        renderCurrentView();
        break;
      }

      case 'delete-assessment':
        if (confirm('Delete this saved assessment?')) {
          state.monthlyAssessments = state.monthlyAssessments.filter(a => a.id !== actionEl.dataset.id);
          saveState();
          renderCurrentView();
        }
        break;

      case 'toggle-milestone': {
        const id = actionEl.dataset.id;
        const m = state.roadmapMilestones[id] || { completed: false, completedDate: '' };
        m.completed = !m.completed;
        m.completedDate = m.completed ? todayISO() : '';
        state.roadmapMilestones[id] = m;
        saveState();
        renderCurrentView();
        break;
      }

      case 'select-speaking-mode':
        ui.speakingModeId = actionEl.dataset.mode;
        SpeakingTimer.reset();
        renderCurrentView();
        break;
      case 'spk-timer-toggle': SpeakingTimer.toggle(); break;
      case 'spk-timer-reset': SpeakingTimer.reset(); break;
      case 'generate-topic': {
        const cat = document.getElementById('topic-gen-category')?.value || 'ALL';
        ui.generatedTopic = pickRandomTopic(cat);
        document.getElementById('gen-topic-cat').textContent = ui.generatedTopic.category;
        document.getElementById('gen-topic-text').textContent = ui.generatedTopic.topic;
        break;
      }
      case 'use-generated-topic':
        if (ui.generatedTopic) {
          document.getElementById('spk-topic').value = ui.generatedTopic.topic;
          document.getElementById('spk-category').value = ui.generatedTopic.category;
          document.getElementById('spk-topic').focus();
          showToast('Topic applied to session form.', 'info');
        }
        break;

      case 'rec-start': VoiceRecorder.start(); break;
      case 'rec-stop': VoiceRecorder.stop(); break;
      case 'rec-clear': VoiceRecorder.clearPending(); break;

      case 'play-audio-id': {
        const audioId = actionEl.dataset.audioId;
        const slot = document.getElementById(`audio-slot-${actionEl.dataset.sessionId}`);
        const blob = await AudioStore.get(audioId);
        if (!blob) {
          showToast('Audio file not found in local IndexedDB (may have been cleared).', 'warning');
          return;
        }
        const url = URL.createObjectURL(blob);
        if (slot) slot.innerHTML = `<audio controls autoplay class="audio-player" src="${url}"></audio>`;
        break;
      }

      case 'edit-speaking':
        ui.editingSpeakingId = actionEl.dataset.id;
        renderCurrentView();
        document.getElementById('speaking-session-form')?.scrollIntoView({ behavior: 'smooth' });
        break;
      case 'cancel-edit-speaking':
        ui.editingSpeakingId = null;
        renderCurrentView();
        break;
      case 'delete-speaking': {
        if (!confirm('Delete this speaking session?')) return;
        const target = state.speakingSessions.find(s => s.id === actionEl.dataset.id);
        if (target?.audioId) await AudioStore.delete(target.audioId);
        state.speakingSessions = state.speakingSessions.filter(s => s.id !== actionEl.dataset.id);
        saveState();
        showToast('Speaking session deleted.', 'info');
        renderCurrentView();
        break;
      }

      case 'set-pres-tab': ui.presentationTab = actionEl.dataset.tab; renderCurrentView(); break;
      case 'edit-pres': ui.editingPresentationId = actionEl.dataset.id; renderCurrentView(); break;
      case 'cancel-edit-pres': ui.editingPresentationId = null; renderCurrentView(); break;
      case 'delete-pres':
        if (confirm('Delete this presentation?')) {
          state.presentations = state.presentations.filter(p => p.id !== actionEl.dataset.id);
          saveState();
          renderCurrentView();
        }
        break;

      case 'edit-comm': ui.editingCommId = actionEl.dataset.id; renderCurrentView(); break;
      case 'cancel-edit-comm': ui.editingCommId = null; renderCurrentView(); break;
      case 'delete-comm':
        if (confirm('Delete this communication record?')) {
          state.communications = state.communications.filter(c => c.id !== actionEl.dataset.id);
          saveState();
          renderCurrentView();
        }
        break;

      case 'set-ls-tab': ui.lsTab = actionEl.dataset.tab; renderCurrentView(); break;
      case 'edit-listen': ui.editingListeningId = actionEl.dataset.id; renderCurrentView(); break;
      case 'cancel-edit-listen': ui.editingListeningId = null; renderCurrentView(); break;
      case 'delete-listen':
        if (confirm('Delete this listening log?')) {
          state.listeningLogs = state.listeningLogs.filter(l => l.id !== actionEl.dataset.id);
          saveState();
          renderCurrentView();
        }
        break;

      case 'edit-shadow': ui.editingShadowingId = actionEl.dataset.id; renderCurrentView(); break;
      case 'cancel-edit-shadow': ui.editingShadowingId = null; renderCurrentView(); break;
      case 'delete-shadow':
        if (confirm('Delete this shadowing log?')) {
          state.shadowingLogs = state.shadowingLogs.filter(s => s.id !== actionEl.dataset.id);
          saveState();
          renderCurrentView();
        }
        break;

      case 'set-vg-tab': ui.vgTab = actionEl.dataset.tab; renderCurrentView(); break;
      case 'srs-reveal': ui.flashcardRevealed = true; renderCurrentView(); break;
      case 'srs-review': {
        const v = state.vocabulary.find(x => x.id === actionEl.dataset.id);
        if (v) {
          const newStatus = actionEl.dataset.status;
          const prevInt = v.interval || 1;
          v.status = newStatus;
          v.interval = newStatus === 'Comfortable' ? (prevInt >= 14 ? 30 : prevInt >= 7 ? 14 : 7) : newStatus === 'Learning' ? 3 : 1;
          v.nextReview = addDaysISO(todayISO(), v.interval);
          saveState();
          ui.flashcardRevealed = false;
          showToast(`Scheduled next review in ${v.interval} day(s).`, 'success');
          renderCurrentView();
        }
        break;
      }
      case 'edit-vocab': ui.editingVocabId = actionEl.dataset.id; renderCurrentView(); break;
      case 'cancel-edit-vocab': ui.editingVocabId = null; renderCurrentView(); break;
      case 'delete-vocab':
        if (confirm('Delete this phrase?')) {
          state.vocabulary = state.vocabulary.filter(v => v.id !== actionEl.dataset.id);
          saveState();
          renderCurrentView();
        }
        break;

      case 'edit-mistake': ui.editingMistakeId = actionEl.dataset.id; renderCurrentView(); break;
      case 'cancel-edit-mistake': ui.editingMistakeId = null; renderCurrentView(); break;
      case 'delete-mistake':
        if (confirm('Delete this mistake entry?')) {
          state.grammarMistakes = state.grammarMistakes.filter(m => m.id !== actionEl.dataset.id);
          saveState();
          renderCurrentView();
        }
        break;

      case 'edit-journal': ui.editingJournalId = actionEl.dataset.id; renderCurrentView(); break;
      case 'cancel-edit-journal': ui.editingJournalId = null; renderCurrentView(); break;
      case 'delete-journal':
        if (confirm('Delete this journal entry?')) {
          state.journal = state.journal.filter(j => j.id !== actionEl.dataset.id);
          saveState();
          renderCurrentView();
        }
        break;

      case 'set-theme':
        state.settings.theme = actionEl.dataset.theme;
        applyTheme();
        saveState();
        renderCurrentView();
        break;
      case 'set-accent':
        state.settings.accent = actionEl.dataset.accent;
        applyTheme();
        saveState();
        renderCurrentView();
        break;

      case 'open-report': openReportModal(actionEl.dataset.reportType || 'daily'); break;
      case 'switch-report': openReportModal(actionEl.dataset.reportType || 'daily'); break;
      case 'export-report-csv': exportDatasetCSV(actionEl.dataset.reportType || 'daily'); break;
      case 'print-report': {
        const printRoot = document.getElementById('print-report-root');
        printRoot.innerHTML = buildReportHtml(actionEl.dataset.reportType || 'daily');
        window.print();
        break;
      }

      case 'export-json':
        downloadFile(`speakflow-backup-${todayISO()}.json`, JSON.stringify(state, null, 2), 'application/json');
        showToast('Full JSON backup exported.', 'success');
        break;
      case 'export-csv': exportDatasetCSV(actionEl.dataset.kind); break;
      case 'open-reset-modal': openResetModal(); break;
      case 'confirm-reset': {
        const val = (document.getElementById('reset-confirm-input')?.value || '').trim();
        if (val !== 'RESET') {
          showToast('Please type RESET exactly to confirm.', 'warning');
          return;
        }
        state = createDefaultState();
        await AudioStore.clear();
        saveState(true);
        applyTheme();
        closeModal();
        showToast('All SpeakFlow data has been reset.', 'info');
        navigate('dashboard');
        break;
      }
    }
  });

  // Form submissions
  document.addEventListener('submit', async (e) => {
    const formId = e.target.id;

    if (formId === 'monthly-assessment-form') {
      e.preventDefault();
      const date = document.getElementById('assess-date').value || todayISO();
      const ratings = {};
      e.target.querySelectorAll('.assess-slider').forEach(sl => {
        ratings[sl.dataset.skill] = parseInt(sl.value, 10) || 5;
      });
      state.monthlyAssessments.push({ id: uid('asm'), monthKey: ui.selectedMonth, date, ratings });
      saveState();
      showToast('Monthly skill assessment saved!', 'success');
      renderCurrentView();
      return;
    }

    if (formId === 'speaking-session-form') {
      e.preventDefault();
      const fileInput = document.getElementById('spk-file');
      const existing = ui.editingSpeakingId ? state.speakingSessions.find(s => s.id === ui.editingSpeakingId) : null;
      let audioId = existing?.audioId || null;
      let audioName = existing?.audioName || '';

      if (fileInput?.files?.length) {
        const file = fileInput.files[0];
        audioId = uid('aud');
        audioName = file.name;
        await AudioStore.put(audioId, file);
      } else if (VoiceRecorder.pendingBlob) {
        audioId = uid('aud');
        audioName = VoiceRecorder.pendingName;
        await AudioStore.put(audioId, VoiceRecorder.pendingBlob);
        VoiceRecorder.clearPending();
      }

      const payload = {
        id: existing ? existing.id : uid('spk'),
        date: document.getElementById('spk-date').value,
        category: document.getElementById('spk-category').value,
        mode: document.getElementById('spk-mode').value,
        topic: document.getElementById('spk-topic').value.trim(),
        durationMin: numVal(document.getElementById('spk-duration').value, 0),
        pauses: numVal(document.getElementById('spk-pauses').value, 0),
        fillers: numVal(document.getElementById('spk-fillers').value, 0),
        fluency: numVal(document.getElementById('spk-fluency').value, 5),
        confidence: numVal(document.getElementById('spk-confidence').value, 5),
        recordingUrl: document.getElementById('spk-url').value.trim(),
        notes: document.getElementById('spk-notes').value.trim(),
        recordingReviewed: document.getElementById('spk-reviewed').checked,
        audioId,
        audioName
      };

      if (existing) {
        Object.assign(existing, payload);
        ui.editingSpeakingId = null;
        showToast('Speaking session updated!', 'success');
      } else {
        state.speakingSessions.push(payload);
        showToast('Speaking session saved!', 'success');
      }
      saveState();
      renderCurrentView();
      return;
    }

    if (formId === 'presentation-form') {
      e.preventDefault();
      const existing = ui.editingPresentationId ? state.presentations.find(p => p.id === ui.editingPresentationId) : null;
      const payload = {
        id: existing ? existing.id : uid('prs'),
        topic: document.getElementById('pres-topic').value.trim(),
        date: document.getElementById('pres-date').value,
        duration: numVal(document.getElementById('pres-duration').value, 0),
        audience: document.getElementById('pres-audience').value,
        prepStatus: document.getElementById('pres-prep').value,
        deliveryStatus: document.getElementById('pres-delivery').value,
        confidence: numVal(document.getElementById('pres-conf').value, 5),
        clarity: numVal(document.getElementById('pres-clarity').value, 5),
        outline: document.getElementById('pres-outline').value.trim(),
        feedback: document.getElementById('pres-feedback').value.trim(),
        improvements: document.getElementById('pres-improve').value.trim()
      };
      if (existing) { Object.assign(existing, payload); ui.editingPresentationId = null; showToast('Presentation updated!', 'success'); }
      else { state.presentations.push(payload); showToast('Presentation saved!', 'success'); }
      saveState();
      renderCurrentView();
      return;
    }

    if (formId === 'comm-form') {
      e.preventDefault();
      const existing = ui.editingCommId ? state.communications.find(c => c.id === ui.editingCommId) : null;
      const payload = {
        id: existing ? existing.id : uid('com'),
        date: document.getElementById('comm-date').value,
        type: document.getElementById('comm-type').value,
        duration: numVal(document.getElementById('comm-duration').value, 0),
        count: Math.max(1, parseInt(document.getElementById('comm-count').value, 10) || 1),
        confidence: numVal(document.getElementById('comm-conf').value, 5),
        topic: document.getElementById('comm-topic').value.trim(),
        reflection: document.getElementById('comm-reflection').value.trim()
      };
      if (existing) { Object.assign(existing, payload); ui.editingCommId = null; showToast('Communication log updated!', 'success'); }
      else { state.communications.push(payload); showToast('Communication logged!', 'success'); }
      saveState();
      renderCurrentView();
      return;
    }

    if (formId === 'listening-form') {
      e.preventDefault();
      const existing = ui.editingListeningId ? state.listeningLogs.find(l => l.id === ui.editingListeningId) : null;
      const payload = {
        id: existing ? existing.id : uid('lis'),
        date: document.getElementById('lis-date').value,
        source: document.getElementById('lis-source').value.trim(),
        speaker: document.getElementById('lis-speaker').value.trim(),
        topic: document.getElementById('lis-topic').value.trim(),
        duration: numVal(document.getElementById('lis-duration').value, 0),
        accent: document.getElementById('lis-accent').value,
        understanding: numVal(document.getElementById('lis-rating').value, 6),
        newPhrases: document.getElementById('lis-phrases').value.trim(),
        summary: document.getElementById('lis-summary').value.trim()
      };
      if (existing) { Object.assign(existing, payload); ui.editingListeningId = null; showToast('Listening log updated!', 'success'); }
      else { state.listeningLogs.push(payload); showToast('Listening log saved!', 'success'); }
      saveState();
      renderCurrentView();
      return;
    }

    if (formId === 'shadowing-form') {
      e.preventDefault();
      const existing = ui.editingShadowingId ? state.shadowingLogs.find(s => s.id === ui.editingShadowingId) : null;
      const payload = {
        id: existing ? existing.id : uid('shd'),
        date: document.getElementById('shd-date').value,
        source: document.getElementById('shd-source').value.trim(),
        speaker: document.getElementById('shd-speaker').value.trim(),
        clipDuration: numVal(document.getElementById('shd-clip').value, 0),
        practiceDuration: numVal(document.getElementById('shd-practice').value, 0),
        repetitions: numVal(document.getElementById('shd-reps').value, 0),
        category: document.getElementById('shd-cat').value,
        difficulty: document.getElementById('shd-diff').value,
        transcript: document.getElementById('shd-transcript').value,
        recordingRef: document.getElementById('shd-ref').value.trim(),
        notes: document.getElementById('shd-notes').value.trim()
      };
      if (existing) { Object.assign(existing, payload); ui.editingShadowingId = null; showToast('Shadowing log updated!', 'success'); }
      else { state.shadowingLogs.push(payload); showToast('Shadowing log saved!', 'success'); }
      saveState();
      renderCurrentView();
      return;
    }

    if (formId === 'vocab-form') {
      e.preventDefault();
      const existing = ui.editingVocabId ? state.vocabulary.find(v => v.id === ui.editingVocabId) : null;
      const status = document.getElementById('voc-status').value;
      const payload = {
        id: existing ? existing.id : uid('voc'),
        phrase: document.getElementById('voc-phrase').value.trim(),
        meaning: document.getElementById('voc-meaning').value.trim(),
        example: document.getElementById('voc-example').value.trim(),
        mySentence: document.getElementById('voc-own').value.trim(),
        dateLearned: document.getElementById('voc-date').value || todayISO(),
        status,
        interval: existing?.interval || 1,
        nextReview: existing ? existing.nextReview : computeNextReview(status)
      };
      if (existing) { Object.assign(existing, payload); ui.editingVocabId = null; showToast('Phrase updated!', 'success'); }
      else { state.vocabulary.push(payload); showToast('Phrase added!', 'success'); }
      saveState();
      renderCurrentView();
      return;
    }

    if (formId === 'mistake-form') {
      e.preventDefault();
      const existing = ui.editingMistakeId ? state.grammarMistakes.find(m => m.id === ui.editingMistakeId) : null;
      const payload = {
        id: existing ? existing.id : uid('mst'),
        incorrect: document.getElementById('mst-wrong').value.trim(),
        corrected: document.getElementById('mst-right').value.trim(),
        category: document.getElementById('mst-cat').value,
        date: document.getElementById('mst-date').value || todayISO(),
        status: document.getElementById('mst-status').value
      };
      if (existing) { Object.assign(existing, payload); ui.editingMistakeId = null; showToast('Mistake updated!', 'success'); }
      else { state.grammarMistakes.push(payload); showToast('Mistake logged!', 'success'); }
      saveState();
      renderCurrentView();
      return;
    }

    if (formId === 'journal-form') {
      e.preventDefault();
      const existing = ui.editingJournalId ? state.journal.find(j => j.id === ui.editingJournalId) : null;
      const payload = {
        id: existing ? existing.id : uid('jrn'),
        date: document.getElementById('jrn-date').value || todayISO(),
        experience: document.getElementById('jrn-exp').value.trim(),
        phrasesUsed: document.getElementById('jrn-phrases').value.trim(),
        challenges: document.getElementById('jrn-challenges').value.trim(),
        biggestMistake: document.getElementById('jrn-mistake').value.trim(),
        confidentMoment: document.getElementById('jrn-win').value.trim(),
        tomorrowTarget: document.getElementById('jrn-target').value.trim()
      };
      if (existing) { Object.assign(existing, payload); ui.editingJournalId = null; showToast('Journal entry updated!', 'success'); }
      else { state.journal.push(payload); showToast('Journal entry saved!', 'success'); }
      saveState();
      renderCurrentView();
      return;
    }

    if (formId === 'settings-form') {
      e.preventDefault();
      const s = state.settings;
      s.userName = document.getElementById('set-name').value.trim();
      s.startDate = document.getElementById('set-start').value || todayISO();
      s.dailyTargetMin = Math.max(10, parseInt(document.getElementById('set-daily-min').value, 10) || 45);
      s.dailyVocabTarget = Math.max(1, parseInt(document.getElementById('set-vocab').value, 10) || 5);
      s.weeklyGoals.speakingSessions = Math.max(0, parseInt(document.getElementById('set-wk-spk').value, 10) || 0);
      s.weeklyGoals.presentations = Math.max(0, parseInt(document.getElementById('set-wk-pres').value, 10) || 0);
      s.weeklyGoals.shadowingSessions = Math.max(0, parseInt(document.getElementById('set-wk-shd').value, 10) || 0);
      s.weeklyGoals.conversations = Math.max(0, parseInt(document.getElementById('set-wk-conv').value, 10) || 0);
      s.reminderTime = document.getElementById('set-rem-time').value || '08:00';
      s.notificationsEnabled = document.getElementById('set-notif').checked;
      if (s.notificationsEnabled && 'Notification' in window && Notification.permission === 'default') {
        Notification.requestPermission().catch(() => {});
      }
      saveState(true);
      showToast('Settings saved! Historical records preserved.', 'success');
      renderCurrentView();
      return;
    }

    if (formId === 'quick-vocab-form') {
      e.preventDefault();
      document.querySelector('[data-action="save-quick-vocab"]')?.click();
      return;
    }
    if (formId === 'quick-mistake-form') {
      e.preventDefault();
      document.querySelector('[data-action="save-quick-mistake"]')?.click();
      return;
    }
    if (formId === 'weekly-goals-form') {
      e.preventDefault();
      document.querySelector('[data-action="save-weekly-goals"]')?.click();
      return;
    }
  });

  // Auto-save inputs & range live readouts
  document.addEventListener('input', (e) => {
    const t = e.target;

    // Range sliders live values
    if (t.type === 'range') {
      if (t.dataset.detail && t.dataset.actId) {
        const rv = document.getElementById(`rv-${t.dataset.actId}-${t.dataset.detail}`);
        if (rv) rv.textContent = `${t.value}/10`;
      } else if (t.classList.contains('assess-slider')) {
        const idx = t.name.replace('skill_', '');
        const rv = document.getElementById(`assess-val-${idx}`);
        if (rv) rv.textContent = `${t.value}/10`;
      } else {
        const rv = document.getElementById(`${t.id}-val`);
        if (rv) rv.textContent = `${t.value}/10`;
      }
    }

    // Dashboard personal target
    if (t.id === 'dash-personal-target') {
      state.settings.personalTarget = t.value;
      saveState();
      return;
    }

    // Dashboard actual minutes quick edit
    if (t.dataset.action === 'dash-act-mins') {
      const rec = getDailyRecord(todayISO(), true);
      rec.activities[t.dataset.actId].actualMinutes = numVal(t.value, 0);
      saveState();
      return;
    }

    // Daily checklist fields
    if (t.dataset.action === 'daily-act-mins') {
      const rec = getDailyRecord(ui.selectedDate, true);
      rec.activities[t.dataset.actId].actualMinutes = numVal(t.value, 0);
      saveState();
      updateDailyHeaderMetrics();
      return;
    }
    if (t.dataset.action === 'daily-act-notes') {
      const rec = getDailyRecord(ui.selectedDate, true);
      rec.activities[t.dataset.actId].notes = t.value;
      saveState();
      return;
    }
    if (t.dataset.detail && t.dataset.actId) {
      const rec = getDailyRecord(ui.selectedDate, true);
      rec.activities[t.dataset.actId].details[t.dataset.detail] = t.value;
      saveState();
      return;
    }
    if (t.id === 'daily-reflection') {
      const rec = getDailyRecord(ui.selectedDate, true);
      rec.dailyReflection = t.value;
      saveState();
      return;
    }
    if (t.id === 'daily-tomorrow-target') {
      const rec = getDailyRecord(ui.selectedDate, true);
      rec.tomorrowTarget = t.value;
      saveState();
      return;
    }

    // Weekly reflection & manual counts
    if (t.dataset.weekRef) {
      const wr = getWeekRecord(ui.selectedWeekStart);
      wr.reflection[t.dataset.weekRef] = t.value;
      saveState();
      return;
    }
    if (t.id === 'week-manual-rec' || t.id === 'week-manual-mistake') {
      const wr = getWeekRecord(ui.selectedWeekStart);
      if (t.id === 'week-manual-rec') wr.manualReviews.recordingsReviewed = Math.max(0, parseInt(t.value, 10) || 0);
      else wr.manualReviews.mistakeReviews = Math.max(0, parseInt(t.value, 10) || 0);
      saveState();
      return;
    }

    // Monthly reflection
    if (t.dataset.monthRef) {
      const mr = getMonthReflection(ui.selectedMonth);
      mr[t.dataset.monthRef] = t.value;
      saveState();
      return;
    }

    // Grammar topic notes
    if (t.dataset.action === 'grammar-topic-notes') {
      const id = t.dataset.topicId;
      state.grammarTopics[id] = state.grammarTopics[id] || { status: 'Not started', notes: '' };
      state.grammarTopics[id].notes = t.value;
      saveState();
      return;
    }

    // Live searches
    if (t.id === 'spk-search') {
      const q = t.value.toLowerCase();
      const filtered = [...state.speakingSessions]
        .sort((a, b) => (b.date || '').localeCompare(a.date || ''))
        .filter(s => (s.topic || '').toLowerCase().includes(q) || (s.category || '').toLowerCase().includes(q) || (s.notes || '').toLowerCase().includes(q));
      const wrap = document.getElementById('spk-history-list');
      if (wrap) wrap.innerHTML = renderSpeakingHistoryHtml(filtered);
      return;
    }

    if (t.id === 'voc-search' || t.id === 'voc-filter') {
      filterVocabTable();
      return;
    }

    if (t.id === 'jrn-search' || t.id === 'jrn-month') {
      filterJournalList();
      return;
    }
  });

  // Change events (pickers, checkboxes, selects, file import)
  document.addEventListener('change', (e) => {
    const t = e.target;

    if (t.id === 'daily-date-picker' && t.value) {
      ui.selectedDate = t.value;
      renderCurrentView();
      return;
    }
    if (t.id === 'monthly-picker' && t.value) {
      ui.selectedMonth = t.value;
      renderCurrentView();
      return;
    }
    if (t.dataset.action === 'daily-toggle-exercise') {
      const rec = getDailyRecord(ui.selectedDate, true);
      const act = rec.activities[t.dataset.actId];
      const idx = parseInt(t.dataset.exIdx, 10);
      act.exercisesDone = Array.isArray(act.exercisesDone) ? act.exercisesDone : [];
      if (t.checked && !act.exercisesDone.includes(idx)) act.exercisesDone.push(idx);
      if (!t.checked) act.exercisesDone = act.exercisesDone.filter(x => x !== idx);
      t.closest('.inline-check')?.classList.toggle('done', t.checked);
      saveState();
      return;
    }
    if (t.dataset.action === 'grammar-topic-status') {
      const id = t.dataset.topicId;
      state.grammarTopics[id] = state.grammarTopics[id] || { status: 'Not started', notes: '' };
      state.grammarTopics[id].status = t.value;
      saveState();
      showToast('Grammar status updated.', 'success');
      return;
    }
    if (t.id === 'voc-filter') { filterVocabTable(); return; }
    if (t.id === 'jrn-month') { filterJournalList(); return; }

    // JSON Backup Import
    if (t.id === 'import-json-input' && t.files?.length) {
      const file = t.files[0];
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (!parsed || typeof parsed !== 'object' || !parsed.settings || !parsed.dailyChecklists) {
            throw new Error('Missing expected SpeakFlow fields.');
          }
          const summary = `${Object.keys(parsed.dailyChecklists || {}).length} days, ${(parsed.speakingSessions || []).length} speaking sessions, ${(parsed.vocabulary || []).length} phrases`;
          if (confirm(`Restore backup containing ${summary}? This will replace current browser data.`)) {
            state = mergeWithDefaults(parsed);
            saveState(true);
            applyTheme();
            showToast('Backup restored successfully!', 'success');
            renderCurrentView();
          }
        } catch (err) {
          showToast('Invalid JSON backup file: ' + err.message, 'error');
        }
        t.value = '';
      };
      reader.readAsText(file);
    }
  });

  // Top bar & Sidebar controls
  document.getElementById('mobile-menu-btn')?.addEventListener('click', () => {
    document.getElementById('app-shell').classList.toggle('mobile-nav-open');
  });
  document.getElementById('sidebar-backdrop')?.addEventListener('click', () => {
    document.getElementById('app-shell').classList.remove('mobile-nav-open');
  });
  document.getElementById('sidebar-collapse-btn')?.addEventListener('click', () => {
    document.getElementById('app-shell').classList.toggle('sidebar-collapsed');
  });
  document.getElementById('theme-toggle-btn')?.addEventListener('click', () => {
    state.settings.theme = state.settings.theme === 'dark' ? 'light' : 'dark';
    applyTheme();
    saveState();
    renderCurrentView();
  });
  document.getElementById('quick-report-btn')?.addEventListener('click', () => openReportModal('daily'));
  document.getElementById('modal-close-btn')?.addEventListener('click', closeModal);
  document.getElementById('modal-overlay')?.addEventListener('click', (e) => {
    if (e.target.id === 'modal-overlay') closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
  window.addEventListener('hashchange', () => {
    const hash = window.location.hash.replace('#', '');
    if (NAV_ITEMS.some(n => n.id === hash) && hash !== ui.currentView) {
      navigate(hash);
    }
  });
}

function filterVocabTable() {
  const q = (document.getElementById('voc-search')?.value || '').toLowerCase();
  const f = document.getElementById('voc-filter')?.value || 'ALL';
  const today = todayISO();
  const filtered = state.vocabulary.filter(v => {
    const matchesQ = !q || (v.phrase || '').toLowerCase().includes(q) || (v.meaning || '').toLowerCase().includes(q);
    if (!matchesQ) return false;
    if (f === 'ALL') return true;
    if (f === 'DUE') return !v.nextReview || v.nextReview <= today;
    return v.status === f;
  });
  const wrap = document.getElementById('voc-table-wrap');
  if (wrap) wrap.innerHTML = renderVocabListHtml(filtered);
}

function filterJournalList() {
  const q = (document.getElementById('jrn-search')?.value || '').toLowerCase();
  const m = document.getElementById('jrn-month')?.value || '';
  const filtered = [...state.journal]
    .sort((a, b) => (b.date || '').localeCompare(a.date || ''))
    .filter(j => {
      if (m && !(j.date || '').startsWith(m)) return false;
      if (!q) return true;
      return `${j.experience} ${j.phrasesUsed} ${j.challenges} ${j.biggestMistake} ${j.confidentMoment} ${j.tomorrowTarget}`.toLowerCase().includes(q);
    });
  const wrap = document.getElementById('jrn-list');
  if (wrap) wrap.innerHTML = renderJournalListHtml(filtered);
}

// ============================================================================
// 23. REMINDER CHECK & INITIALIZATION
// ============================================================================

let lastReminderDate = '';
function checkLocalReminder() {
  if (!state.settings.notificationsEnabled) return;
  const now = new Date();
  const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  const today = todayISO();
  if (hhmm === state.settings.reminderTime && lastReminderDate !== today) {
    lastReminderDate = today;
    const sum = getDailySummary(today);
    if (sum.completedCount < 6) {
      const msg = `Time for your daily English practice! (${sum.completedCount}/6 completed today)`;
      showToast(msg, 'info');
      if ('Notification' in window && Notification.permission === 'granted') {
        try { new Notification('SpeakFlow Reminder', { body: msg }); } catch (_) { /* ignore */ }
      }
    }
  }
}

function initApp() {
  hydrateStaticIcons(document);
  applyTheme();
  setupEventListeners();

  // Route from URL hash if valid
  const initialHash = window.location.hash.replace('#', '');
  const startView = NAV_ITEMS.some(n => n.id === initialHash) ? initialHash : 'dashboard';
  navigate(startView);

  // Periodic reminder check (lightweight, only while page open)
  setInterval(checkLocalReminder, 60000);
}

document.addEventListener('DOMContentLoaded', initApp);

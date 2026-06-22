import type { Course, VocabularyItem, GrammarRule, ListeningItem, SpeakingItem } from '../types';

export const mockCourses: Course[] = [
  {
    id: 'en-beginner-1',
    language: 'en',
    title: '英语入门：日常生活英语',
    description: '从基础词汇和简单对话开始，掌握日常生活必备英语表达。',
    level: 'beginner',
    totalDuration: 1800,
    enrolledCount: 15420,
    imageUrl: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=800&auto=format',
    progress: 35,
    chapters: [
      {
        id: 'ch1',
        title: 'Greetings & Introductions',
        modules: [
          { id: 'm1', type: 'vocabulary', title: 'Basic Greetings', duration: 15, completed: true },
          { id: 'm2', type: 'grammar', title: 'Simple Sentences', duration: 20, completed: true },
          { id: 'm3', type: 'speaking', title: 'Introduce Yourself', duration: 10, completed: false },
          { id: 'm4', type: 'listening', title: 'Dialogue Practice', duration: 15, completed: false },
        ],
      },
      {
        id: 'ch2',
        title: 'Daily Activities',
        modules: [
          { id: 'm5', type: 'vocabulary', title: 'Daily Routine Words', duration: 15, completed: false },
          { id: 'm6', type: 'grammar', title: 'Present Tense', duration: 20, completed: false },
          { id: 'm7', type: 'speaking', title: 'Talk About Your Day', duration: 12, completed: false },
          { id: 'm8', type: 'listening', title: 'At the Office', duration: 18, completed: false },
        ],
      },
      {
        id: 'ch3',
        title: 'Food & Dining',
        modules: [
          { id: 'm9', type: 'vocabulary', title: 'Food Vocabulary', duration: 18, completed: false },
          { id: 'm10', type: 'grammar', title: 'Countable & Uncountable', duration: 22, completed: false },
          { id: 'm11', type: 'speaking', title: 'Ordering Food', duration: 15, completed: false },
          { id: 'm12', type: 'listening', title: 'At the Restaurant', duration: 20, completed: false },
        ],
      },
    ],
  },
  {
    id: 'en-intermediate-1',
    language: 'en',
    title: '商务英语进阶',
    description: '提升商务场景下的英语沟通能力，涵盖会议、邮件、谈判等话题。',
    level: 'intermediate',
    totalDuration: 2400,
    enrolledCount: 8930,
    imageUrl: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&auto=format',
    progress: 0,
    chapters: [
      {
        id: 'ch1',
        title: 'Business Meetings',
        modules: [
          { id: 'm1', type: 'vocabulary', title: 'Meeting Vocabulary', duration: 20, completed: false },
          { id: 'm2', type: 'grammar', title: 'Modal Verbs', duration: 25, completed: false },
          { id: 'm3', type: 'speaking', title: 'Leading a Meeting', duration: 15, completed: false },
          { id: 'm4', type: 'listening', title: 'Conference Call', duration: 20, completed: false },
        ],
      },
    ],
  },
  {
    id: 'ja-beginner-1',
    language: 'ja',
    title: '日语五十音与基础会话',
    description: '从日语假名开始，学习标准日本语的基本问候和日常表达。',
    level: 'beginner',
    totalDuration: 2100,
    enrolledCount: 23100,
    imageUrl: 'https://images.unsplash.com/photo-1528164344705-47542687000d?w=800&auto=format',
    progress: 0,
    chapters: [
      {
        id: 'ch1',
        title: 'あ行 ~ な行',
        modules: [
          { id: 'm1', type: 'vocabulary', title: '清音あ行~た行', duration: 30, completed: false },
          { id: 'm2', type: 'grammar', title: '基本句型', duration: 25, completed: false },
          { id: 'm3', type: 'speaking', title: '自我介紹', duration: 15, completed: false },
          { id: 'm4', type: 'listening', title: '簡單對話', duration: 20, completed: false },
        ],
      },
    ],
  },
  {
    id: 'ko-beginner-1',
    language: 'ko',
    title: '韩语字母表与发音入门',
    description: '学习韩文字母（ Hangul ）基础发音规则和简单日常用语。',
    level: 'beginner',
    totalDuration: 1500,
    enrolledCount: 18500,
    imageUrl: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&auto=format',
    progress: 0,
    chapters: [
      {
        id: 'ch1',
        title: '韩文字母基础',
        modules: [
          { id: 'm1', type: 'vocabulary', title: '子音与母音', duration: 25, completed: false },
          { id: 'm2', type: 'grammar', title: '基本语序', duration: 20, completed: false },
          { id: 'm3', type: 'speaking', title: '问候用语', duration: 15, completed: false },
          { id: 'm4', type: 'listening', title: '日常对话', duration: 18, completed: false },
        ],
      },
    ],
  },
];

export const mockVocabulary: VocabularyItem[] = [
  {
    id: 'v1',
    word: 'serendipity',
    translation: '意外的美好发现',
    pronunciation: '/ˌserənˈdɪpəti/',
    example: 'Finding that bookshop was pure serendipity.',
    exampleTranslation: '发现那家书店纯属意外的惊喜。',
    mastery: 65,
  },
  {
    id: 'v2',
    word: 'ephemeral',
    translation: '短暂的，瞬息即逝的',
    pronunciation: '/ɪˈfemərəl/',
    example: 'The beauty of cherry blossoms is ephemeral.',
    exampleTranslation: '樱花的美丽是短暂的。',
    mastery: 30,
  },
  {
    id: 'v3',
    word: 'eloquent',
    translation: '雄辩的，有说服力的',
    pronunciation: '/ˈeləkwənt/',
    example: 'She gave an eloquent speech at the conference.',
    exampleTranslation: '她在会议上发表了一篇雄辩的演讲。',
    mastery: 45,
  },
];

export const mockGrammar: GrammarRule[] = [
  {
    id: 'g1',
    title: '虚拟语气（Subjunctive）',
    pattern: 'If + past subjunctive + would/could/might + verb',
    explanation: '用于表达与事实相反的假设或不可能发生的情况。',
    examples: [
      { text: 'If I were you, I would take that job.', translation: '如果我是你，我会接受那份工作。' },
      { text: 'If she had studied harder, she would have passed.', translation: '如果她学习再努力些，她就能通过了。' },
    ],
  },
  {
    id: 'g2',
    title: '现在完成时',
    pattern: 'have/has + past participle',
    explanation: '表示过去发生并持续到现在的事件，或对现在有影响。',
    examples: [
      { text: 'I have lived here for five years.', translation: '我在这里住了五年了。' },
      { text: 'She has already finished her homework.', translation: '她已经完成了作业。' },
    ],
  },
];

export const mockListening: ListeningItem[] = [
  {
    id: 'l1',
    title: '机场广播',
    audioUrl: '',
    transcript: 'Ladies and gentlemen, we are now boarding Flight CA1405 to Tokyo. Please have your boarding pass and identification ready. Boarding will begin at Gate 12.',
    translation: '各位旅客，我们现在开始登机，飞往东京的CA1405航班。请准备好您的登机牌和身份证件。登机将在12号登机口开始。',
    duration: 45,
  },
  {
    id: 'l2',
    title: '咖啡店点单',
    audioUrl: '',
    transcript: 'Hi, welcome to Starbucks. What can I get for you today? I would like a grande latte, please. Would you like that hot or iced? Hot, please.',
    translation: '您好，欢迎来到星巴克。今天想喝点什么？我要一杯大杯拿铁。您要热的还是冰的？热的，谢谢。',
    duration: 30,
  },
];

export const mockSpeaking: SpeakingItem[] = [
  {
    id: 's1',
    prompt: 'Please introduce yourself in English.',
    translation: '请用英语做一个自我介绍。',
  },
  {
    id: 's2',
    prompt: 'Describe your favorite city and explain why you like it.',
    translation: '描述你最喜欢的城市并解释为什么喜欢它。',
  },
];

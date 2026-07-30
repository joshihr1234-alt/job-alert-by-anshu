import { 
  NoteItem, 
  QuizItem, 
  VideoLecture, 
  PYQItem, 
  CurrentAffairsItem, 
  NotificationItem, 
  Achievement 
} from '../types';

export const INITIAL_NOTES: NoteItem[] = [];

export const INITIAL_PDF_NOTES: NoteItem[] = [];

export const INITIAL_QUIZZES: QuizItem[] = [];

export const INITIAL_VIDEOS: VideoLecture[] = [
  {
    id: 'vid-live-1',
    title: 'Agniveer Army, Navy & Air Force Live Marathon Class 1',
    subject: 'General Knowledge',
    instructor: 'Anshu (Job alert by Anshu)',
    duration: 'Live / Full Lecture',
    thumbnail: 'https://img.youtube.com/vi/XoppK2OsZKw/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/XoppK2OsZKw',
    description: 'Official video lecture class from Job alert by Anshu channel for Agniveer Indian Army, Air Force, Indian Navy and defense exam aspirants.',
    playlist: 'One Shot',
    chapters: [
      { title: '00:00 - Live Session Start & Overview', timestamp: '00:00' },
      { title: '15:00 - Defense Exam Strategy & Important Topics', timestamp: '15:00' },
      { title: '45:00 - Important Questions & Concept Explanation', timestamp: '45:00' }
    ],
    viewsCount: 12500,
    dateAdded: '2026-07-30'
  },
  {
    id: 'vid-live-2',
    title: 'Agniveer Defense Physics & Science Live Marathon Class 2',
    subject: 'Physics',
    instructor: 'Anshu (Job alert by Anshu)',
    duration: 'Live / Full Lecture',
    thumbnail: 'https://img.youtube.com/vi/kamqVfTLzxc/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/kamqVfTLzxc',
    description: 'Complete physics and general science live revision class for Agniveer Army GD, Tech, Air force Vayu, and Navy SSR.',
    playlist: 'One Shot',
    chapters: [
      { title: '00:00 - Key Formulas & Concept Revision', timestamp: '00:00' },
      { title: '30:00 - Most Repeated Physics MCQs', timestamp: '30:00' }
    ],
    viewsCount: 9800,
    dateAdded: '2026-07-30'
  },
  {
    id: 'vid-live-3',
    title: 'Agniveer Mathematics Short Tricks Live Marathon Class 3',
    subject: 'Mathematics',
    instructor: 'Anshu (Job alert by Anshu)',
    duration: 'Live / Full Lecture',
    thumbnail: 'https://img.youtube.com/vi/U70zyApOmqg/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/U70zyApOmqg',
    description: 'Agniveer Army, Navy and Airforce mathematics rapid calculation tricks, formula sheet, and live problem solving.',
    playlist: 'One Shot',
    chapters: [
      { title: '00:00 - Intro & Essential Shortcuts', timestamp: '00:00' },
      { title: '25:00 - High Weightage Maths Problems', timestamp: '25:00' }
    ],
    viewsCount: 11200,
    dateAdded: '2026-07-30'
  },
  {
    id: 'vid-live-4',
    title: 'Agniveer Technical & Chemistry Complete Live Class 4',
    subject: 'Chemistry',
    instructor: 'Anshu (Job alert by Anshu)',
    duration: 'Live / Full Lecture',
    thumbnail: 'https://img.youtube.com/vi/3wj1VVMXAPQ/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/3wj1VVMXAPQ',
    description: 'High scoring chemistry and general science concepts for Agniveer Technical and Army GD written examination.',
    playlist: 'One Shot',
    chapters: [
      { title: '00:00 - Periodic Table & Chemical Reactions', timestamp: '00:00' },
      { title: '35:00 - Previous Year Exam Questions', timestamp: '35:00' }
    ],
    viewsCount: 8700,
    dateAdded: '2026-07-30'
  },
  {
    id: 'vid-live-5',
    title: 'Agniveer Reasoning & Mental Ability Live Marathon Class 5',
    subject: 'Reasoning',
    instructor: 'Anshu (Job alert by Anshu)',
    duration: 'Live / Full Lecture',
    thumbnail: 'https://img.youtube.com/vi/R-RJxHoZ20M/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/R-RJxHoZ20M',
    description: 'Verbal and non-verbal reasoning shortcuts, coding-decoding, blood relations, and pattern recognition for defense exams.',
    playlist: 'One Shot',
    chapters: [
      { title: '00:00 - Verbal Reasoning Tricks', timestamp: '00:00' },
      { title: '30:00 - Non-Verbal & Series Practice', timestamp: '30:00' }
    ],
    viewsCount: 10400,
    dateAdded: '2026-07-30'
  },
  {
    id: 'vid-live-6',
    title: 'Agniveer English Grammar & Vocab Live Marathon Class 6',
    subject: 'English',
    instructor: 'Anshu (Job alert by Anshu)',
    duration: 'Live / Full Lecture',
    thumbnail: 'https://img.youtube.com/vi/ZhEO0k-irfA/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/ZhEO0k-irfA',
    description: 'Grammar rules, spotting errors, idioms, and vocabulary builder for Airforce Vayu, Navy SSR/MR and NDA.',
    playlist: 'One Shot',
    chapters: [
      { title: '00:00 - Top 50 Golden Rules', timestamp: '00:00' },
      { title: '40:00 - Vocabulary & Practice Set', timestamp: '40:00' }
    ],
    viewsCount: 7600,
    dateAdded: '2026-07-30'
  },
  {
    id: 'vid-live-7',
    title: 'Agniveer Defense PYQ & Practice Paper Live Class 7',
    subject: 'General Knowledge',
    instructor: 'Anshu (Job alert by Anshu)',
    duration: 'Live / Full Lecture',
    thumbnail: 'https://img.youtube.com/vi/LrR0WYx166A/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/LrR0WYx166A',
    description: 'Real exam pattern previous year paper analysis and top expected questions for Indian Army, Navy, and Air Force.',
    playlist: 'One Shot',
    chapters: [
      { title: '00:00 - PYQ Paper Solving', timestamp: '00:00' },
      { title: '45:00 - Expected Questions Analysis', timestamp: '45:00' }
    ],
    viewsCount: 13100,
    dateAdded: '2026-07-30'
  },
  {
    id: 'vid-live-8',
    title: 'Agniveer Top Expected MCQs & Revision Live Class 8',
    subject: 'Computer Science',
    instructor: 'Anshu (Job alert by Anshu)',
    duration: 'Live / Full Lecture',
    thumbnail: 'https://img.youtube.com/vi/D1cThZxKxWQ/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/D1cThZxKxWQ',
    description: 'Rapid-fire MCQ marathon covering computer basics, static GK, and defense awareness for Agniveer candidates.',
    playlist: 'One Shot',
    chapters: [
      { title: '00:00 - Rapid Fire MCQs Start', timestamp: '00:00' },
      { title: '30:00 - Computer & Digital GK Basics', timestamp: '30:00' }
    ],
    viewsCount: 9400,
    dateAdded: '2026-07-30'
  }
];

export const INITIAL_PYQS: PYQItem[] = [
  {
    id: 'pyq-vid-1',
    title: 'Agniveer Army GD / Technical Official PYQ Solved Paper 2025',
    exam: 'Agniveer Indian Army (GD/Tech/Tradesman)',
    year: 2025,
    subject: 'General Knowledge',
    totalQuestions: 50,
    durationMinutes: 60,
    videoUrl: 'https://www.youtube.com/embed/t8D4GXHota4',
    thumbnail: 'https://img.youtube.com/vi/t8D4GXHota4/hqdefault.jpg',
    solved: true
  },
  {
    id: 'pyq-vid-2',
    title: 'Agniveer Airforce Vayu Group X & Y PYQ Live Solved Class 2025',
    exam: 'Agniveer Indian Air Force (Vayu X & Y)',
    year: 2025,
    subject: 'Physics',
    totalQuestions: 45,
    durationMinutes: 45,
    videoUrl: 'https://www.youtube.com/embed/keHX1EWY3xE',
    thumbnail: 'https://img.youtube.com/vi/keHX1EWY3xE/hqdefault.jpg',
    solved: true
  },
  {
    id: 'pyq-vid-3',
    title: 'Agniveer Indian Navy SSR / MR Official PYQ Paper Solution 2024',
    exam: 'Agniveer Indian Navy (SSR/MR)',
    year: 2024,
    subject: 'Mathematics',
    totalQuestions: 50,
    durationMinutes: 60,
    videoUrl: 'https://www.youtube.com/embed/zRYMbJTXcP8',
    thumbnail: 'https://img.youtube.com/vi/zRYMbJTXcP8/hqdefault.jpg',
    solved: true
  },
  {
    id: 'pyq-vid-4',
    title: 'All Defense Exams PYQ Special Live Solution Class 2025',
    exam: 'All Defense Exams',
    year: 2025,
    subject: 'Reasoning',
    totalQuestions: 60,
    durationMinutes: 60,
    videoUrl: 'https://www.youtube.com/embed/x2muYI2-rco',
    thumbnail: 'https://img.youtube.com/vi/x2muYI2-rco/hqdefault.jpg',
    solved: true
  }
];

export const INITIAL_CURRENT_AFFAIRS: CurrentAffairsItem[] = [];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [];

export const INITIAL_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'ach-1',
    title: 'First Step Learner',
    description: 'Complete your first note or video lesson',
    icon: '🎯',
    unlocked: false,
    progress: 0,
    maxProgress: 1
  },
  {
    id: 'ach-2',
    title: 'Quiz Enthusiast',
    description: 'Score 80%+ on 5 different quizzes',
    icon: '⚡',
    unlocked: false,
    progress: 0,
    maxProgress: 5
  },
  {
    id: 'ach-3',
    title: '7-Day Study Streak',
    description: 'Log in and complete study sessions for 7 consecutive days',
    icon: '🔥',
    unlocked: false,
    progress: 1,
    maxProgress: 7
  },
  {
    id: 'ach-4',
    title: 'Master Scholar',
    description: 'Solve 50 MCQ questions in Mock Tests',
    icon: '🏆',
    unlocked: false,
    progress: 0,
    maxProgress: 50
  },
  {
    id: 'ach-5',
    title: 'Offline Vault Specialist',
    description: 'Download 3 PDF notes for offline reading',
    icon: '📥',
    unlocked: false,
    progress: 0,
    maxProgress: 3
  }
];

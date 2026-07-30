export type UserRole = 'student' | 'admin';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: UserRole;
  targetExam: string;
  joinDate: string;
  streakDays: number;
  totalPoints: number;
  level: number;
  completedLessons: string[]; // Note/Video IDs
  quizScores: Record<string, { score: number; total: number; percentage: number; date: string }>;
  downloadedIds: string[]; // Content IDs saved offline
  bookmarkedIds: string[]; // Content IDs bookmarked
}

export type SubjectCategory = 
  | 'Physics' 
  | 'Chemistry' 
  | 'Mathematics' 
  | 'General Knowledge' 
  | 'Reasoning' 
  | 'English' 
  | 'Computer Science';

export type ExamCategory = 
  | 'Agniveer Indian Army (GD/Tech/Tradesman)'
  | 'Agniveer Indian Air Force (Vayu X & Y)'
  | 'Agniveer Indian Navy (SSR/MR)'
  | 'NDA & NA'
  | 'CDS & AFCAT'
  | 'Indian Coast Guard & CAPF'
  | 'All Defense Exams';

export interface NoteItem {
  id: string;
  title: string;
  subject: SubjectCategory;
  topic: string;
  summary: string;
  content: string; // Markdown or rich text
  author: string;
  readTimeMinutes: number;
  dateAdded: string;
  isPdf: boolean;
  pdfUrl?: string;
  pdfSize?: string;
  pageCount?: number;
  viewsCount: number;
  isPopular?: boolean;
}

export interface Question {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  subject?: SubjectCategory;
}

export interface QuizItem {
  id: string;
  title: string;
  subject: SubjectCategory;
  exam: ExamCategory;
  category: 'MCQ Quiz' | 'Daily Quiz' | 'Mock Test';
  durationMinutes: number;
  totalMarks: number;
  questions: Question[];
  attemptsCount: number;
  dateAdded: string;
}

export interface VideoLecture {
  id: string;
  title: string;
  subject: SubjectCategory;
  instructor: string;
  duration: string; // e.g. "45:20"
  thumbnail: string;
  videoUrl: string; // YouTube embed URL or MP4 link
  description: string;
  playlist?: string; // e.g. "One Shot"
  chapters?: { title: string; timestamp: string }[];
  viewsCount: number;
  dateAdded: string;
}

export interface PYQItem {
  id: string;
  title: string;
  exam: ExamCategory;
  year: number;
  subject: SubjectCategory;
  totalQuestions: number;
  durationMinutes: number;
  pdfUrl?: string;
  videoUrl?: string;
  thumbnail?: string;
  questions?: Question[];
  solved: boolean;
}

export interface CurrentAffairsItem {
  id: string;
  title: string;
  category: 'National' | 'International' | 'Science & Tech' | 'Sports' | 'Economy';
  date: string;
  snippet: string;
  fullStory: string;
  imageUrl?: string;
  importantPoints: string[];
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'note' | 'quiz' | 'exam' | 'system';
  timestamp: string;
  isRead: boolean;
  targetId?: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  progress: number;
  maxProgress: number;
}

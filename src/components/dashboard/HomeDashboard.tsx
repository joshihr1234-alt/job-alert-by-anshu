import React from 'react';
import { motion } from 'motion/react';
import { 
  FileText, 
  FileCode, 
  HelpCircle, 
  Video, 
  BookOpen, 
  Newspaper, 
  Zap, 
  Trophy, 
  ArrowRight, 
  PlayCircle, 
  Clock, 
  Flame, 
  Bookmark, 
  Download, 
  Sparkles,
  Search
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { storageService } from '../../services/storageService';
import { TabType } from '../common/BottomNav';
import { NoteItem, QuizItem } from '../../types';

interface HomeDashboardProps {
  onNavigateTab: (tab: TabType, subCategory?: string) => void;
  onOpenContent: (type: 'note' | 'quiz' | 'video', item: any) => void;
  onOpenAiTutor: () => void;
}

export const HomeDashboard: React.FC<HomeDashboardProps> = ({ 
  onNavigateTab, 
  onOpenContent,
  onOpenAiTutor 
}) => {
  const { user } = useAuth();
  const notes = storageService.getNotes();
  const quizzes = storageService.getQuizzes();
  const videos = storageService.getVideos();
  const pyqs = storageService.getPyqs();

  const pdfCount = notes.filter(n => n.isPdf).length;
  const regularNotesCount = notes.filter(n => !n.isPdf).length;
  const dailyQuiz = quizzes.find(q => q.category === 'Daily Quiz') || quizzes[0];

  const dashboardCards = [
    {
      id: 'notes',
      title: 'Notes',
      count: `${regularNotesCount} Notes`,
      icon: FileText,
      color: 'from-blue-500 to-indigo-600',
      badge: 'Formula Sheets',
      onClick: () => onNavigateTab('study', 'notes')
    },
    {
      id: 'pdf-notes',
      title: 'PDF Notes',
      count: `${pdfCount} PDF Books`,
      icon: FileCode,
      color: 'from-red-500 to-rose-600',
      badge: 'Topper Handwritten',
      onClick: () => onNavigateTab('study', 'pdf-notes')
    },
    {
      id: 'mcq-quiz',
      title: 'MCQ Quiz',
      count: `${quizzes.length} Quizzes`,
      icon: HelpCircle,
      color: 'from-amber-500 to-orange-600',
      badge: 'Topic Mastery',
      onClick: () => onNavigateTab('quiz', 'mcq')
    },
    {
      id: 'videos',
      title: 'Video Lectures',
      count: `${videos.length} Lectures`,
      icon: Video,
      color: 'from-purple-500 to-violet-600',
      badge: 'HD One-Shots',
      onClick: () => onNavigateTab('study', 'videos')
    },
    {
      id: 'pyq',
      title: 'Previous Year Papers',
      count: `${pyqs.length} Archives`,
      icon: BookOpen,
      color: 'from-emerald-500 to-teal-600',
      badge: '2020 - 2025',
      onClick: () => onNavigateTab('study', 'pyq')
    },
    {
      id: 'current-affairs',
      title: 'Current Affairs',
      count: 'Daily Digest',
      icon: Newspaper,
      color: 'from-sky-500 to-cyan-600',
      badge: 'Daily Updates',
      onClick: () => onNavigateTab('study', 'current-affairs')
    },
    {
      id: 'daily-quiz',
      title: 'Daily Quiz',
      count: 'Featured #42',
      icon: Zap,
      color: 'from-yellow-400 to-amber-500 text-slate-950',
      badge: 'Live Competition',
      onClick: () => onNavigateTab('quiz', 'daily')
    },
    {
      id: 'mock-tests',
      title: 'Mock Tests',
      count: 'Full Length',
      icon: Trophy,
      color: 'from-pink-500 to-purple-600',
      badge: 'All India Rank',
      onClick: () => onNavigateTab('quiz', 'mock')
    },
  ];

  return (
    <div className="p-4 space-y-6 max-w-7xl mx-auto pb-8">
      
      {/* Welcome & User Greeting Card */}
      <div className="bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 text-white rounded-3xl p-6 shadow-xl relative overflow-hidden">
        {/* Background decorative circles */}
        <div className="absolute -right-6 -top-6 w-36 h-36 rounded-full bg-white/10 blur-xl pointer-events-none"></div>
        <div className="absolute right-20 -bottom-10 w-28 h-28 rounded-full bg-yellow-400/20 blur-lg pointer-events-none"></div>

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-white text-[11px] font-bold tracking-wide">
                Welcome Back 👋
              </span>
              <span className="px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[10px] font-extrabold flex items-center gap-1">
                <Flame className="w-3 h-3 fill-amber-950" /> {user?.streakDays || 5} Day Streak
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {user?.name || 'Agniveer Candidate'}
            </h1>
            <p className="text-blue-100 text-xs sm:text-sm mt-1 max-w-lg">
              Targeting <span className="font-semibold text-yellow-300">{user?.targetExam || 'Agniveer Army, Airforce, Navy & NDA'}</span>. Ready to clear your defense written exam?
            </p>
          </div>

          <button
            onClick={onOpenAiTutor}
            className="flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-amber-400 to-yellow-300 text-slate-950 font-bold text-xs shadow-lg hover:brightness-105 transition-all self-start sm:self-auto"
          >
            <Sparkles className="w-4 h-4 fill-slate-950" />
            <span>Ask AI Study Tutor</span>
          </button>
        </div>

        {/* Learning Stats Bar inside Header */}
        <div className="mt-5 pt-4 border-t border-white/20 grid grid-cols-3 gap-2 text-center">
          <div className="bg-white/10 backdrop-blur-sm p-2.5 rounded-2xl border border-white/10">
            <div className="text-lg font-extrabold text-yellow-300">{user?.completedLessons.length || 2}</div>
            <div className="text-[10px] text-blue-100 font-medium">Completed Lessons</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm p-2.5 rounded-2xl border border-white/10">
            <div className="text-lg font-extrabold text-emerald-300">{user?.totalPoints || 480}</div>
            <div className="text-[10px] text-blue-100 font-medium">Earned Points</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm p-2.5 rounded-2xl border border-white/10">
            <div className="text-lg font-extrabold text-sky-200">Level {user?.level || 3}</div>
            <div className="text-[10px] text-blue-100 font-medium">Scholar Status</div>
          </div>
        </div>
      </div>

      {/* Defense Wings Section */}
      <div className="bg-slate-900 text-white p-5 rounded-3xl border border-slate-800 shadow-xl space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></span>
            <h3 className="font-extrabold text-sm sm:text-base tracking-wide uppercase text-slate-200">
              Defense Exam Specializations
            </h3>
          </div>
          <span className="text-[11px] font-bold text-amber-400 bg-amber-400/10 px-2.5 py-0.5 rounded-full border border-amber-400/20">
            Agniveer & Officers 2026
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <button
            onClick={() => onNavigateTab('study', 'pyq')}
            className="p-3 rounded-2xl bg-slate-800/90 hover:bg-slate-800 border border-slate-700/80 text-left transition-all hover:border-emerald-500 group"
          >
            <div className="text-xl mb-1">🪖</div>
            <div className="font-extrabold text-xs text-emerald-400 group-hover:text-emerald-300">Indian Army</div>
            <div className="text-[10px] text-slate-400 mt-0.5">GD, Tech, Tradesman</div>
          </button>

          <button
            onClick={() => onNavigateTab('study', 'pyq')}
            className="p-3 rounded-2xl bg-slate-800/90 hover:bg-slate-800 border border-slate-700/80 text-left transition-all hover:border-sky-500 group"
          >
            <div className="text-xl mb-1">✈️</div>
            <div className="font-extrabold text-xs text-sky-400 group-hover:text-sky-300">Indian Air Force</div>
            <div className="text-[10px] text-slate-400 mt-0.5">Vayu X & Y Group</div>
          </button>

          <button
            onClick={() => onNavigateTab('study', 'pyq')}
            className="p-3 rounded-2xl bg-slate-800/90 hover:bg-slate-800 border border-slate-700/80 text-left transition-all hover:border-blue-500 group"
          >
            <div className="text-xl mb-1">⚓</div>
            <div className="font-extrabold text-xs text-blue-400 group-hover:text-blue-300">Indian Navy</div>
            <div className="text-[10px] text-slate-400 mt-0.5">Agniveer SSR & MR</div>
          </button>

          <button
            onClick={() => onNavigateTab('study', 'pyq')}
            className="p-3 rounded-2xl bg-slate-800/90 hover:bg-slate-800 border border-slate-700/80 text-left transition-all hover:border-amber-500 group"
          >
            <div className="text-xl mb-1">🎖️</div>
            <div className="font-extrabold text-xs text-amber-400 group-hover:text-amber-300">NDA & CDS / AFCAT</div>
            <div className="text-[10px] text-slate-400 mt-0.5">Commissioned Officers</div>
          </button>
        </div>
      </div>

      {/* Featured Live Daily Quiz Banner */}
      {dailyQuiz && (
        <motion.div
          whileHover={{ scale: 1.01 }}
          className="bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 text-white rounded-3xl p-5 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4 cursor-pointer"
          onClick={() => onOpenContent('quiz', dailyQuiz)}
        >
          <div className="flex items-center gap-4">
            <div className="p-3.5 rounded-2xl bg-white/20 backdrop-blur-md shadow">
              <Zap className="w-8 h-8 text-yellow-200 fill-current" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded-md bg-amber-950/40 text-amber-200 text-[10px] font-bold uppercase tracking-wider">
                  Featured Daily Challenge
                </span>
                <span className="text-xs text-amber-100 font-semibold flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> 15 mins
                </span>
              </div>
              <h3 className="font-extrabold text-lg sm:text-xl text-white mt-1">
                {dailyQuiz.title}
              </h3>
              <p className="text-amber-100 text-xs mt-0.5">
                {dailyQuiz.questions.length} Questions • {dailyQuiz.attemptsCount}+ students attempted today
              </p>
            </div>
          </div>

          <button className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-white text-orange-600 font-extrabold text-xs shadow-md flex items-center justify-center gap-2 hover:bg-amber-50 transition-colors">
            Start Challenge <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>
      )}

      {/* Core App Feature Cards Grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
              Study Modules & Practice
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Select a module to read notes, solve quizzes, or view PYQs
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
          {dashboardCards.map((card) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.id}
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={card.onClick}
                className="bg-white dark:bg-slate-800/80 p-4 rounded-3xl border border-slate-200 dark:border-slate-700/80 shadow-md hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between h-36 relative overflow-hidden group"
              >
                {/* Top icon and badge */}
                <div className="flex items-start justify-between">
                  <div className={`p-2.5 rounded-2xl bg-gradient-to-br ${card.color} text-white shadow`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                    {card.badge}
                  </span>
                </div>

                {/* Bottom details */}
                <div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {card.title}
                  </h3>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 font-medium mt-0.5 flex items-center justify-between">
                    <span>{card.count}</span>
                    <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-blue-600 dark:text-blue-400" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Quick Resume / Recommended Study Material */}
      <div className="bg-white dark:bg-slate-800/60 p-5 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <PlayCircle className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <h3 className="font-bold text-base text-slate-900 dark:text-white">
              Continue Learning
            </h3>
          </div>
          <button
            onClick={() => onNavigateTab('study', 'notes')}
            className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline"
          >
            View All
          </button>
        </div>

        {/* Item Card */}
        {notes.length > 0 ? (
          <div
            onClick={() => onOpenContent('note', notes[0])}
            className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-750/50 border border-slate-200 dark:border-slate-700/60 flex items-center justify-between gap-4 cursor-pointer hover:bg-blue-50/50 dark:hover:bg-slate-700 transition-all"
          >
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-300 font-bold">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                  {notes[0].subject} • {notes[0].topic}
                </span>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white line-clamp-1">
                  {notes[0].title}
                </h4>
                <span className="text-[11px] text-slate-500 dark:text-slate-400">
                  By {notes[0].author} • {notes[0].readTimeMinutes} min read
                </span>
              </div>
            </div>

            <button className="p-2 rounded-xl bg-blue-600 text-white font-bold text-xs flex items-center gap-1 shadow hover:bg-blue-700 transition-colors shrink-0">
              Read <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <div className="text-center py-6 text-slate-400 dark:text-slate-500 text-xs font-medium bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700">
            No active study material available yet. Use the Admin Portal to upload notes or quizzes!
          </div>
        )}
      </div>

    </div>
  );
};

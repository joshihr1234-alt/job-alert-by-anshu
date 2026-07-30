import React, { useState } from 'react';
import { 
  Search, 
  Bell, 
  Moon, 
  Sun, 
  Flame, 
  Wifi, 
  WifiOff, 
  GraduationCap, 
  User, 
  ShieldCheck, 
  Sparkles,
  X,
  FileText,
  HelpCircle,
  Video,
  BookOpen
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useOffline } from '../../context/OfflineContext';
import { storageService } from '../../services/storageService';
import { NoteItem, QuizItem, VideoLecture } from '../../types';

interface HeaderProps {
  onOpenNotifications: () => void;
  onOpenAuth: () => void;
  onOpenAiTutor: () => void;
  onSelectContent?: (type: 'note' | 'quiz' | 'video', item: any) => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  onOpenNotifications, 
  onOpenAuth,
  onOpenAiTutor,
  onSelectContent
}) => {
  const { user, isDarkMode, toggleDarkMode, isAuthenticated, role } = useAuth();
  const { isOffline, toggleOfflineMode } = useOffline();

  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Search Results calculation
  const allNotes = storageService.getNotes();
  const allQuizzes = storageService.getQuizzes();
  const allVideos = storageService.getVideos();

  const filteredNotes = searchQuery.trim() 
    ? allNotes.filter(n => n.title.toLowerCase().includes(searchQuery.toLowerCase()) || n.subject.toLowerCase().includes(searchQuery.toLowerCase()))
    : [];

  const filteredQuizzes = searchQuery.trim()
    ? allQuizzes.filter(q => q.title.toLowerCase().includes(searchQuery.toLowerCase()) || q.subject.toLowerCase().includes(searchQuery.toLowerCase()))
    : [];

  const filteredVideos = searchQuery.trim()
    ? allVideos.filter(v => v.title.toLowerCase().includes(searchQuery.toLowerCase()) || v.subject.toLowerCase().includes(searchQuery.toLowerCase()))
    : [];

  const notifications = storageService.getNotifications();
  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <header className="sticky top-0 z-30 bg-blue-700 dark:bg-slate-900 text-white shadow-md transition-colors border-b border-blue-600/50 dark:border-slate-800">
      <div className="px-4 py-3 flex items-center justify-between gap-3 max-w-7xl mx-auto">
        
        {/* Brand Logo & Name */}
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-white text-blue-700 flex items-center justify-center font-bold shadow-md overflow-hidden ring-2 ring-amber-400/80">
            <img src="/app-icon.jpg" alt="Job Alert by Anshu Logo" className="w-full h-full object-cover" />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-lg tracking-tight leading-none text-white">
                Job Alert <span className="text-blue-200">by Anshu</span>
              </span>
              {role === 'admin' && (
                <span className="px-1.5 py-0.5 text-[10px] bg-amber-400 text-amber-950 font-bold rounded-md uppercase tracking-wider">
                  Admin
                </span>
              )}
            </div>
            <span className="text-[10px] text-blue-200/90 font-medium leading-tight">
              {user?.targetExam || 'Target: Agniveer & Defense Exams'}
            </span>
          </div>
        </div>

        {/* Search Bar - Desktop & Mobile Expandable */}
        <div className="relative flex-1 max-w-md hidden sm:block">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-blue-200" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search notes, formulas, PYQs, quizzes..."
              className="w-full pl-9 pr-8 py-1.5 rounded-full bg-blue-800/60 dark:bg-slate-800 text-sm text-white placeholder-blue-200/70 border border-blue-500/30 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-yellow-300 transition-all"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-blue-200 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Search Results Dropdown */}
          {searchQuery.trim() !== '' && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 max-h-96 overflow-y-auto p-3 z-50">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider px-2 mb-2">
                Search Results ({filteredNotes.length + filteredQuizzes.length + filteredVideos.length})
              </div>

              {filteredNotes.length === 0 && filteredQuizzes.length === 0 && filteredVideos.length === 0 ? (
                <div className="p-4 text-center text-sm text-slate-500 dark:text-slate-400">
                  No matching notes, quizzes, or videos found for "{searchQuery}".
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredNotes.length > 0 && (
                    <div>
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 mb-1 px-2">
                        <FileText className="w-3.5 h-3.5" /> Notes ({filteredNotes.length})
                      </div>
                      {filteredNotes.slice(0, 3).map((note) => (
                        <div
                          key={note.id}
                          onClick={() => {
                            if (onSelectContent) onSelectContent('note', note);
                            setSearchQuery('');
                          }}
                          className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-xl cursor-pointer text-sm transition-colors"
                        >
                          <div className="font-medium text-slate-900 dark:text-white">{note.title}</div>
                          <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2">
                            <span>{note.subject}</span> • <span>{note.readTimeMinutes} min read</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {filteredQuizzes.length > 0 && (
                    <div>
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-600 dark:text-amber-400 mb-1 px-2">
                        <HelpCircle className="w-3.5 h-3.5" /> Quizzes ({filteredQuizzes.length})
                      </div>
                      {filteredQuizzes.slice(0, 3).map((quiz) => (
                        <div
                          key={quiz.id}
                          onClick={() => {
                            if (onSelectContent) onSelectContent('quiz', quiz);
                            setSearchQuery('');
                          }}
                          className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-xl cursor-pointer text-sm transition-colors"
                        >
                          <div className="font-medium text-slate-900 dark:text-white">{quiz.title}</div>
                          <div className="text-xs text-slate-500 dark:text-slate-400">
                            {quiz.subject} • {quiz.questions.length} Questions
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {filteredVideos.length > 0 && (
                    <div>
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-purple-600 dark:text-purple-400 mb-1 px-2">
                        <Video className="w-3.5 h-3.5" /> Video Lectures ({filteredVideos.length})
                      </div>
                      {filteredVideos.slice(0, 3).map((vid) => (
                        <div
                          key={vid.id}
                          onClick={() => {
                            if (onSelectContent) onSelectContent('video', vid);
                            setSearchQuery('');
                          }}
                          className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-xl cursor-pointer text-sm transition-colors"
                        >
                          <div className="font-medium text-slate-900 dark:text-white">{vid.title}</div>
                          <div className="text-xs text-slate-500 dark:text-slate-400">
                            {vid.subject} • {vid.duration}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          
          {/* AI Tutor Button */}
          <button
            onClick={onOpenAiTutor}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-gradient-to-r from-amber-400 to-yellow-300 text-amber-950 font-bold text-xs shadow-sm hover:brightness-105 transition-all"
            title="Ask AI Tutor"
          >
            <Sparkles className="w-3.5 h-3.5 fill-current" />
            <span className="hidden md:inline">Ask AI</span>
          </button>

          {/* Streak Badge */}
          {user && (
            <div className="hidden sm:flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-800/80 dark:bg-slate-800 border border-blue-500/40 dark:border-slate-700 text-xs text-amber-300 font-semibold">
              <Flame className="w-3.5 h-3.5 fill-amber-400" />
              <span>{user.streakDays} Days</span>
            </div>
          )}

          {/* Offline Mode Toggle */}
          <button
            onClick={toggleOfflineMode}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-semibold transition-all border ${
              isOffline 
                ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-sm animate-pulse'
                : 'bg-blue-800/60 dark:bg-slate-800 text-blue-100 border-blue-500/30 dark:border-slate-700 hover:bg-blue-800'
            }`}
            title={isOffline ? 'Offline Mode Active (Cached Content Only)' : 'Online Mode'}
          >
            {isOffline ? (
              <>
                <WifiOff className="w-3.5 h-3.5" />
                <span className="hidden xs:inline">Offline</span>
              </>
            ) : (
              <>
                <Wifi className="w-3.5 h-3.5 text-emerald-300" />
                <span className="hidden xs:inline">Online</span>
              </>
            )}
          </button>

          {/* Dark Mode Toggle */}
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-full bg-blue-800/60 dark:bg-slate-800 text-blue-100 hover:bg-blue-800 dark:hover:bg-slate-700 transition-colors"
            title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {isDarkMode ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Notifications Bell */}
          <button
            onClick={onOpenNotifications}
            className="relative p-2 rounded-full bg-blue-800/60 dark:bg-slate-800 text-blue-100 hover:bg-blue-800 dark:hover:bg-slate-700 transition-colors"
            title="Notifications"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-blue-700 dark:border-slate-900 animate-bounce" />
            )}
          </button>

          {/* Profile / Auth Avatar */}
          <button
            onClick={onOpenAuth}
            className="flex items-center justify-center w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 text-white font-semibold text-xs border border-white/30 transition-all overflow-hidden"
            title={isAuthenticated ? `${user?.name} (Click for Auth/Profile)` : 'Sign In'}
          >
            {isAuthenticated && user?.avatar ? (
              <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
            ) : (
              <User className="w-4 h-4" />
            )}
          </button>

        </div>
      </div>

      {/* Mobile Search Bar Expansion */}
      <div className="px-4 pb-2.5 sm:hidden">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-blue-200" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search notes, PYQs, quizzes..."
            className="w-full pl-9 pr-8 py-1.5 rounded-full bg-blue-800/80 dark:bg-slate-800 text-xs text-white placeholder-blue-200/70 border border-blue-500/30 focus:outline-none"
          />
        </div>
      </div>
    </header>
  );
};

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  User, 
  Flame, 
  Award, 
  Trophy, 
  BookOpen, 
  ShieldCheck, 
  LogOut, 
  Edit3, 
  CheckCircle2, 
  Zap, 
  Lock, 
  Star,
  Sparkles,
  ChevronRight
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { storageService } from '../../services/storageService';

interface ProfileViewProps {
  onOpenAdminPortal: () => void;
  onOpenAuth: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({ onOpenAdminPortal, onOpenAuth }) => {
  const { user, switchRole, logout, updateTargetExam } = useAuth();
  const [isEditingExam, setIsEditingExam] = useState(false);
  const [examInput, setExamInput] = useState(user?.targetExam || 'Agniveer Indian Army (GD/Tech/Tradesman)');

  const achievements = storageService.getAchievements();

  const handleSaveExam = () => {
    updateTargetExam(examInput);
    setIsEditingExam(false);
  };

  const exams = [
    'Agniveer Indian Army (GD/Tech/Tradesman)',
    'Agniveer Indian Air Force (Vayu X & Y)',
    'Agniveer Indian Navy (SSR/MR)',
    'NDA & NA Entrance Exam',
    'CDS & AFCAT Officer Exam',
    'Indian Coast Guard & CAPF'
  ];

  const totalPoints = user?.totalPoints || 480;
  const currentLevel = user?.level || 3;
  const nextLevelPoints = currentLevel * 200;
  const levelProgress = Math.min(100, Math.round((totalPoints / nextLevelPoints) * 100));

  return (
    <div className="p-4 space-y-6 max-w-7xl mx-auto pb-8">
      
      {/* Profile Header Card */}
      <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-md relative overflow-hidden">
        <div className="flex flex-col sm:flex-row items-center gap-5">
          <img
            src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80'}
            alt={user?.name}
            className="w-20 h-20 rounded-full object-cover ring-4 ring-blue-600 shadow-lg"
          />

          <div className="text-center sm:text-left flex-1">
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                {user?.name || 'Hardik Sharma'}
              </h1>
              {user?.role === 'admin' ? (
                <span className="px-2.5 py-0.5 rounded-full bg-amber-400 text-amber-950 font-extrabold text-[10px] uppercase">
                  Admin
                </span>
              ) : (
                <span className="px-2.5 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-extrabold text-[10px] uppercase">
                  Student
                </span>
              )}
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{user?.email}</p>

            {/* Target Exam Switcher */}
            <div className="mt-3 flex items-center justify-center sm:justify-start gap-2">
              {isEditingExam ? (
                <div className="flex items-center gap-2">
                  <select
                    value={examInput}
                    onChange={(e) => setExamInput(e.target.value)}
                    className="p-1.5 rounded-xl bg-slate-100 dark:bg-slate-700 text-xs font-semibold text-slate-900 dark:text-white"
                  >
                    {exams.map((ex) => (
                      <option key={ex} value={ex}>{ex}</option>
                    ))}
                  </select>
                  <button
                    onClick={handleSaveExam}
                    className="px-3 py-1 bg-blue-600 text-white rounded-xl text-xs font-bold"
                  >
                    Save
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 font-bold text-xs border border-blue-200 dark:border-blue-900">
                    Target: {user?.targetExam}
                  </span>
                  <button
                    onClick={() => setIsEditingExam(true)}
                    className="p-1 text-slate-400 hover:text-blue-600"
                    title="Edit Target Exam"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="flex sm:flex-col gap-2 w-full sm:w-auto">
            {user?.role === 'admin' ? (
              <button
                onClick={onOpenAdminPortal}
                className="w-full px-5 py-2.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-amber-950 font-extrabold text-xs shadow-md flex items-center justify-center gap-2"
              >
                <ShieldCheck className="w-4 h-4" /> Admin Portal
              </button>
            ) : (
              <button
                onClick={() => switchRole('admin')}
                className="w-full px-5 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-200 font-extrabold text-xs flex items-center justify-center gap-2 hover:bg-slate-200"
              >
                Switch to Admin Mode
              </button>
            )}

            <button
              onClick={onOpenAuth}
              className="w-full px-4 py-2 rounded-2xl bg-slate-50 dark:bg-slate-750 text-slate-600 dark:text-slate-300 font-bold text-xs"
            >
              Auth Settings
            </button>
          </div>
        </div>
      </div>

      {/* Level & Points Progression Card */}
      <div className="bg-gradient-to-r from-blue-700 to-indigo-800 text-white p-6 rounded-3xl shadow-lg space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-white/10 backdrop-blur-md">
              <Star className="w-6 h-6 text-yellow-300 fill-current" />
            </div>
            <div>
              <span className="text-xs text-blue-200 font-medium">Current Scholar Rank</span>
              <h3 className="text-xl font-extrabold">Level {currentLevel} Master Learner</h3>
            </div>
          </div>
          <div className="text-right">
            <span className="text-2xl font-extrabold text-yellow-300">{totalPoints}</span>
            <span className="text-xs text-blue-200 block">Total XP Points</span>
          </div>
        </div>

        {/* Level Progress Bar */}
        <div>
          <div className="flex justify-between text-xs font-semibold text-blue-200 mb-1.5">
            <span>Progress to Level {currentLevel + 1}</span>
            <span>{totalPoints} / {nextLevelPoints} XP ({levelProgress}%)</span>
          </div>
          <div className="w-full h-3 bg-blue-900/60 rounded-full overflow-hidden p-0.5 border border-white/20">
            <div 
              className="h-full bg-gradient-to-r from-yellow-300 to-amber-400 rounded-full transition-all duration-500"
              style={{ width: `${levelProgress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Progress Tracker & Stats Grid */}
      <div>
        <h2 className="text-lg font-extrabold text-slate-900 dark:text-white mb-3">
          Detailed Learning Analytics
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
          <div className="bg-white dark:bg-slate-800 p-4 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm text-center">
            <div className="text-2xl font-extrabold text-blue-600 dark:text-blue-400">
              {user?.completedLessons.length || 2}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-1">
              Completed Lessons
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 p-4 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm text-center">
            <div className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">
              {Object.keys(user?.quizScores || {}).length || 1}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-1">
              Quizzes Attempted
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 p-4 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm text-center">
            <div className="text-2xl font-extrabold text-amber-500">
              {user?.streakDays || 5} Days
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-1">
              Daily Study Streak
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 p-4 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm text-center">
            <div className="text-2xl font-extrabold text-purple-600 dark:text-purple-400">
              {user?.downloadedIds.length || 3}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-1">
              Offline Downloads
            </div>
          </div>
        </div>
      </div>

      {/* Achievements Badges Section */}
      <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-500" />
            Achievements & Badges
          </h3>
          <span className="text-xs font-bold text-slate-400">
            {achievements.filter(a => a.unlocked).length} / {achievements.length} Unlocked
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {achievements.map((ach) => (
            <div
              key={ach.id}
              className={`p-4 rounded-2xl border flex items-center gap-3 transition-all ${
                ach.unlocked
                  ? 'bg-amber-50/50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-900/60 shadow-sm'
                  : 'bg-slate-50 dark:bg-slate-750/30 border-slate-200 dark:border-slate-700 opacity-60'
              }`}
            >
              <div className="text-3xl p-2 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
                {ach.icon}
              </div>
              <div>
                <div className="font-bold text-xs text-slate-900 dark:text-white flex items-center gap-1.5">
                  {ach.title}
                  {ach.unlocked ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  ) : (
                    <Lock className="w-3.5 h-3.5 text-slate-400" />
                  )}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  {ach.description}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

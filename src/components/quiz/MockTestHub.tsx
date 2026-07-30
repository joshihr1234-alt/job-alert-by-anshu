import React, { useState } from 'react';
import { motion } from 'motion/react';
import { HelpCircle, Zap, Trophy, Clock, PlayCircle, Users, Award, BookOpen } from 'lucide-react';
import { storageService } from '../../services/storageService';
import { QuizItem } from '../../types';

interface MockTestHubProps {
  onStartQuiz: (quiz: QuizItem) => void;
  initialCategory?: string;
}

export const MockTestHub: React.FC<MockTestHubProps> = ({ onStartQuiz, initialCategory }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory || 'All');

  const quizzes = storageService.getQuizzes();

  const categories = ['All', 'Daily Quiz', 'MCQ Quiz', 'Mock Test'];

  const filteredQuizzes = quizzes.filter((q) => {
    if (selectedCategory === 'All') return true;
    if (selectedCategory === 'Daily Quiz') return q.category === 'Daily Quiz';
    if (selectedCategory === 'MCQ Quiz') return q.category === 'MCQ Quiz';
    if (selectedCategory === 'Mock Test') return q.category === 'Mock Test';
    return true;
  });

  return (
    <div className="p-4 space-y-5 max-w-7xl mx-auto pb-8">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          <Trophy className="w-6 h-6 text-amber-500" />
          Quiz & Mock Test Portal
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Timed defense MCQ quizzes, Agniveer Army/Navy/Air Force daily challenges, and full-length mock tests
        </p>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
              selectedCategory === cat
                ? 'bg-amber-500 text-slate-950 shadow-md font-extrabold'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Quizzes List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredQuizzes.length === 0 ? (
          <div className="col-span-full py-12 text-center text-slate-400 bg-white dark:bg-slate-800/60 rounded-3xl border border-dashed border-slate-300 dark:border-slate-700">
            <Trophy className="w-12 h-12 mx-auto mb-2 text-slate-300 dark:text-slate-600" />
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">No quizzes or mock tests available yet.</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Admin can create and publish new quizzes from the Admin Portal.
            </p>
          </div>
        ) : (
          filteredQuizzes.map((quiz) => (
          <motion.div
            key={quiz.id}
            whileHover={{ y: -3 }}
            className="bg-white dark:bg-slate-800 p-5 rounded-3xl border border-slate-200 dark:border-slate-700/80 shadow-md hover:shadow-xl transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="px-2.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 text-[10px] font-extrabold uppercase tracking-wider">
                  {quiz.category}
                </span>
                <span className="text-[10px] text-slate-400 font-bold flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> {quiz.durationMinutes} mins
                </span>
              </div>

              <h3 className="font-bold text-base text-slate-900 dark:text-white">
                {quiz.title}
              </h3>

              <div className="mt-2 text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2">
                <span>{quiz.subject}</span> • <span>{quiz.questions.length} Questions</span> • <span>{quiz.totalMarks} Marks</span>
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between">
              <span className="text-[11px] text-slate-400 font-medium flex items-center gap-1">
                <Users className="w-3.5 h-3.5 text-amber-500" /> {quiz.attemptsCount}+ Attempts
              </span>

              <button
                onClick={() => onStartQuiz(quiz)}
                className="px-4 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow transition-colors flex items-center gap-1"
              >
                <PlayCircle className="w-3.5 h-3.5" /> Start Quiz
              </button>
            </div>
          </motion.div>
        ))
      )}
      </div>

    </div>
  );
};

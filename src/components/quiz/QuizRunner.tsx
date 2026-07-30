import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { 
  Clock, 
  HelpCircle, 
  CheckCircle2, 
  XCircle, 
  ArrowRight, 
  ArrowLeft, 
  Award, 
  RefreshCw, 
  BookOpen,
  Bookmark,
  AlertTriangle
} from 'lucide-react';
import { QuizItem } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { storageService } from '../../services/storageService';

interface QuizRunnerProps {
  quiz: QuizItem;
  onExit: () => void;
}

export const QuizRunner: React.FC<QuizRunnerProps> = ({ quiz, onExit }) => {
  const { recordQuizScore } = useAuth();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<number, number>>({});
  const [timeLeftSeconds, setTimeLeftSeconds] = useState(quiz.durationMinutes * 60);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Timer Countdown
  useEffect(() => {
    if (isSubmitted) return;
    const interval = setInterval(() => {
      setTimeLeftSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          handleSubmitQuiz();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isSubmitted]);

  const currentQ = quiz.questions[currentIndex];

  const handleSelectOption = (optionIndex: number) => {
    if (isSubmitted) return;
    setUserAnswers((prev) => ({
      ...prev,
      [currentIndex]: optionIndex,
    }));
  };

  const calculateScore = () => {
    let score = 0;
    quiz.questions.forEach((q, idx) => {
      if (userAnswers[idx] === q.correctIndex) {
        score += 4; // Standard +4 marks for correct
      } else if (userAnswers[idx] !== undefined) {
        score -= 1; // Negative -1 for incorrect
      }
    });
    return Math.max(0, score);
  };

  const handleSubmitQuiz = () => {
    const finalScore = calculateScore();
    const maxMarks = quiz.questions.length * 4;
    recordQuizScore(quiz.id, finalScore, maxMarks);
    storageService.incrementQuizAttempts(quiz.id);
    setIsSubmitted(true);

    // Trigger confetti if high score
    if (finalScore >= maxMarks * 0.5) {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const totalAnswered = Object.keys(userAnswers).length;

  return (
    <div className="min-h-[85vh] p-4 flex flex-col justify-between max-w-4xl mx-auto">
      
      {/* Top Test Navigation Bar */}
      <div className="bg-white dark:bg-slate-800 p-4 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-md flex items-center justify-between mb-4">
        <div>
          <span className="px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-[10px] font-bold uppercase">
            {quiz.category} • {quiz.subject}
          </span>
          <h2 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white line-clamp-1">
            {quiz.title}
          </h2>
        </div>

        {!isSubmitted ? (
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 font-bold text-xs border border-amber-200 dark:border-amber-900">
              <Clock className="w-4 h-4" />
              <span>{formatTime(timeLeftSeconds)}</span>
            </div>
            <button
              onClick={handleSubmitQuiz}
              className="px-4 py-1.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow"
            >
              Submit Test
            </button>
          </div>
        ) : (
          <button
            onClick={onExit}
            className="px-4 py-1.5 rounded-2xl bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-100 font-bold text-xs"
          >
            Exit Test
          </button>
        )}
      </div>

      {!isSubmitted ? (
        <div className="space-y-4">
          
          {/* Question Palette Shortcuts */}
          <div className="flex items-center gap-2 overflow-x-auto p-2 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700">
            {quiz.questions.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-8 h-8 rounded-xl text-xs font-bold transition-all shrink-0 ${
                  currentIndex === idx
                    ? 'ring-2 ring-blue-600 bg-blue-600 text-white shadow'
                    : userAnswers[idx] !== undefined
                    ? 'bg-emerald-500 text-white'
                    : 'bg-white dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>

          {/* Current Question Card */}
          <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-md">
            <div className="flex items-center justify-between text-xs text-slate-400 font-medium mb-3">
              <span>Question {currentIndex + 1} of {quiz.questions.length}</span>
              <span className="text-emerald-500 font-semibold">+4 Marks / -1 Negative</span>
            </div>

            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug mb-6">
              {currentQ.question}
            </h3>

            {/* Options */}
            <div className="space-y-3">
              {currentQ.options.map((optionText, optIdx) => {
                const isSelected = userAnswers[currentIndex] === optIdx;

                return (
                  <button
                    key={optIdx}
                    onClick={() => handleSelectOption(optIdx)}
                    className={`w-full p-4 rounded-2xl border text-left text-xs sm:text-sm font-medium transition-all flex items-center justify-between ${
                      isSelected
                        ? 'bg-blue-50 dark:bg-blue-950/40 border-blue-600 dark:border-blue-500 text-blue-900 dark:text-blue-100 shadow-sm'
                        : 'bg-slate-50 dark:bg-slate-750/50 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center ${
                        isSelected ? 'bg-blue-600 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                      }`}>
                        {String.fromCharCode(65 + optIdx)}
                      </span>
                      <span>{optionText}</span>
                    </div>

                    {isSelected && <CheckCircle2 className="w-5 h-5 text-blue-600 dark:text-blue-400" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bottom Prev/Next navigation */}
          <div className="flex items-center justify-between pt-2">
            <button
              onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
              disabled={currentIndex === 0}
              className="px-4 py-2 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold text-xs disabled:opacity-40 flex items-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" /> Previous
            </button>

            <span className="text-xs text-slate-400 font-medium">
              Answered {totalAnswered} / {quiz.questions.length}
            </span>

            <button
              onClick={() => setCurrentIndex((prev) => Math.min(quiz.questions.length - 1, prev + 1))}
              disabled={currentIndex === quiz.questions.length - 1}
              className="px-4 py-2 rounded-2xl bg-blue-600 text-white font-bold text-xs disabled:opacity-40 flex items-center gap-1.5 shadow"
            >
              Next <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      ) : (
        /* Test Score Result Screen */
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white dark:bg-slate-800 p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xl text-center space-y-6"
        >
          <div className="w-20 h-20 mx-auto rounded-full bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400 flex items-center justify-center shadow-lg">
            <Award className="w-10 h-10" />
          </div>

          <div>
            <span className="px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-xs font-extrabold uppercase tracking-wider">
              Test Completed
            </span>
            <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mt-2">
              Score: {calculateScore()} / {quiz.questions.length * 4} Marks
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              You correctly answered {Object.entries(userAnswers).filter(([idx, val]) => quiz.questions[Number(idx)].correctIndex === val).length} out of {quiz.questions.length} questions.
            </p>
          </div>

          {/* Solutions & Explanations */}
          <div className="text-left space-y-4 pt-4 border-t border-slate-100 dark:border-slate-700">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">
              Question Solutions & Explanations:
            </h3>

            {quiz.questions.map((q, idx) => {
              const userChoice = userAnswers[idx];
              const isCorrect = userChoice === q.correctIndex;

              return (
                <div
                  key={idx}
                  className={`p-4 rounded-2xl border text-xs space-y-2 ${
                    isCorrect
                      ? 'bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900'
                      : 'bg-red-50/60 dark:bg-red-950/20 border-red-200 dark:border-red-900'
                  }`}
                >
                  <div className="font-bold text-slate-900 dark:text-white flex items-center justify-between">
                    <span>Q{idx + 1}. {q.question}</span>
                    {isCorrect ? (
                      <span className="text-emerald-600 font-bold flex items-center gap-1">+4 Marks</span>
                    ) : (
                      <span className="text-red-500 font-bold flex items-center gap-1">-1 Mark</span>
                    )}
                  </div>

                  <div className="text-slate-600 dark:text-slate-300 font-medium">
                    Your Choice: {userChoice !== undefined ? `${String.fromCharCode(65 + userChoice)}. ${q.options[userChoice]}` : 'Unanswered'}
                  </div>

                  <div className="font-bold text-emerald-700 dark:text-emerald-400">
                    Correct Option: {String.fromCharCode(65 + q.correctIndex)}. {q.options[q.correctIndex]}
                  </div>

                  <div className="p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300">
                    💡 <strong>Explanation:</strong> {q.explanation}
                  </div>
                </div>
              );
            })}
          </div>

          <button
            onClick={onExit}
            className="w-full py-3 rounded-2xl bg-blue-600 text-white font-bold text-xs shadow-md hover:bg-blue-700 transition-colors"
          >
            Return to Dashboard
          </button>
        </motion.div>
      )}

    </div>
  );
};

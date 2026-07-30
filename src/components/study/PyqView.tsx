import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Calendar, FileCheck, X, Video, Play } from 'lucide-react';
import { storageService } from '../../services/storageService';
import { PYQItem } from '../../types';

export const PyqView: React.FC = () => {
  const [selectedExam, setSelectedExam] = useState<string>('All');
  const [activePyq, setActivePyq] = useState<PYQItem | null>(null);

  const pyqs = storageService.getPyqs();

  const exams = [
    'All', 
    'Agniveer Indian Army (GD/Tech/Tradesman)', 
    'Agniveer Indian Air Force (Vayu X & Y)', 
    'Agniveer Indian Navy (SSR/MR)', 
    'NDA & NA', 
    'CDS & AFCAT',
    'All Defense Exams'
  ];

  const filteredPyqs = pyqs.filter((p) => selectedExam === 'All' || p.exam === selectedExam);

  const formatEmbedUrl = (url?: string) => {
    if (!url) return '';
    if (url.includes('youtube.com/live/')) {
      const id = url.split('youtube.com/live/')[1]?.split('?')[0];
      return `https://www.youtube.com/embed/${id}`;
    }
    if (url.includes('watch?v=')) {
      const id = url.split('watch?v=')[1]?.split('&')[0];
      return `https://www.youtube.com/embed/${id}`;
    }
    if (url.includes('youtu.be/')) {
      const id = url.split('youtu.be/')[1]?.split('?')[0];
      return `https://www.youtube.com/embed/${id}`;
    }
    return url;
  };

  return (
    <div className="p-4 space-y-5 max-w-7xl mx-auto pb-8">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          <BookOpen className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
          Previous Year Papers (PYQs) & Video Solutions
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Official solved exam question papers and video solutions from Job alert by Anshu
        </p>
      </div>

      {/* Exam Filter Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        {exams.map((exam) => (
          <button
            key={exam}
            onClick={() => setSelectedExam(exam)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
              selectedExam === exam
                ? 'bg-emerald-600 text-white shadow-md'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-750'
            }`}
          >
            {exam}
          </button>
        ))}
      </div>

      {/* PYQs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredPyqs.length === 0 ? (
          <div className="col-span-full py-12 text-center text-slate-400 bg-white dark:bg-slate-800/60 rounded-3xl border border-dashed border-slate-300 dark:border-slate-700">
            <BookOpen className="w-12 h-12 mx-auto mb-2 text-slate-300 dark:text-slate-600" />
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">No Previous Year Papers available yet.</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Solved papers will be uploaded by faculty soon.
            </p>
          </div>
        ) : (
          filteredPyqs.map((pyq) => (
          <motion.div
            key={pyq.id}
            whileHover={{ y: -3 }}
            className="bg-white dark:bg-slate-800 p-5 rounded-3xl border border-slate-200 dark:border-slate-700/80 shadow-md hover:shadow-xl transition-all flex flex-col justify-between overflow-hidden"
          >
            <div>
              {/* Thumbnail if video PYQ */}
              {pyq.thumbnail && (
                <div 
                  onClick={() => setActivePyq(pyq)}
                  className="relative w-full aspect-video rounded-2xl overflow-hidden mb-3.5 group cursor-pointer bg-slate-900"
                >
                  <img
                    src={pyq.thumbnail}
                    alt={pyq.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-emerald-600/90 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Play className="w-6 h-6 fill-current ml-0.5" />
                    </div>
                  </div>
                  <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/80 text-white text-[10px] font-bold flex items-center gap-1">
                    <Video className="w-3 h-3 text-emerald-400" /> Video Solution
                  </span>
                </div>
              )}

              <div className="flex items-center justify-between mb-2">
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-[10px] font-extrabold uppercase tracking-wider">
                  {pyq.exam}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-[10px] font-bold flex items-center gap-1">
                  <Calendar className="w-3 h-3" /> {pyq.year}
                </span>
              </div>

              <h3 className="font-bold text-base text-slate-900 dark:text-white line-clamp-2">
                {pyq.title}
              </h3>

              <div className="mt-2 flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                <span>{pyq.subject}</span> • <span>{pyq.totalQuestions} Questions</span> • <span>{pyq.durationMinutes} mins</span>
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between">
              <span className="flex items-center gap-1 text-[11px] text-emerald-600 dark:text-emerald-400 font-bold">
                <FileCheck className="w-4 h-4" /> 100% Solved
              </span>

              <button
                onClick={() => setActivePyq(pyq)}
                className="px-4 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow transition-colors flex items-center gap-1.5"
              >
                {pyq.videoUrl ? <Play className="w-3.5 h-3.5 fill-current" /> : null}
                {pyq.videoUrl ? 'Watch Solution' : 'Solve Paper'}
              </button>
            </div>
          </motion.div>
        ))
      )}
      </div>

      {/* Solved PYQ Modal */}
      <AnimatePresence>
        {activePyq && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/70 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="w-full max-w-4xl bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[92vh]"
            >
              <div className="p-4 px-6 bg-emerald-700 text-white flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-base">{activePyq.title}</h3>
                  <span className="text-xs text-emerald-100">
                    {activePyq.exam} ({activePyq.year}) • {activePyq.totalQuestions} Questions
                  </span>
                </div>
                <button onClick={() => setActivePyq(null)} className="p-1 rounded-full text-white/80 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="overflow-y-auto flex-1 p-6 space-y-4">
                {/* Video Player if present */}
                {activePyq.videoUrl && (
                  <div className="w-full bg-black aspect-video rounded-2xl overflow-hidden shadow-lg border border-slate-800 mb-4">
                    <iframe
                      src={formatEmbedUrl(activePyq.videoUrl)}
                      title={activePyq.title}
                      className="w-full h-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                )}

                <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 text-xs text-emerald-900 dark:text-emerald-200 font-medium">
                  📝 <strong>Official PYQ Video Solution:</strong> Live paper discussion and verified step-by-step solutions by Job alert by Anshu channel.
                </div>

                <div className="space-y-4 text-xs sm:text-sm">
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                    <h4 className="font-bold text-slate-900 dark:text-white">
                      Q1. If velocity of a particle is given by v = 3t^2 + 2t, what is the displacement from t = 0 to t = 2s?
                    </h4>
                    <div className="mt-3 p-3 bg-white dark:bg-slate-750 rounded-xl border border-emerald-300 dark:border-emerald-800 text-xs text-emerald-800 dark:text-emerald-300 font-semibold">
                      ✅ <strong>Correct Answer: 12 meters</strong>
                      <p className="mt-1 text-slate-600 dark:text-slate-300 font-normal">
                        Solution: $s = \int_0^2 (3t^2 + 2t) dt = [t^3 + t^2]_0^2 = 8 + 4 = 12$ meters.
                      </p>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                    <h4 className="font-bold text-slate-900 dark:text-white">
                      Q2. Which element has the highest electron gain enthalpy in the periodic table?
                    </h4>
                    <div className="mt-3 p-3 bg-white dark:bg-slate-750 rounded-xl border border-emerald-300 dark:border-emerald-800 text-xs text-emerald-800 dark:text-emerald-300 font-semibold">
                      ✅ <strong>Correct Answer: Chlorine (Cl)</strong>
                      <p className="mt-1 text-slate-600 dark:text-slate-300 font-normal">
                        Solution: Chlorine has a higher negative electron gain enthalpy than Fluorine due to smaller electron-electron repulsion in the larger 3p orbital of Chlorine.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 px-6 bg-slate-50 dark:bg-slate-800/80 border-t border-slate-200 dark:border-slate-800 flex justify-end">
                <button
                  onClick={() => setActivePyq(null)}
                  className="px-5 py-2 rounded-xl bg-emerald-600 text-white font-bold text-xs"
                >
                  Done
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

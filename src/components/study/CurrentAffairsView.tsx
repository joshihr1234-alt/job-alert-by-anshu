import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Newspaper, Calendar, ArrowRight, CheckCircle2, X } from 'lucide-react';
import { storageService } from '../../services/storageService';
import { CurrentAffairsItem } from '../../types';

export const CurrentAffairsView: React.FC = () => {
  const [activeStory, setActiveStory] = useState<CurrentAffairsItem | null>(null);

  const currentAffairs = storageService.getCurrentAffairs();

  return (
    <div className="p-4 space-y-5 max-w-7xl mx-auto pb-8">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          <Newspaper className="w-6 h-6 text-sky-500" />
          Daily Current Affairs & News Digest
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Curated national & international news updates essential for UPSC, SSC, and Banking exams
        </p>
      </div>

      {/* List */}
      <div className="space-y-4">
        {currentAffairs.length === 0 ? (
          <div className="py-12 text-center text-slate-400 bg-white dark:bg-slate-800/60 rounded-3xl border border-dashed border-slate-300 dark:border-slate-700">
            <Newspaper className="w-12 h-12 mx-auto mb-2 text-slate-300 dark:text-slate-600" />
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">No current affairs or news updates published yet.</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Admin can publish new articles from the Admin Portal.
            </p>
          </div>
        ) : (
          currentAffairs.map((item) => (
          <motion.div
            key={item.id}
            whileHover={{ y: -2 }}
            onClick={() => setActiveStory(item)}
            className="bg-white dark:bg-slate-800 p-5 rounded-3xl border border-slate-200 dark:border-slate-700/80 shadow-md hover:shadow-xl transition-all cursor-pointer flex flex-col md:flex-row items-start justify-between gap-4"
          >
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2.5 py-0.5 rounded-full bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300 text-[10px] font-extrabold uppercase tracking-wider">
                  {item.category}
                </span>
                <span className="text-[11px] text-slate-400 font-medium flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" /> {item.date}
                </span>
              </div>

              <h3 className="font-bold text-base text-slate-900 dark:text-white hover:text-sky-600 dark:hover:text-sky-400 transition-colors">
                {item.title}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">
                {item.snippet}
              </p>
            </div>

            <button className="px-4 py-2 rounded-xl bg-sky-50 dark:bg-sky-950/40 text-sky-600 dark:text-sky-300 font-bold text-xs flex items-center gap-1 shrink-0 hover:bg-sky-100 transition-colors">
              Read Full Story <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        ))
      )}
      </div>

      {/* Story Modal */}
      <AnimatePresence>
        {activeStory && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="w-full max-w-2xl bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col h-[80vh]"
            >
              <div className="p-4 px-6 bg-sky-600 text-white flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-white text-[10px] font-bold uppercase">
                  {activeStory.category} • {activeStory.date}
                </span>
                <button onClick={() => setActiveStory(null)} className="p-1 text-white/80 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 overflow-y-auto flex-1 space-y-4">
                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                  {activeStory.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {activeStory.fullStory}
                </p>

                <div className="p-4 rounded-2xl bg-sky-50 dark:bg-slate-800 border border-sky-200 dark:border-slate-700">
                  <h4 className="font-bold text-xs text-slate-900 dark:text-white mb-2">
                    📌 Key Exam Points to Remember:
                  </h4>
                  <ul className="space-y-1.5">
                    {activeStory.importantPoints.map((pt, idx) => (
                      <li key={idx} className="text-xs text-slate-700 dark:text-slate-300 flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-sky-500 shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="p-4 px-6 bg-slate-50 dark:bg-slate-800/80 border-t border-slate-200 dark:border-slate-800 flex justify-end">
                <button
                  onClick={() => setActiveStory(null)}
                  className="px-5 py-2 rounded-xl bg-sky-600 text-white font-bold text-xs"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

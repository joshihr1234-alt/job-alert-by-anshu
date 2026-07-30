import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileText, 
  Search, 
  Bookmark, 
  Download, 
  Share2, 
  Check, 
  Sparkles, 
  Clock, 
  Eye, 
  User, 
  X, 
  BookOpen,
  ArrowLeft
} from 'lucide-react';
import { storageService } from '../../services/storageService';
import { useAuth } from '../../context/AuthContext';
import { useOffline } from '../../context/OfflineContext';
import { NoteItem, SubjectCategory } from '../../types';

interface NotesViewProps {
  onOpenAiTutorWithTopic: (topic: string) => void;
  selectedNoteOverride?: NoteItem | null;
}

export const NotesView: React.FC<NotesViewProps> = ({ 
  onOpenAiTutorWithTopic,
  selectedNoteOverride 
}) => {
  const { user, toggleBookmark, toggleDownload, markLessonComplete } = useAuth();
  const { isOffline } = useOffline();

  const [selectedSubject, setSelectedSubject] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeNote, setActiveNote] = useState<NoteItem | null>(selectedNoteOverride || null);
  const [copied, setCopied] = useState(false);

  // Sync if override passes
  React.useEffect(() => {
    if (selectedNoteOverride) {
      setActiveNote(selectedNoteOverride);
    }
  }, [selectedNoteOverride]);

  const allNotes = storageService.getNotes().filter((n) => !n.isPdf);

  // Filter offline content if offline mode is active
  const displayedNotes = allNotes.filter((note) => {
    if (isOffline && !user?.downloadedIds.includes(note.id)) {
      return false;
    }
    const matchesSubject = selectedSubject === 'All' || note.subject === selectedSubject;
    const matchesSearch = 
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.topic.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSubject && matchesSearch;
  });

  const handleOpenNote = (note: NoteItem) => {
    storageService.incrementNoteView(note.id);
    markLessonComplete(note.id);
    setActiveNote(note);
  };

  const handleCopyLink = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const subjects = ['All', 'Physics', 'Chemistry', 'Mathematics', 'Computer Science', 'Reasoning', 'General Knowledge'];

  return (
    <div className="p-4 space-y-5 max-w-7xl mx-auto pb-8">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <FileText className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            Study Notes & Formulas
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Subject-wise topper notes, formula handbooks, and short tricks
          </p>
        </div>
      </div>

      {/* Filter Chips & Search Bar */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search topics, formulas, or author..."
            className="w-full pl-9 pr-4 py-2 text-xs rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
          />
        </div>

        {/* Subject Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {subjects.map((subj) => (
            <button
              key={subj}
              onClick={() => setSelectedSubject(subj)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                selectedSubject === subj
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-750'
              }`}
            >
              {subj}
            </button>
          ))}
        </div>
      </div>

      {/* Notes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {displayedNotes.length === 0 ? (
          <div className="col-span-full py-12 text-center text-slate-400 bg-white dark:bg-slate-800/60 rounded-3xl border border-dashed border-slate-300 dark:border-slate-700">
            <BookOpen className="w-12 h-12 mx-auto mb-2 text-slate-300" />
            <p className="text-sm font-semibold">No notes found for this subject or query.</p>
            {isOffline && (
              <p className="text-xs text-amber-500 mt-1">
                (Offline mode enabled: Download notes to read offline!)
              </p>
            )}
          </div>
        ) : (
          displayedNotes.map((note) => {
            const isBookmarked = user?.bookmarkedIds.includes(note.id);
            const isDownloaded = user?.downloadedIds.includes(note.id);

            return (
              <motion.div
                key={note.id}
                whileHover={{ y: -3 }}
                className="bg-white dark:bg-slate-800 p-5 rounded-3xl border border-slate-200 dark:border-slate-700/80 shadow-md hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-[10px] font-extrabold uppercase tracking-wider">
                      {note.subject}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleBookmark(note.id);
                        }}
                        className={`p-1.5 rounded-full transition-colors ${
                          isBookmarked
                            ? 'text-amber-500 bg-amber-50 dark:bg-amber-950/40'
                            : 'text-slate-400 hover:text-amber-500'
                        }`}
                        title="Bookmark Note"
                      >
                        <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleDownload(note.id);
                        }}
                        className={`p-1.5 rounded-full transition-colors ${
                          isDownloaded
                            ? 'text-emerald-500 bg-emerald-50 dark:bg-emerald-950/40'
                            : 'text-slate-400 hover:text-emerald-500'
                        }`}
                        title="Save Offline"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <h3 
                    onClick={() => handleOpenNote(note)}
                    className="font-bold text-base text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer transition-colors"
                  >
                    {note.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 line-clamp-3 leading-relaxed">
                    {note.summary}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-[11px] text-slate-400 font-medium">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> {note.readTimeMinutes}m
                    </span>
                    <span className="flex items-center gap-1">
                      <Eye className="w-3.5 h-3.5" /> {note.viewsCount}
                    </span>
                  </div>
                  <button
                    onClick={() => handleOpenNote(note)}
                    className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    Read Note →
                  </button>
                </div>
              </motion.div>
            );
          })
        )}
      </div>

      {/* Note Reader Modal */}
      <AnimatePresence>
        {activeNote && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="w-full max-w-3xl bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col h-[90vh]"
            >
              {/* Modal Top Bar */}
              <div className="p-4 px-6 bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <button
                  onClick={() => setActiveNote(null)}
                  className="flex items-center gap-1.5 text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-blue-600"
                >
                  <ArrowLeft className="w-4 h-4" /> Back to Notes
                </button>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onOpenAiTutorWithTopic(activeNote.title)}
                    className="flex items-center gap-1 px-3 py-1 rounded-full bg-amber-400 text-amber-950 font-bold text-xs shadow-sm hover:brightness-105"
                  >
                    <Sparkles className="w-3.5 h-3.5 fill-amber-950" /> Ask AI Tutor
                  </button>
                  <button
                    onClick={() => setActiveNote(null)}
                    className="p-1.5 rounded-full text-slate-400 hover:text-slate-600"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Note Full Content Reader */}
              <div className="p-6 overflow-y-auto flex-1 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-xs font-extrabold uppercase">
                    {activeNote.subject}
                  </span>
                  <span className="text-xs text-slate-400">
                    Topic: {activeNote.topic} • By {activeNote.author}
                  </span>
                </div>

                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                  {activeNote.title}
                </h1>

                <div className="p-4 rounded-2xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900 text-xs text-blue-900 dark:text-blue-200 font-medium leading-relaxed">
                  💡 <strong>Summary:</strong> {activeNote.summary}
                </div>

                {/* Markdown text representation */}
                <div className="prose dark:prose-invert max-w-none text-xs sm:text-sm leading-relaxed whitespace-pre-line font-sans border-t border-slate-100 dark:border-slate-800 pt-4">
                  {activeNote.content}
                </div>
              </div>

              {/* Reader Footer */}
              <div className="p-4 px-6 bg-slate-50 dark:bg-slate-800/80 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <div className="text-xs text-slate-400">
                  Read time: {activeNote.readTimeMinutes} mins
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCopyLink}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-200 dark:bg-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Share2 className="w-3.5 h-3.5" />}
                    {copied ? 'Copied Link' : 'Share'}
                  </button>
                  <button
                    onClick={() => toggleBookmark(activeNote.id)}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-blue-600 text-white text-xs font-bold shadow"
                  >
                    <Bookmark className="w-3.5 h-3.5 fill-current" /> Bookmark
                  </button>
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

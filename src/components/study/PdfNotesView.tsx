import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileCode, 
  Download, 
  Bookmark, 
  Search, 
  Eye, 
  FileText, 
  X, 
  ChevronLeft, 
  ChevronRight, 
  ZoomIn, 
  ZoomOut, 
  Check, 
  BookOpen 
} from 'lucide-react';
import { storageService } from '../../services/storageService';
import { useAuth } from '../../context/AuthContext';
import { useOffline } from '../../context/OfflineContext';
import { NoteItem } from '../../types';

export const PdfNotesView: React.FC = () => {
  const { user, toggleBookmark, toggleDownload } = useAuth();
  const { isOffline } = useOffline();

  const [searchQuery, setSearchQuery] = useState('');
  const [activePdf, setActivePdf] = useState<NoteItem | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [zoomLevel, setZoomLevel] = useState(100);

  const pdfNotes = storageService.getNotes().filter((n) => n.isPdf);

  const filteredPdfs = pdfNotes.filter((pdf) => {
    if (isOffline && !user?.downloadedIds.includes(pdf.id)) {
      return false;
    }
    return (
      pdf.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pdf.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pdf.summary.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  const handleOpenPdf = (pdf: NoteItem) => {
    storageService.incrementNoteView(pdf.id);
    setActivePdf(pdf);
    setCurrentPage(1);
    setZoomLevel(100);
  };

  return (
    <div className="p-4 space-y-5 max-w-7xl mx-auto pb-8">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          <FileCode className="w-6 h-6 text-red-500" />
          PDF Notes & Handwritten Books
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Download PDF notes for offline reading or preview them directly inside the app
        </p>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search PDF books, subjects, or toppers..."
          className="w-full pl-9 pr-4 py-2 text-xs rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-500 shadow-sm"
        />
      </div>

      {/* PDF List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredPdfs.length === 0 ? (
          <div className="col-span-full py-12 text-center text-slate-400 bg-white dark:bg-slate-800/60 rounded-3xl border border-dashed border-slate-300 dark:border-slate-700">
            <BookOpen className="w-12 h-12 mx-auto mb-2 text-slate-300" />
            <p className="text-sm font-semibold">No PDF notes match your search.</p>
          </div>
        ) : (
          filteredPdfs.map((pdf) => {
            const isBookmarked = user?.bookmarkedIds.includes(pdf.id);
            const isDownloaded = user?.downloadedIds.includes(pdf.id);

            return (
              <motion.div
                key={pdf.id}
                whileHover={{ y: -3 }}
                className="bg-white dark:bg-slate-800 p-5 rounded-3xl border border-slate-200 dark:border-slate-700/80 shadow-md hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-red-100 dark:bg-red-950 text-red-600 dark:text-red-300 text-[10px] font-extrabold uppercase tracking-wider">
                      {pdf.subject} • PDF
                    </span>
                    <span className="text-[10px] text-slate-400 font-semibold">
                      {pdf.pdfSize || '4.5 MB'}
                    </span>
                  </div>

                  <h3 
                    onClick={() => handleOpenPdf(pdf)}
                    className="font-bold text-base text-slate-900 dark:text-white hover:text-red-600 dark:hover:text-red-400 cursor-pointer transition-colors"
                  >
                    {pdf.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 line-clamp-2 leading-relaxed">
                    {pdf.summary}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => toggleDownload(pdf.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                        isDownloaded
                          ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                          : 'bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 hover:bg-red-100'
                      }`}
                    >
                      <Download className="w-3.5 h-3.5" />
                      {isDownloaded ? 'Saved Offline' : 'Download'}
                    </button>
                    <button
                      onClick={() => toggleBookmark(pdf.id)}
                      className={`p-1.5 rounded-xl transition-colors ${
                        isBookmarked ? 'text-amber-500 bg-amber-50 dark:bg-amber-950/40' : 'text-slate-400 hover:text-amber-500'
                      }`}
                    >
                      <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  <button
                    onClick={() => handleOpenPdf(pdf)}
                    className="text-xs font-bold text-slate-700 dark:text-slate-300 hover:text-red-600 flex items-center gap-1"
                  >
                    <Eye className="w-3.5 h-3.5" /> Open PDF
                  </button>
                </div>
              </motion.div>
            );
          })
        )}
      </div>

      {/* Embedded PDF Document Reader Modal */}
      <AnimatePresence>
        {activePdf && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="w-full max-w-4xl bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col h-[90vh]"
            >
              {/* PDF Header Controls */}
              <div className="p-4 px-6 bg-slate-800 text-white flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-sm line-clamp-1">{activePdf.title}</h3>
                  <span className="text-[10px] text-slate-300">
                    {activePdf.subject} • Page {currentPage} of {activePdf.pageCount || 34}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  {/* Zoom Controls */}
                  <div className="flex items-center gap-1 bg-slate-700/60 px-2 py-1 rounded-xl text-xs font-bold">
                    <button 
                      onClick={() => setZoomLevel(prev => Math.max(70, prev - 15))} 
                      className="p-1 hover:text-red-400"
                    >
                      <ZoomOut className="w-3.5 h-3.5" />
                    </button>
                    <span>{zoomLevel}%</span>
                    <button 
                      onClick={() => setZoomLevel(prev => Math.min(160, prev + 15))} 
                      className="p-1 hover:text-red-400"
                    >
                      <ZoomIn className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    onClick={() => toggleDownload(activePdf.id)}
                    className="px-3 py-1 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold flex items-center gap-1"
                  >
                    <Download className="w-3.5 h-3.5" /> Download PDF
                  </button>

                  <button
                    onClick={() => setActivePdf(null)}
                    className="p-1 rounded-full hover:bg-slate-700 text-slate-300"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* PDF Document Canvas View */}
              <div className="flex-1 bg-slate-950 p-6 overflow-auto flex items-center justify-center relative">
                <div 
                  className="bg-white text-slate-900 p-8 sm:p-12 rounded-xl shadow-2xl max-w-2xl w-full min-h-[500px] font-serif transition-transform duration-200"
                  style={{ transform: `scale(${zoomLevel / 100})` }}
                >
                  <div className="border-b-2 border-red-700 pb-4 mb-6 flex justify-between items-center">
                    <div>
                      <span className="text-xs text-red-700 font-bold uppercase tracking-wider">
                        Hardik Study Official PDF Archive
                      </span>
                      <h2 className="text-xl font-bold font-sans">{activePdf.title}</h2>
                    </div>
                    <span className="text-xs text-slate-400 font-sans">Page {currentPage}</span>
                  </div>

                  <div className="space-y-4 text-xs sm:text-sm leading-relaxed">
                    <p className="font-semibold text-red-950">
                      Chapter {currentPage}: Key Definitions & Formula Derivations
                    </p>
                    <p>
                      {activePdf.summary}
                    </p>
                    <div className="p-4 bg-slate-100 rounded-xl border-l-4 border-red-600 font-sans text-xs">
                      <strong>Topper Memory Trick:</strong> Remember to always check dimensional consistency before substituting numerical values into final formulas.
                    </div>
                    <p>
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                    </p>
                  </div>

                  <div className="mt-12 pt-4 border-t border-slate-200 text-[10px] text-slate-400 font-sans flex justify-between">
                    <span>Compiled by: {activePdf.author}</span>
                    <span>Hardik Study • Page {currentPage}</span>
                  </div>
                </div>
              </div>

              {/* PDF Footer Navigator */}
              <div className="p-3 px-6 bg-slate-800 text-white flex items-center justify-between border-t border-slate-700">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                  className="px-3 py-1.5 rounded-xl bg-slate-700 hover:bg-slate-600 disabled:opacity-40 text-xs font-bold flex items-center gap-1"
                >
                  <ChevronLeft className="w-4 h-4" /> Previous Page
                </button>

                <span className="text-xs font-semibold">
                  Page {currentPage} of {activePdf.pageCount || 34}
                </span>

                <button
                  onClick={() => setCurrentPage(prev => Math.min(activePdf.pageCount || 34, prev + 1))}
                  disabled={currentPage === (activePdf.pageCount || 34)}
                  className="px-3 py-1.5 rounded-xl bg-slate-700 hover:bg-slate-600 disabled:opacity-40 text-xs font-bold flex items-center gap-1"
                >
                  Next Page <ChevronRight className="w-4 h-4" />
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

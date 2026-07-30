import React from 'react';
import { Download, FileCode, FileText, Trash2, WifiOff, HardDrive, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useOffline } from '../../context/OfflineContext';
import { storageService } from '../../services/storageService';

interface DownloadsViewProps {
  onOpenContent: (type: 'note' | 'quiz' | 'video', item: any) => void;
}

export const DownloadsView: React.FC<DownloadsViewProps> = ({ onOpenContent }) => {
  const { user, toggleDownload } = useAuth();
  const { isOffline, toggleOfflineMode } = useOffline();

  const notes = storageService.getNotes();
  const downloadedNotes = notes.filter((n) => user?.downloadedIds.includes(n.id));

  return (
    <div className="p-4 space-y-5 max-w-7xl mx-auto pb-8">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          <Download className="w-6 h-6 text-emerald-500" />
          Offline Downloads Vault
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Access your saved PDF books, offline formula notes, and cached lectures anytime without internet
        </p>
      </div>

      {/* Offline Status Card */}
      <div className="p-5 rounded-3xl bg-gradient-to-r from-emerald-600 to-teal-700 text-white shadow-lg flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2 py-0.5 rounded-full bg-white/20 text-white text-[10px] font-bold uppercase">
              Storage Engine
            </span>
            <span className="text-xs text-emerald-100 font-semibold flex items-center gap-1">
              <HardDrive className="w-3.5 h-3.5" /> 16.2 MB Used
            </span>
          </div>
          <h2 className="text-lg font-bold">
            {downloadedNotes.length} Saved Offline Items
          </h2>
          <p className="text-xs text-emerald-100 mt-0.5">
            {isOffline 
              ? 'Offline mode is active. You are viewing cached offline materials only.' 
              : 'Toggle offline mode to simulate studying without cellular or Wi-Fi data.'}
          </p>
        </div>

        <button
          onClick={toggleOfflineMode}
          className={`px-4 py-2 rounded-2xl font-extrabold text-xs shadow-md transition-all ${
            isOffline
              ? 'bg-amber-400 text-amber-950 hover:bg-amber-300'
              : 'bg-white text-emerald-700 hover:bg-emerald-50'
          }`}
        >
          {isOffline ? 'Switch to Online' : 'Enable Offline Mode'}
        </button>
      </div>

      {/* Downloaded Items List */}
      <div className="space-y-3">
        {downloadedNotes.length === 0 ? (
          <div className="p-8 text-center bg-white dark:bg-slate-800 rounded-3xl border border-dashed border-slate-300 dark:border-slate-700 text-slate-400 text-sm">
            <Download className="w-10 h-10 mx-auto mb-2 text-slate-300" />
            <p className="font-semibold">No offline downloads saved yet.</p>
            <p className="text-xs mt-1">Tap the download icon on any note or PDF to store it for offline access!</p>
          </div>
        ) : (
          downloadedNotes.map((note) => (
            <div
              key={note.id}
              className="p-4 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 shadow-md flex items-center justify-between gap-4"
            >
              <div 
                onClick={() => onOpenContent('note', note)}
                className="flex items-center gap-3 cursor-pointer flex-1"
              >
                <div className="p-3 rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-300 font-bold">
                  {note.isPdf ? <FileCode className="w-5 h-5" /> : <FileText className="w-5 h-5" />}
                </div>
                <div>
                  <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase">
                    {note.subject} • {note.isPdf ? 'PDF Book' : 'Study Note'}
                  </span>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white line-clamp-1">
                    {note.title}
                  </h4>
                  <span className="text-[11px] text-slate-400">
                    {note.pdfSize || `${note.readTimeMinutes} min read`} • Ready for Offline
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => onOpenContent('note', note)}
                  className="px-3.5 py-1.5 rounded-xl bg-emerald-600 text-white font-bold text-xs shadow hover:bg-emerald-700 transition-colors"
                >
                  Read
                </button>
                <button
                  onClick={() => toggleDownload(note.id)}
                  className="p-2 rounded-xl text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
                  title="Remove from Offline Downloads"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

    </div>
  );
};

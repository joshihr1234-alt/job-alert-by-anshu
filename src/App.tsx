import React, { useState } from 'react';
import { AuthProvider } from './context/AuthContext';
import { OfflineProvider } from './context/OfflineContext';
import { SplashScreen } from './components/common/SplashScreen';
import { AndroidFrame } from './components/common/AndroidFrame';
import { Header } from './components/common/Header';
import { BottomNav, TabType } from './components/common/BottomNav';
import { HomeDashboard } from './components/dashboard/HomeDashboard';
import { NotesView } from './components/study/NotesView';
import { PdfNotesView } from './components/study/PdfNotesView';
import { VideosView } from './components/study/VideosView';
import { PyqView } from './components/study/PyqView';
import { CurrentAffairsView } from './components/study/CurrentAffairsView';
import { MockTestHub } from './components/quiz/MockTestHub';
import { QuizRunner } from './components/quiz/QuizRunner';
import { DownloadsView } from './components/downloads/DownloadsView';
import { ProfileView } from './components/profile/ProfileView';
import { AdminPortal } from './components/admin/AdminPortal';
import { AuthModal } from './components/auth/AuthModal';
import { NotificationsModal } from './components/notifications/NotificationsModal';
import { AiExplainModal } from './components/common/AiExplainModal';
import { QuizItem, NoteItem } from './types';
import { storageService } from './services/storageService';

function MainApp() {
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [studySubTab, setStudySubTab] = useState<'notes' | 'pdf-notes' | 'videos' | 'pyq' | 'current-affairs'>('notes');
  const [activeQuizRunner, setActiveQuizRunner] = useState<QuizItem | null>(null);
  const [selectedNoteOverride, setSelectedNoteOverride] = useState<NoteItem | null>(null);

  // Modals state
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isAiTutorOpen, setIsAiTutorOpen] = useState(false);
  const [aiTopic, setAiTopic] = useState<string | undefined>(undefined);
  const [isAdminPortalOpen, setIsAdminPortalOpen] = useState(false);

  const downloadedCount = storageService.getUserProfile().downloadedIds.length;

  const handleNavigateTab = (tab: TabType, subCategory?: string) => {
    setActiveTab(tab);
    setIsAdminPortalOpen(false);
    if (tab === 'study' && subCategory) {
      setStudySubTab(subCategory as any);
    }
  };

  const handleOpenContent = (type: 'note' | 'quiz' | 'video', item: any) => {
    if (type === 'quiz') {
      setActiveQuizRunner(item);
      setActiveTab('quiz');
    } else if (type === 'note') {
      setSelectedNoteOverride(item);
      setActiveTab('study');
      setStudySubTab(item.isPdf ? 'pdf-notes' : 'notes');
    } else if (type === 'video') {
      setActiveTab('study');
      setStudySubTab('videos');
    }
  };

  const handleOpenAiTutorWithTopic = (topic: string) => {
    setAiTopic(topic);
    setIsAiTutorOpen(true);
  };

  return (
    <div className="flex-1 flex flex-col min-h-screen bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-200">
      
      {/* Top Application Header */}
      <Header
        onOpenNotifications={() => setIsNotificationsOpen(true)}
        onOpenAuth={() => setIsAuthOpen(true)}
        onOpenAiTutor={() => {
          setAiTopic(undefined);
          setIsAiTutorOpen(true);
        }}
        onSelectContent={handleOpenContent}
      />

      {/* Main Body View Switching */}
      <main className="flex-1 overflow-y-auto">
        {isAdminPortalOpen ? (
          <AdminPortal onBack={() => setIsAdminPortalOpen(false)} />
        ) : activeQuizRunner ? (
          <QuizRunner
            quiz={activeQuizRunner}
            onExit={() => setActiveQuizRunner(null)}
          />
        ) : (
          <>
            {/* Tab 1: Home */}
            {activeTab === 'home' && (
              <HomeDashboard
                onNavigateTab={handleNavigateTab}
                onOpenContent={handleOpenContent}
                onOpenAiTutor={() => {
                  setAiTopic(undefined);
                  setIsAiTutorOpen(true);
                }}
              />
            )}

            {/* Tab 2: Study (Notes, PDFs, Videos, PYQs, Current Affairs) */}
            {activeTab === 'study' && (
              <div className="space-y-4">
                {/* Sub-navigation bar inside Study tab */}
                <div className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 px-4 py-2 sticky top-0 z-20">
                  <div className="flex items-center gap-2 overflow-x-auto max-w-7xl mx-auto no-scrollbar">
                    {[
                      { id: 'notes', label: 'Notes & Formulas' },
                      { id: 'pdf-notes', label: 'PDF Books' },
                      { id: 'videos', label: 'Video Lectures' },
                      { id: 'pyq', label: 'PYQ Papers' },
                      { id: 'current-affairs', label: 'Current Affairs' },
                    ].map((st) => (
                      <button
                        key={st.id}
                        onClick={() => setStudySubTab(st.id as any)}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                          studySubTab === st.id
                            ? 'bg-blue-600 text-white shadow-sm'
                            : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                        }`}
                      >
                        {st.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Sub-view rendering */}
                {studySubTab === 'notes' && (
                  <NotesView
                    onOpenAiTutorWithTopic={handleOpenAiTutorWithTopic}
                    selectedNoteOverride={selectedNoteOverride}
                  />
                )}
                {studySubTab === 'pdf-notes' && <PdfNotesView />}
                {studySubTab === 'videos' && <VideosView />}
                {studySubTab === 'pyq' && <PyqView />}
                {studySubTab === 'current-affairs' && <CurrentAffairsView />}
              </div>
            )}

            {/* Tab 3: Quiz */}
            {activeTab === 'quiz' && (
              <MockTestHub
                onStartQuiz={(q) => setActiveQuizRunner(q)}
              />
            )}

            {/* Tab 4: Downloads */}
            {activeTab === 'downloads' && (
              <DownloadsView onOpenContent={handleOpenContent} />
            )}

            {/* Tab 5: Profile */}
            {activeTab === 'profile' && (
              <ProfileView
                onOpenAdminPortal={() => setIsAdminPortalOpen(true)}
                onOpenAuth={() => setIsAuthOpen(true)}
              />
            )}
          </>
        )}
      </main>

      {/* Bottom Android M3 Navigation */}
      {!activeQuizRunner && !isAdminPortalOpen && (
        <BottomNav
          activeTab={activeTab}
          onTabChange={setActiveTab}
          downloadCount={downloadedCount}
        />
      )}

      {/* Global Modals */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
      />

      <NotificationsModal
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
        onSelectNotification={(targetId) => {
          if (targetId) {
            const note = storageService.getNotes().find(n => n.id === targetId);
            if (note) handleOpenContent('note', note);
            const quiz = storageService.getQuizzes().find(q => q.id === targetId);
            if (quiz) handleOpenContent('quiz', quiz);
          }
        }}
      />

      <AiExplainModal
        isOpen={isAiTutorOpen}
        onClose={() => setIsAiTutorOpen(false)}
        initialTopic={aiTopic}
      />

    </div>
  );
}

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <AuthProvider>
      <OfflineProvider>
        {showSplash ? (
          <SplashScreen onComplete={() => setShowSplash(false)} />
        ) : (
          <AndroidFrame>
            <MainApp />
          </AndroidFrame>
        )}
      </OfflineProvider>
    </AuthProvider>
  );
}

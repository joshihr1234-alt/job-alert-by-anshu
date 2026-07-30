import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ShieldCheck, 
  Plus, 
  Trash2, 
  FileText, 
  FileCode, 
  Video, 
  HelpCircle, 
  BookOpen, 
  Newspaper, 
  CheckCircle2, 
  ArrowLeft 
} from 'lucide-react';
import { storageService } from '../../services/storageService';
import { SubjectCategory, ExamCategory } from '../../types';

interface AdminPortalProps {
  onBack: () => void;
}

export const AdminPortal: React.FC<AdminPortalProps> = ({ onBack }) => {
  const [activeAdminTab, setActiveAdminTab] = useState<'notes' | 'quizzes' | 'videos' | 'pyqs'>('notes');
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Form States for Note/PDF
  const [noteTitle, setNoteTitle] = useState('');
  const [noteSubject, setNoteSubject] = useState<SubjectCategory>('Physics');
  const [noteTopic, setNoteTopic] = useState('');
  const [noteSummary, setNoteSummary] = useState('');
  const [noteContent, setNoteContent] = useState('');
  const [isPdf, setIsPdf] = useState(false);
  const [pdfUrl, setPdfUrl] = useState('');

  // Form States for Quiz
  const [quizTitle, setQuizTitle] = useState('');
  const [quizSubject, setQuizSubject] = useState<SubjectCategory>('Physics');
  const [quizDuration, setQuizDuration] = useState(15);
  const [qQuestion, setQQuestion] = useState('');
  const [qOptA, setQOptA] = useState('');
  const [qOptB, setQOptB] = useState('');
  const [qOptC, setQOptC] = useState('');
  const [qOptD, setQOptD] = useState('');
  const [qCorrect, setQCorrect] = useState(0);
  const [qExplanation, setQExplanation] = useState('');

  // Form States for Video
  const [videoTitle, setVideoTitle] = useState('');
  const [videoSubject, setVideoSubject] = useState<SubjectCategory>('Physics');
  const [videoInstructor, setVideoInstructor] = useState('Anshu (Defense Expert)');
  const [videoDuration, setVideoDuration] = useState('40:00');
  const [videoUrl, setVideoUrl] = useState('');
  const [videoDesc, setVideoDesc] = useState('');

  const triggerSuccess = (msg: string) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(null), 3000);
  };

  const handleCreateNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteTitle.trim()) return;

    storageService.addNote({
      title: noteTitle,
      subject: noteSubject,
      topic: noteTopic || 'General Concept',
      summary: noteSummary || 'Uploaded by Admin',
      content: noteContent || 'Markdown note content added.',
      author: 'Anshu (Admin)',
      readTimeMinutes: 10,
      isPdf,
      pdfUrl: isPdf ? pdfUrl || 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' : undefined,
      pdfSize: isPdf ? '3.8 MB' : undefined,
      pageCount: isPdf ? 24 : undefined,
    });

    setNoteTitle('');
    setNoteTopic('');
    setNoteSummary('');
    setNoteContent('');
    triggerSuccess(isPdf ? 'PDF Note uploaded successfully!' : 'Study Note uploaded successfully!');
  };

  const handleCreateQuiz = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quizTitle.trim() || !qQuestion.trim()) return;

    storageService.addQuiz({
      title: quizTitle,
      subject: quizSubject,
      exam: 'Agniveer Indian Army (GD/Tech/Tradesman)',
      category: 'MCQ Quiz',
      durationMinutes: quizDuration,
      totalMarks: 20,
      questions: [
        {
          id: `q-${Date.now()}`,
          question: qQuestion,
          options: [qOptA || 'Option A', qOptB || 'Option B', qOptC || 'Option C', qOptD || 'Option D'],
          correctIndex: qCorrect,
          explanation: qExplanation || 'Verified step-by-step solution.',
          subject: quizSubject
        }
      ]
    });

    setQuizTitle('');
    setQQuestion('');
    setQOptA('');
    setQOptB('');
    setQOptC('');
    setQOptD('');
    setQExplanation('');
    triggerSuccess('Quiz uploaded and pushed to student apps live!');
  };

  const handleCreateVideo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!videoTitle.trim()) return;

    storageService.addVideo({
      title: videoTitle,
      subject: videoSubject,
      instructor: videoInstructor,
      duration: videoDuration,
      thumbnail: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=600&auto=format&fit=crop&q=80',
      videoUrl: videoUrl || 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      description: videoDesc || 'New defense exam video lecture uploaded by Job Alert Anshu faculty.',
      chapters: [{ title: 'Overview & Derivatives', timestamp: '00:00' }]
    });

    setVideoTitle('');
    setVideoDesc('');
    triggerSuccess('Video Lecture published live!');
  };

  return (
    <div className="p-4 space-y-6 max-w-7xl mx-auto pb-8">
      
      {/* Admin Header */}
      <div className="bg-amber-500 text-amber-950 p-6 rounded-3xl shadow-lg flex items-center justify-between">
        <div>
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 text-xs font-bold text-amber-950/80 hover:text-amber-950 mb-2"
          >
            <ArrowLeft className="w-4 h-4" /> Back to App
          </button>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-6 h-6" />
            <h1 className="text-2xl font-extrabold tracking-tight">Admin Portal</h1>
          </div>
          <p className="text-xs font-medium text-amber-900 mt-0.5">
            Upload new Notes, PDFs, Quizzes, and Videos without releasing app updates!
          </p>
        </div>
      </div>

      {successMsg && (
        <div className="p-4 rounded-2xl bg-emerald-100 border border-emerald-300 text-emerald-900 font-bold text-xs flex items-center gap-2 animate-bounce">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          {successMsg}
        </div>
      )}

      {/* Admin Subtabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        {[
          { id: 'notes', label: 'Upload Notes & PDFs', icon: FileText },
          { id: 'quizzes', label: 'Create MCQ Quiz', icon: HelpCircle },
          { id: 'videos', label: 'Upload Video Lecture', icon: Video },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeAdminTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveAdminTab(tab.id as any)}
              className={`px-4 py-2 rounded-2xl text-xs font-bold flex items-center gap-2 transition-all ${
                isActive
                  ? 'bg-amber-500 text-amber-950 shadow-md'
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Form 1: Notes & PDFs */}
      {activeAdminTab === 'notes' && (
        <form onSubmit={handleCreateNote} className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-md space-y-4">
          <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
            <Plus className="w-5 h-5 text-amber-500" /> Add New Note or PDF Book
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                Note Title
              </label>
              <input
                type="text"
                required
                value={noteTitle}
                onChange={(e) => setNoteTitle(e.target.value)}
                placeholder="e.g. Electromagnetic Waves Short Notes"
                className="w-full p-2.5 text-xs rounded-xl bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                Subject Category
              </label>
              <select
                value={noteSubject}
                onChange={(e) => setNoteSubject(e.target.value as SubjectCategory)}
                className="w-full p-2.5 text-xs rounded-xl bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white"
              >
                <option value="Physics">Physics</option>
                <option value="Chemistry">Chemistry</option>
                <option value="Mathematics">Mathematics</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Reasoning">Reasoning</option>
                <option value="General Knowledge">General Knowledge</option>
              </select>
            </div>
          </div>

          <div className="flex items-center gap-4 py-1">
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">Content Type:</label>
            <div className="flex items-center gap-3">
              <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-300">
                <input
                  type="radio"
                  checked={!isPdf}
                  onChange={() => setIsPdf(false)}
                /> Text / Markdown Note
              </label>
              <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-300">
                <input
                  type="radio"
                  checked={isPdf}
                  onChange={() => setIsPdf(true)}
                /> Scanned PDF Document
              </label>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
              Short Summary / Abstract
            </label>
            <input
              type="text"
              value={noteSummary}
              onChange={(e) => setNoteSummary(e.target.value)}
              placeholder="Key formulas, shortcuts, and exam tips..."
              className="w-full p-2.5 text-xs rounded-xl bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white"
            />
          </div>

          {!isPdf ? (
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                Full Markdown Content
              </label>
              <textarea
                rows={5}
                value={noteContent}
                onChange={(e) => setNoteContent(e.target.value)}
                placeholder="# Newton's Third Law..."
                className="w-full p-3 text-xs rounded-xl bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white font-mono"
              />
            </div>
          ) : (
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                PDF File URL
              </label>
              <input
                type="text"
                value={pdfUrl}
                onChange={(e) => setPdfUrl(e.target.value)}
                placeholder="https://example.com/notes.pdf"
                className="w-full p-2.5 text-xs rounded-xl bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white"
              />
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-amber-950 font-bold text-xs shadow-md"
          >
            Publish Note / PDF to Students
          </button>
        </form>
      )}

      {/* Form 2: Quizzes */}
      {activeAdminTab === 'quizzes' && (
        <form onSubmit={handleCreateQuiz} className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-md space-y-4">
          <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
            <Plus className="w-5 h-5 text-amber-500" /> Create Live Quiz Question
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                Quiz Title
              </label>
              <input
                type="text"
                required
                value={quizTitle}
                onChange={(e) => setQuizTitle(e.target.value)}
                placeholder="e.g. Modern Physics MCQ Challenge #1"
                className="w-full p-2.5 text-xs rounded-xl bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                Subject
              </label>
              <select
                value={quizSubject}
                onChange={(e) => setQuizSubject(e.target.value as SubjectCategory)}
                className="w-full p-2.5 text-xs rounded-xl bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white"
              >
                <option value="Physics">Physics</option>
                <option value="Chemistry">Chemistry</option>
                <option value="Mathematics">Mathematics</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Reasoning">Reasoning</option>
                <option value="General Knowledge">General Knowledge</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
              Question Statement
            </label>
            <input
              type="text"
              required
              value={qQuestion}
              onChange={(e) => setQQuestion(e.target.value)}
              placeholder="What is the unit of magnetic flux density?"
              className="w-full p-2.5 text-xs rounded-xl bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <input
              type="text"
              placeholder="Option A"
              value={qOptA}
              onChange={(e) => setQOptA(e.target.value)}
              className="p-2.5 text-xs rounded-xl bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white"
            />
            <input
              type="text"
              placeholder="Option B"
              value={qOptB}
              onChange={(e) => setQOptB(e.target.value)}
              className="p-2.5 text-xs rounded-xl bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white"
            />
            <input
              type="text"
              placeholder="Option C"
              value={qOptC}
              onChange={(e) => setQOptC(e.target.value)}
              className="p-2.5 text-xs rounded-xl bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white"
            />
            <input
              type="text"
              placeholder="Option D"
              value={qOptD}
              onChange={(e) => setQOptD(e.target.value)}
              className="p-2.5 text-xs rounded-xl bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white"
            />
          </div>

          <div className="flex items-center gap-4">
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">Correct Option Index:</label>
            <select
              value={qCorrect}
              onChange={(e) => setQCorrect(Number(e.target.value))}
              className="p-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 font-bold"
            >
              <option value={0}>A</option>
              <option value={1}>B</option>
              <option value={2}>C</option>
              <option value={3}>D</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
              Step-by-step Solution / Explanation
            </label>
            <textarea
              rows={2}
              value={qExplanation}
              onChange={(e) => setQExplanation(e.target.value)}
              placeholder="Magnetic flux density is measured in Tesla (T) or Weber per square meter."
              className="w-full p-2.5 text-xs rounded-xl bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-amber-950 font-bold text-xs shadow-md"
          >
            Publish Quiz Question
          </button>
        </form>
      )}

      {/* Form 3: Videos */}
      {activeAdminTab === 'videos' && (
        <form onSubmit={handleCreateVideo} className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-md space-y-4">
          <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
            <Plus className="w-5 h-5 text-amber-500" /> Publish Video Lecture
          </h3>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
              Lecture Title
            </label>
            <input
              type="text"
              required
              value={videoTitle}
              onChange={(e) => setVideoTitle(e.target.value)}
              placeholder="e.g. Rotational Mechanics One-Shot"
              className="w-full p-2.5 text-xs rounded-xl bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
              YouTube Embed / Video URL
            </label>
            <input
              type="text"
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
              placeholder="https://www.youtube.com/embed/..."
              className="w-full p-2.5 text-xs rounded-xl bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-amber-950 font-bold text-xs shadow-md"
          >
            Publish Video Lecture
          </button>
        </form>
      )}

    </div>
  );
};

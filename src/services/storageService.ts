import { 
  NoteItem, 
  QuizItem, 
  VideoLecture, 
  PYQItem, 
  CurrentAffairsItem, 
  NotificationItem, 
  Achievement,
  UserProfile
} from '../types';
import { 
  INITIAL_NOTES, 
  INITIAL_PDF_NOTES, 
  INITIAL_QUIZZES, 
  INITIAL_VIDEOS, 
  INITIAL_PYQS, 
  INITIAL_CURRENT_AFFAIRS, 
  INITIAL_NOTIFICATIONS, 
  INITIAL_ACHIEVEMENTS 
} from '../data/initialData';

const STORAGE_KEYS = {
  NOTES: 'jobalert_notes_v1',
  QUIZZES: 'jobalert_quizzes_v1',
  VIDEOS: 'jobalert_videos_v7',
  PYQS: 'jobalert_pyqs_v3',
  CURRENT_AFFAIRS: 'jobalert_current_affairs_v1',
  NOTIFICATIONS: 'jobalert_notifications_v1',
  ACHIEVEMENTS: 'jobalert_achievements_v1',
  USER_PROFILE: 'jobalert_user_profile_v1',
};

type EventListener = () => void;
const listeners: Set<EventListener> = new Set();

export const subscribeToStorageChanges = (listener: EventListener) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

const notifyListeners = () => {
  listeners.forEach((listener) => listener());
};

// Helper for getItem with fallback
function getStoredItem<T>(key: string, defaultValue: T): T {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (err) {
    console.warn(`Error reading localStorage key "${key}":`, err);
    return defaultValue;
  }
}

function setStoredItem<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    notifyListeners();
  } catch (err) {
    console.error(`Error writing localStorage key "${key}":`, err);
  }
}

// Data APIs
export const storageService = {
  // Notes
  getNotes: (): NoteItem[] => {
    return getStoredItem<NoteItem[]>(STORAGE_KEYS.NOTES, [...INITIAL_NOTES, ...INITIAL_PDF_NOTES]);
  },

  addNote: (note: Omit<NoteItem, 'id' | 'viewsCount' | 'dateAdded'>): NoteItem => {
    const existing = storageService.getNotes();
    const newNote: NoteItem = {
      ...note,
      id: `note-${Date.now()}`,
      viewsCount: 1,
      dateAdded: new Date().toISOString().split('T')[0],
    };
    setStoredItem(STORAGE_KEYS.NOTES, [newNote, ...existing]);

    // Push notification for students
    storageService.addNotification({
      title: note.isPdf ? `📄 New PDF Added: ${note.title}` : `📝 New Note Added: ${note.title}`,
      message: `New study material available in ${note.subject}. Tap to start studying!`,
      type: 'note',
      targetId: newNote.id,
    });

    return newNote;
  },

  deleteNote: (id: string): void => {
    const existing = storageService.getNotes();
    setStoredItem(STORAGE_KEYS.NOTES, existing.filter((n) => n.id !== id));
  },

  incrementNoteView: (id: string): void => {
    const existing = storageService.getNotes();
    const updated = existing.map((n) => (n.id === id ? { ...n, viewsCount: n.viewsCount + 1 } : n));
    setStoredItem(STORAGE_KEYS.NOTES, updated);
  },

  // Quizzes
  getQuizzes: (): QuizItem[] => {
    return getStoredItem<QuizItem[]>(STORAGE_KEYS.QUIZZES, INITIAL_QUIZZES);
  },

  addQuiz: (quiz: Omit<QuizItem, 'id' | 'attemptsCount' | 'dateAdded'>): QuizItem => {
    const existing = storageService.getQuizzes();
    const newQuiz: QuizItem = {
      ...quiz,
      id: `quiz-${Date.now()}`,
      attemptsCount: 0,
      dateAdded: new Date().toISOString().split('T')[0],
    };
    setStoredItem(STORAGE_KEYS.QUIZZES, [newQuiz, ...existing]);

    storageService.addNotification({
      title: `⚡ New Quiz Available: ${quiz.title}`,
      message: `Challenge yourself with ${quiz.questions.length} questions in ${quiz.subject}.`,
      type: 'quiz',
      targetId: newQuiz.id,
    });

    return newQuiz;
  },

  deleteQuiz: (id: string): void => {
    const existing = storageService.getQuizzes();
    setStoredItem(STORAGE_KEYS.QUIZZES, existing.filter((q) => q.id !== id));
  },

  incrementQuizAttempts: (id: string): void => {
    const existing = storageService.getQuizzes();
    const updated = existing.map((q) => (q.id === id ? { ...q, attemptsCount: q.attemptsCount + 1 } : q));
    setStoredItem(STORAGE_KEYS.QUIZZES, updated);
  },

  // Videos
  getVideos: (): VideoLecture[] => {
    const list = getStoredItem<VideoLecture[]>(STORAGE_KEYS.VIDEOS, INITIAL_VIDEOS);
    if ((!list || list.length === 0) && INITIAL_VIDEOS.length > 0) {
      return INITIAL_VIDEOS;
    }
    return list;
  },

  addVideo: (video: Omit<VideoLecture, 'id' | 'viewsCount' | 'dateAdded'>): VideoLecture => {
    const existing = storageService.getVideos();
    const newVid: VideoLecture = {
      ...video,
      id: `vid-${Date.now()}`,
      viewsCount: 1,
      dateAdded: new Date().toISOString().split('T')[0],
    };
    setStoredItem(STORAGE_KEYS.VIDEOS, [newVid, ...existing]);
    return newVid;
  },

  deleteVideo: (id: string): void => {
    const existing = storageService.getVideos();
    setStoredItem(STORAGE_KEYS.VIDEOS, existing.filter((v) => v.id !== id));
  },

  // PYQs
  getPyqs: (): PYQItem[] => {
    const list = getStoredItem<PYQItem[]>(STORAGE_KEYS.PYQS, INITIAL_PYQS);
    if ((!list || list.length === 0) && INITIAL_PYQS.length > 0) {
      return INITIAL_PYQS;
    }
    return list;
  },

  addPyq: (pyq: Omit<PYQItem, 'id'>): PYQItem => {
    const existing = storageService.getPyqs();
    const newPyq: PYQItem = {
      ...pyq,
      id: `pyq-${Date.now()}`,
    };
    setStoredItem(STORAGE_KEYS.PYQS, [newPyq, ...existing]);
    return newPyq;
  },

  deletePyq: (id: string): void => {
    const existing = storageService.getPyqs();
    setStoredItem(STORAGE_KEYS.PYQS, existing.filter((p) => p.id !== id));
  },

  // Current Affairs
  getCurrentAffairs: (): CurrentAffairsItem[] => {
    return getStoredItem<CurrentAffairsItem[]>(STORAGE_KEYS.CURRENT_AFFAIRS, INITIAL_CURRENT_AFFAIRS);
  },

  addCurrentAffair: (item: Omit<CurrentAffairsItem, 'id'>): CurrentAffairsItem => {
    const existing = storageService.getCurrentAffairs();
    const newItem: CurrentAffairsItem = {
      ...item,
      id: `ca-${Date.now()}`,
    };
    setStoredItem(STORAGE_KEYS.CURRENT_AFFAIRS, [newItem, ...existing]);
    return newItem;
  },

  // Notifications
  getNotifications: (): NotificationItem[] => {
    return getStoredItem<NotificationItem[]>(STORAGE_KEYS.NOTIFICATIONS, INITIAL_NOTIFICATIONS);
  },

  addNotification: (item: Omit<NotificationItem, 'id' | 'timestamp' | 'isRead'>): void => {
    const existing = storageService.getNotifications();
    const newNotif: NotificationItem = {
      ...item,
      id: `notif-${Date.now()}`,
      timestamp: 'Just now',
      isRead: false,
    };
    setStoredItem(STORAGE_KEYS.NOTIFICATIONS, [newNotif, ...existing]);
  },

  markNotificationRead: (id: string): void => {
    const existing = storageService.getNotifications();
    const updated = existing.map((n) => (n.id === id ? { ...n, isRead: true } : n));
    setStoredItem(STORAGE_KEYS.NOTIFICATIONS, updated);
  },

  markAllNotificationsRead: (): void => {
    const existing = storageService.getNotifications();
    const updated = existing.map((n) => ({ ...n, isRead: true }));
    setStoredItem(STORAGE_KEYS.NOTIFICATIONS, updated);
  },

  // Achievements
  getAchievements: (): Achievement[] => {
    return getStoredItem<Achievement[]>(STORAGE_KEYS.ACHIEVEMENTS, INITIAL_ACHIEVEMENTS);
  },

  // Default User Profile
  getUserProfile: (): UserProfile => {
    const defaultUser: UserProfile = {
      id: 'user-hardik-1',
      name: 'Hardik Sharma',
      email: 'hardik.student@gmail.com',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
      role: 'student',
      targetExam: 'JEE Main & Advanced 2026',
      joinDate: 'July 2026',
      streakDays: 5,
      totalPoints: 480,
      level: 3,
      completedLessons: ['note-1', 'vid-1'],
      quizScores: {
        'quiz-daily-1': { score: 16, total: 20, percentage: 80, date: '2026-07-28' },
      },
      downloadedIds: ['pdf-1', 'pdf-2', 'pdf-3'],
      bookmarkedIds: ['note-1', 'pdf-1', 'vid-1'],
    };
    return getStoredItem<UserProfile>(STORAGE_KEYS.USER_PROFILE, defaultUser);
  },

  saveUserProfile: (profile: UserProfile): void => {
    setStoredItem(STORAGE_KEYS.USER_PROFILE, profile);
  },
};

import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile, UserRole } from '../types';
import { storageService, subscribeToStorageChanges } from '../services/storageService';

interface AuthContextType {
  user: UserProfile | null;
  isAuthenticated: boolean;
  role: UserRole;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  login: (email: string, name?: string, role?: UserRole) => void;
  loginWithGoogle: () => void;
  logout: () => void;
  switchRole: (role: UserRole) => void;
  updateTargetExam: (exam: string) => void;
  toggleBookmark: (contentId: string) => void;
  toggleDownload: (contentId: string) => void;
  markLessonComplete: (lessonId: string) => void;
  recordQuizScore: (quizId: string, score: number, total: number) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile>(() => storageService.getUserProfile());
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('hardik_dark_mode') === 'true';
  });

  // Sync with storage updates
  useEffect(() => {
    const unsubscribe = subscribeToStorageChanges(() => {
      setUser(storageService.getUserProfile());
    });
    return unsubscribe;
  }, []);

  // Update HTML class for dark mode
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('hardik_dark_mode', 'true');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('hardik_dark_mode', 'false');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode((prev) => !prev);
  };

  const login = (email: string, name?: string, role: UserRole = 'student') => {
    const updatedUser: UserProfile = {
      ...user,
      email,
      name: name || email.split('@')[0],
      role,
    };
    storageService.saveUserProfile(updatedUser);
    setUser(updatedUser);
    setIsAuthenticated(true);
  };

  const loginWithGoogle = () => {
    login('hardik.google.student@gmail.com', 'Hardik Sharma (Google)', 'student');
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  const switchRole = (role: UserRole) => {
    const updated = { ...user, role };
    storageService.saveUserProfile(updated);
    setUser(updated);
  };

  const updateTargetExam = (exam: string) => {
    const updated = { ...user, targetExam: exam };
    storageService.saveUserProfile(updated);
    setUser(updated);
  };

  const toggleBookmark = (contentId: string) => {
    const bookmarked = user.bookmarkedIds.includes(contentId)
      ? user.bookmarkedIds.filter((id) => id !== contentId)
      : [...user.bookmarkedIds, contentId];
    const updated = { ...user, bookmarkedIds: bookmarked };
    storageService.saveUserProfile(updated);
    setUser(updated);
  };

  const toggleDownload = (contentId: string) => {
    const downloaded = user.downloadedIds.includes(contentId)
      ? user.downloadedIds.filter((id) => id !== contentId)
      : [...user.downloadedIds, contentId];
    const updated = { ...user, downloadedIds: downloaded };
    storageService.saveUserProfile(updated);
    setUser(updated);
  };

  const markLessonComplete = (lessonId: string) => {
    if (user.completedLessons.includes(lessonId)) return;
    const completed = [...user.completedLessons, lessonId];
    const newPoints = user.totalPoints + 50;
    const newLevel = Math.floor(newPoints / 200) + 1;

    const updated = {
      ...user,
      completedLessons: completed,
      totalPoints: newPoints,
      level: newLevel,
    };
    storageService.saveUserProfile(updated);
    setUser(updated);
  };

  const recordQuizScore = (quizId: string, score: number, total: number) => {
    const percentage = Math.round((score / total) * 100);
    const date = new Date().toISOString().split('T')[0];
    const earnedPoints = Math.round(score * 10);

    const updatedScores = {
      ...user.quizScores,
      [quizId]: { score, total, percentage, date },
    };

    const newPoints = user.totalPoints + earnedPoints;
    const newLevel = Math.floor(newPoints / 200) + 1;

    const updated = {
      ...user,
      quizScores: updatedScores,
      totalPoints: newPoints,
      level: newLevel,
    };
    storageService.saveUserProfile(updated);
    setUser(updated);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        role: user?.role || 'student',
        isDarkMode,
        toggleDarkMode,
        login,
        loginWithGoogle,
        logout,
        switchRole,
        updateTargetExam,
        toggleBookmark,
        toggleDownload,
        markLessonComplete,
        recordQuizScore,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

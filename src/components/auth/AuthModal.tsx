import React, { useState } from 'react';
import { motion } from 'motion/react';
import { X, Mail, Lock, User, ShieldCheck, CheckCircle2, Sparkles, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { UserRole } from '../../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const { user, isAuthenticated, login, loginWithGoogle, logout, switchRole } = useAuth();
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [selectedRole, setSelectedRole] = useState<UserRole>('student');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    login(email, isSignUp ? name : undefined, selectedRole);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="w-full max-w-md bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden"
      >
        {/* Header banner */}
        <div className="bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2 mb-2">
            <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-[11px] font-semibold tracking-wide uppercase">
              Job Alert Security
            </span>
            <span className="px-2 py-0.5 rounded-full bg-emerald-400 text-slate-950 text-[10px] font-bold">
              Firebase Auth Ready
            </span>
          </div>

          <h2 className="text-2xl font-bold tracking-tight">
            {isAuthenticated ? 'Account Profile & Auth' : isSignUp ? 'Create Job Alert Account' : 'Welcome Back Learner'}
          </h2>
          <p className="text-blue-100 text-xs mt-1">
            {isAuthenticated 
              ? 'Manage your student profile, login credentials, and admin permissions.' 
              : 'Sign in to sync your quiz scores, notes, and progress across devices.'}
          </p>
        </div>

        {/* Content Body */}
        <div className="p-6">
          {isAuthenticated ? (
            <div className="space-y-6">
              {/* User details card */}
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                <img
                  src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80'}
                  alt={user?.name}
                  className="w-14 h-14 rounded-full object-cover ring-2 ring-blue-500 shadow"
                />
                <div>
                  <div className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                    {user?.name}
                    {user?.role === 'admin' ? (
                      <span className="px-2 py-0.5 text-[10px] bg-amber-400 text-amber-950 font-bold rounded-md uppercase">
                        Admin
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 text-[10px] bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 font-bold rounded-md">
                        Student
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">{user?.email}</div>
                  <div className="text-xs text-blue-600 dark:text-blue-400 font-medium mt-1">
                    Target: {user?.targetExam}
                  </div>
                </div>
              </div>

              {/* Role Switcher */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Switch User Role
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => switchRole('student')}
                    className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                      user?.role === 'student'
                        ? 'bg-blue-600 text-white border-blue-600 shadow'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    <User className="w-4 h-4" /> Student Portal
                  </button>
                  <button
                    onClick={() => switchRole('admin')}
                    className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                      user?.role === 'admin'
                        ? 'bg-amber-500 text-amber-950 border-amber-500 shadow'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    <ShieldCheck className="w-4 h-4" /> Admin Upload Portal
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex items-center gap-3">
                <button
                  onClick={() => {
                    logout();
                    onClose();
                  }}
                  className="w-full py-2.5 rounded-xl bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 font-bold text-xs flex items-center justify-center gap-2 hover:bg-red-100 dark:hover:bg-red-900/60 transition-colors"
                >
                  <LogOut className="w-4 h-4" /> Log Out
                </button>
                <button
                  onClick={onClose}
                  className="w-full py-2.5 rounded-xl bg-blue-600 text-white font-bold text-xs hover:bg-blue-700 transition-colors shadow"
                >
                  Close
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Google Auth Option */}
              <button
                type="button"
                onClick={() => {
                  loginWithGoogle();
                  onClose();
                }}
                className="w-full py-2.5 px-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-semibold text-xs flex items-center justify-center gap-3 hover:bg-slate-100 dark:hover:bg-slate-750 transition-all shadow-sm"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
                </svg>
                Continue with Google
              </button>

              <div className="flex items-center my-3">
                <div className="flex-1 border-t border-slate-200 dark:border-slate-800"></div>
                <span className="px-3 text-[11px] text-slate-400 font-semibold uppercase">Or Email</span>
                <div className="flex-1 border-t border-slate-200 dark:border-slate-800"></div>
              </div>

              {isSignUp && (
                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Hardik Sharma"
                      className="w-full pl-9 pr-4 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="student@hardikstudy.com"
                    className="w-full pl-9 pr-4 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-9 pr-4 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Quick Role Selection for Demo */}
              <div className="flex items-center justify-between pt-1">
                <span className="text-xs text-slate-500 dark:text-slate-400">Account Role:</span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedRole('student')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                      selectedRole === 'student' ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600'
                    }`}
                  >
                    Student
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedRole('admin')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                      selectedRole === 'admin' ? 'bg-amber-500 text-amber-950' : 'bg-slate-100 dark:bg-slate-800 text-slate-600'
                    }`}
                  >
                    Admin
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition-colors shadow-md mt-2"
              >
                {isSignUp ? 'Create Account' : 'Sign In'}
              </button>

              <div className="text-center pt-2">
                <button
                  type="button"
                  onClick={() => setIsSignUp(!isSignUp)}
                  className="text-xs text-blue-600 dark:text-blue-400 hover:underline font-semibold"
                >
                  {isSignUp ? 'Already have an account? Sign In' : 'New student? Create an account'}
                </button>
              </div>

              {/* Instant Guest Demo shortcut */}
              <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-950/40 rounded-xl border border-blue-200 dark:border-blue-900 text-center">
                <span className="text-[11px] text-blue-700 dark:text-blue-300 font-medium">
                  Instant Demo Access:
                </span>
                <div className="flex justify-center gap-2 mt-2">
                  <button
                    type="button"
                    onClick={() => {
                      login('hardik.student@gmail.com', 'Hardik Student', 'student');
                      onClose();
                    }}
                    className="px-3 py-1 bg-blue-600 text-white rounded-lg text-[11px] font-bold"
                  >
                    Log in as Demo Student
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      login('hardik.admin@gmail.com', 'Er. Hardik (Admin)', 'admin');
                      onClose();
                    }}
                    className="px-3 py-1 bg-amber-500 text-amber-950 rounded-lg text-[11px] font-bold"
                  >
                    Log in as Admin
                  </button>
                </div>
              </div>

            </form>
          )}
        </div>
      </motion.div>
    </div>
  );
};

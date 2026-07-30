import React, { useState } from 'react';
import { Smartphone, Monitor, Signal, Wifi, Battery } from 'lucide-react';

interface AndroidFrameProps {
  children: React.ReactNode;
}

export const AndroidFrame: React.FC<AndroidFrameProps> = ({ children }) => {
  const [isPhoneFrame, setIsPhoneFrame] = useState(false);
  const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 transition-colors duration-200 flex flex-col items-center">
      {/* Top Bar for Display Frame Toggle */}
      <div className="w-full bg-slate-900 text-slate-300 text-xs py-2 px-4 flex items-center justify-between border-b border-slate-800 shadow-sm z-30">
        <div className="flex items-center gap-2 font-medium">
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
          <span>Job alert by Anshu • Android Educational & Job Alert Suite</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-slate-400 hidden sm:inline">View Mode:</span>
          <button
            onClick={() => setIsPhoneFrame(false)}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md transition-all ${
              !isPhoneFrame
                ? 'bg-blue-600 text-white font-medium shadow'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Monitor className="w-3.5 h-3.5" /> Responsive
          </button>
          <button
            onClick={() => setIsPhoneFrame(true)}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md transition-all ${
              isPhoneFrame
                ? 'bg-blue-600 text-white font-medium shadow'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" /> Android Phone Frame
          </button>
        </div>
      </div>

      {/* Frame Container */}
      <div className={`w-full flex-1 flex items-center justify-center ${isPhoneFrame ? 'py-6 px-2' : ''}`}>
        {isPhoneFrame ? (
          <div className="relative w-[400px] h-[840px] max-w-full bg-slate-900 rounded-[48px] p-3 shadow-2xl border-4 border-slate-700 ring-1 ring-slate-800 flex flex-col overflow-hidden">
            {/* Top Phone Camera Notch */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 w-28 h-5 bg-slate-950 rounded-full z-40 flex items-center justify-center gap-2">
              <div className="w-3 h-3 bg-slate-800 rounded-full border border-slate-700"></div>
              <div className="w-2 h-2 bg-blue-900/60 rounded-full"></div>
            </div>

            {/* Android Status Bar */}
            <div className="w-full h-8 bg-blue-700 dark:bg-slate-900 text-white px-6 pt-1 text-[11px] font-medium flex items-center justify-between z-30 select-none">
              <span>{currentTime}</span>
              <div className="flex items-center gap-2 text-white/90">
                <Signal className="w-3 h-3" />
                <Wifi className="w-3 h-3" />
                <Battery className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* Inner Phone Screen Content */}
            <div className="w-full flex-1 bg-white dark:bg-slate-900 overflow-y-auto overflow-x-hidden relative flex flex-col">
              {children}
            </div>

            {/* Android Bottom Navigation Pill Bar */}
            <div className="w-full h-4 bg-slate-950 flex items-center justify-center z-40">
              <div className="w-32 h-1 bg-slate-600 rounded-full"></div>
            </div>
          </div>
        ) : (
          <div className="w-full flex-1 flex flex-col max-w-7xl mx-auto shadow-md min-h-[calc(100vh-40px)]">
            {children}
          </div>
        )}
      </div>
    </div>
  );
};

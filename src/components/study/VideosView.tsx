import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Video, 
  PlayCircle, 
  Clock, 
  Eye, 
  User, 
  CheckCircle2, 
  Bookmark, 
  Download, 
  X, 
  ListOrdered,
  ListVideo,
  Flame,
  Play
} from 'lucide-react';
import { storageService } from '../../services/storageService';
import { useAuth } from '../../context/AuthContext';
import { VideoLecture } from '../../types';

export const VideosView: React.FC = () => {
  const { user, toggleBookmark, markLessonComplete } = useAuth();
  const [activeVideo, setActiveVideo] = useState<VideoLecture | null>(null);
  const [selectedPlaylist, setSelectedPlaylist] = useState<string>('One Shot');

  const videos = storageService.getVideos();

  // Extract unique playlists
  const playlists = Array.from(
    new Set(videos.map((v) => v.playlist).filter(Boolean) as string[])
  );

  const filteredVideos = videos.filter((v) => {
    if (selectedPlaylist === 'All') return true;
    return v.playlist === selectedPlaylist;
  });

  const formatEmbedUrl = (url: string) => {
    if (!url) return '';
    if (url.includes('youtube.com/live/')) {
      const id = url.split('youtube.com/live/')[1]?.split('?')[0];
      return `https://www.youtube.com/embed/${id}`;
    }
    if (url.includes('watch?v=')) {
      const id = url.split('watch?v=')[1]?.split('&')[0];
      return `https://www.youtube.com/embed/${id}`;
    }
    if (url.includes('youtu.be/')) {
      const id = url.split('youtu.be/')[1]?.split('?')[0];
      return `https://www.youtube.com/embed/${id}`;
    }
    return url;
  };

  const handleOpenVideo = (vid: VideoLecture) => {
    markLessonComplete(vid.id);
    setActiveVideo(vid);
  };

  const handlePlayFirstInPlaylist = () => {
    if (filteredVideos.length > 0) {
      handleOpenVideo(filteredVideos[0]);
    }
  };

  return (
    <div className="p-4 space-y-5 max-w-7xl mx-auto pb-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Video className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            Video Lectures & Playlists
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Master defense exam subjects with video lectures from Job alert by Anshu
          </p>
        </div>

        {/* Playlist Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <button
            onClick={() => setSelectedPlaylist('One Shot')}
            className={`px-3.5 py-1.5 rounded-2xl text-xs font-extrabold flex items-center gap-1.5 transition-all whitespace-nowrap shadow-sm ${
              selectedPlaylist === 'One Shot'
                ? 'bg-gradient-to-r from-red-600 to-amber-600 text-white shadow-red-500/20'
                : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
            }`}
          >
            <Flame className="w-4 h-4 text-amber-300 animate-pulse" />
            One Shot Playlist ({videos.filter(v => v.playlist === 'One Shot').length})
          </button>

          <button
            onClick={() => setSelectedPlaylist('All')}
            className={`px-3.5 py-1.5 rounded-2xl text-xs font-bold flex items-center gap-1.5 transition-all whitespace-nowrap ${
              selectedPlaylist === 'All'
                ? 'bg-purple-600 text-white'
                : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
            }`}
          >
            <ListVideo className="w-4 h-4" />
            All Lectures ({videos.length})
          </button>
        </div>
      </div>

      {/* Featured Playlist Card when "One Shot" selected */}
      {selectedPlaylist === 'One Shot' && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-slate-900 via-purple-950 to-slate-900 text-white p-5 sm:p-6 rounded-3xl border border-purple-500/30 shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        >
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-red-500/20 text-red-400 border border-red-500/30 text-[10px] font-extrabold uppercase tracking-wider flex items-center gap-1">
                <Flame className="w-3 h-3 text-red-400" /> Featured Playlist
              </span>
              <span className="text-xs text-purple-200/80 font-semibold">
                Official - Job alert by Anshu
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              One Shot Full Marathon Playlist
            </h2>
            <p className="text-xs text-slate-300 leading-relaxed">
              Complete subject-wise marathon lectures covering Physics, Chemistry, Maths, General Knowledge, Reasoning, and English for Agniveer Army, Navy, Air Force & NDA exams.
            </p>
          </div>

          <button
            onClick={handlePlayFirstInPlaylist}
            className="px-5 py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-red-500 hover:from-amber-600 hover:to-red-600 text-slate-950 font-black text-xs shadow-lg shadow-amber-500/20 flex items-center gap-2 shrink-0 transition-transform active:scale-95"
          >
            <Play className="w-4 h-4 fill-current" /> Play One Shot Series
          </button>
        </motion.div>
      )}

      {/* Videos Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredVideos.length === 0 ? (
          <div className="col-span-full py-12 text-center text-slate-400 bg-white dark:bg-slate-800/60 rounded-3xl border border-dashed border-slate-300 dark:border-slate-700">
            <Video className="w-12 h-12 mx-auto mb-2 text-slate-300 dark:text-slate-600" />
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">No video lectures available in this playlist.</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Admin can upload video lectures from the Admin Portal.
            </p>
          </div>
        ) : (
          filteredVideos.map((vid) => {
          const isCompleted = user?.completedLessons.includes(vid.id);
          const isBookmarked = user?.bookmarkedIds.includes(vid.id);

          return (
            <motion.div
              key={vid.id}
              whileHover={{ y: -3 }}
              className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700/80 shadow-md hover:shadow-xl transition-all overflow-hidden flex flex-col justify-between"
            >
              <div>
                {/* Thumbnail container */}
                <div 
                  onClick={() => handleOpenVideo(vid)}
                  className="relative aspect-video bg-slate-900 cursor-pointer group overflow-hidden"
                >
                  <img
                    src={vid.thumbnail}
                    alt={vid.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-90"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                    <PlayCircle className="w-14 h-14 text-white drop-shadow-lg group-hover:scale-110 transition-transform" />
                  </div>

                  {/* Top Subject Tag & Playlist Badge */}
                  <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
                    <span className="px-2.5 py-0.5 rounded-full bg-purple-600/90 backdrop-blur-md text-white text-[10px] font-extrabold uppercase tracking-wider">
                      {vid.subject}
                    </span>
                    {vid.playlist && (
                      <span className="px-2 py-0.5 rounded-full bg-red-600/90 backdrop-blur-md text-white text-[10px] font-extrabold flex items-center gap-1">
                        <Flame className="w-3 h-3 text-amber-300" /> {vid.playlist}
                      </span>
                    )}
                  </div>

                  {/* Duration Badge */}
                  <span className="absolute bottom-3 right-3 px-2 py-0.5 rounded-lg bg-black/80 backdrop-blur-md text-white text-[10px] font-bold flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {vid.duration}
                  </span>
                </div>

                {/* Details */}
                <div className="p-4">
                  <h3 
                    onClick={() => handleOpenVideo(vid)}
                    className="font-bold text-base text-slate-900 dark:text-white hover:text-purple-600 dark:hover:text-purple-400 cursor-pointer transition-colors line-clamp-2"
                  >
                    {vid.title}
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mt-1">
                    <User className="w-3.5 h-3.5 text-purple-500" />
                    <span>{vid.instructor}</span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                    {vid.description}
                  </p>
                </div>
              </div>

              {/* Card Footer */}
              <div className="p-4 pt-0 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toggleBookmark(vid.id)}
                    className={`p-1.5 rounded-xl transition-colors ${
                      isBookmarked ? 'text-amber-500 bg-amber-50 dark:bg-amber-950/40' : 'text-slate-400 hover:text-amber-500'
                    }`}
                  >
                    <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
                  </button>
                  {isCompleted && (
                    <span className="flex items-center gap-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Watched
                    </span>
                  )}
                </div>

                <button
                  onClick={() => handleOpenVideo(vid)}
                  className="px-4 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shadow transition-colors flex items-center gap-1"
                >
                  <Play className="w-3 h-3 fill-current" /> Watch Lecture
                </button>
              </div>
            </motion.div>
          );
        })
      )}
      </div>

      {/* Embedded Video Player Modal */}
      <AnimatePresence>
        {activeVideo && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/70 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="w-full max-w-5xl bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col h-[92vh]"
            >
              {/* Header */}
              <div className="p-4 px-6 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-purple-600 text-white text-[10px] font-extrabold uppercase">
                    {activeVideo.subject}
                  </span>
                  {activeVideo.playlist && (
                    <span className="px-2 py-0.5 rounded-full bg-red-600 text-white text-[10px] font-bold flex items-center gap-1">
                      <Flame className="w-3 h-3 text-amber-300" /> {activeVideo.playlist} Playlist
                    </span>
                  )}
                  <h3 className="font-bold text-sm line-clamp-1 ml-1">{activeVideo.title}</h3>
                </div>
                <button
                  onClick={() => setActiveVideo(null)}
                  className="p-1 rounded-full text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Main Player & Playlist Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-3 flex-1 overflow-hidden">
                {/* Video Column */}
                <div className="lg:col-span-2 flex flex-col overflow-y-auto bg-slate-950">
                  {/* Video Frame */}
                  <div className="w-full bg-black aspect-video shrink-0 relative flex items-center justify-center">
                    <iframe
                      src={formatEmbedUrl(activeVideo.videoUrl)}
                      title={activeVideo.title}
                      className="w-full h-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>

                  {/* Video Info */}
                  <div className="p-5 text-white space-y-3">
                    <h2 className="text-lg font-bold text-white">
                      {activeVideo.title}
                    </h2>
                    <div className="flex items-center gap-4 text-xs text-slate-400">
                      <span>Instructor: <strong className="text-slate-200">{activeVideo.instructor}</strong></span>
                      <span>Duration: {activeVideo.duration}</span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed bg-slate-900/80 p-3 rounded-2xl border border-slate-800">
                      {activeVideo.description}
                    </p>

                    {/* Chapter list */}
                    {activeVideo.chapters && activeVideo.chapters.length > 0 && (
                      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                        <h4 className="font-bold text-xs text-purple-400 flex items-center gap-1.5">
                          <ListOrdered className="w-4 h-4 text-purple-400" /> Lecture Timestamps:
                        </h4>
                        <div className="space-y-1.5">
                          {activeVideo.chapters.map((chap, idx) => (
                            <div
                              key={idx}
                              className="flex items-center justify-between text-xs p-2 rounded-xl bg-slate-950 border border-slate-800"
                            >
                              <span className="font-medium text-slate-300">
                                {idx + 1}. {chap.title}
                              </span>
                              <span className="px-2 py-0.5 rounded bg-purple-950 text-purple-300 font-bold">
                                {chap.timestamp}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Playlist Sidebar */}
                <div className="bg-slate-900 border-t lg:border-t-0 lg:border-l border-slate-800 p-4 overflow-y-auto space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                    <h3 className="font-extrabold text-xs text-white uppercase tracking-wider flex items-center gap-1.5">
                      <Flame className="w-4 h-4 text-red-500" /> One Shot Playlist Videos
                    </h3>
                    <span className="text-[10px] font-bold text-slate-400 bg-slate-800 px-2 py-0.5 rounded-full">
                      {videos.filter(v => v.playlist === 'One Shot').length} Videos
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {videos
                      .filter((v) => v.playlist === 'One Shot')
                      .map((pVid, idx) => {
                        const isActive = pVid.id === activeVideo.id;
                        return (
                          <div
                            key={pVid.id}
                            onClick={() => handleOpenVideo(pVid)}
                            className={`p-2.5 rounded-2xl border transition-all cursor-pointer flex items-center gap-3 ${
                              isActive
                                ? 'bg-purple-950/80 border-purple-500 text-white shadow-lg'
                                : 'bg-slate-950/60 hover:bg-slate-800/80 border-slate-800 text-slate-300'
                            }`}
                          >
                            <span className="text-xs font-black text-slate-500 w-4 text-center">
                              {idx + 1}
                            </span>
                            <div className="relative w-20 aspect-video bg-black rounded-xl overflow-hidden shrink-0">
                              <img
                                src={pVid.thumbnail}
                                alt={pVid.title}
                                className="w-full h-full object-cover"
                              />
                              {isActive && (
                                <div className="absolute inset-0 bg-purple-600/40 flex items-center justify-center">
                                  <Play className="w-5 h-5 text-white fill-current animate-pulse" />
                                </div>
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <h4 className={`text-xs font-bold line-clamp-2 ${isActive ? 'text-purple-300' : 'text-slate-200'}`}>
                                {pVid.title}
                              </h4>
                              <p className="text-[10px] text-slate-400 mt-0.5">{pVid.subject}</p>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

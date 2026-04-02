import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play, Pause, SkipForward, Volume2, VolumeX,
  X, RotateCcw, Rewind, FastForward
} from "lucide-react";
import { recordEvent, startSession, endSession, updateGenrePreference, updateMoodPreference } from "@/lib/analytics";
import { Movie } from "@/data/mockData";

interface VideoPlayerProps {
  movie: Movie;
  onClose: () => void;
  onSessionEnd?: (completed: boolean) => void;
}

type PlaybackEventType = 'play' | 'pause' | 'seek_forward' | 'seek_backward' | 'replay' | 'complete';

const VideoPlayer = ({ movie, onClose, onSessionEnd }: VideoPlayerProps) => {
  const [showTrailer, setShowTrailer] = useState(!!movie.trailerYoutubeId);
  const [trailerStarted, setTrailerStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration] = useState(150);
  const [volume, setVolume] = useState(80);
  const [muted, setMuted] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [events, setEvents] = useState<Array<{ type: string; time: number }>>([]);

  useEffect(() => {
    startSession(movie.id);
    updateGenrePreference(movie.genre);
    movie.scenes.forEach(s => updateMoodPreference(s.mood));
  }, [movie.id, movie.genre, movie.scenes]);

  const logEvent = useCallback((type: PlaybackEventType, timestamp: number) => {
    recordEvent({ type, timestamp, realTime: Date.now(), movieId: movie.id });
    setEvents(prev => [...prev, { type, time: timestamp }]);
  }, [movie.id]);

  const handleClose = () => {
    const session = endSession(currentTime >= duration - 5);
    if (session) onSessionEnd?.(session.completed);
    onClose();
  };

  const fmt = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m}:${sec.toString().padStart(2, '0')}`;
  };

  // Trailer mode — use backdrop as cinematic preview with simulated playback
  if (showTrailer && movie.trailerYoutubeId) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] bg-black flex flex-col"
      >
        <div className="flex items-center justify-between p-4 z-20">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl text-white">{movie.title}</h2>
            <p className="text-white/40 text-xs sm:text-sm">{movie.genre.join(" · ")} · Official Trailer</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => { setShowTrailer(false); logEvent('play', 0); setIsPlaying(true); }}
              className="px-4 py-2 rounded-lg bg-secondary text-secondary-foreground text-sm hover:bg-secondary/80 transition-colors"
            >
              Simulated Player
            </button>
            <button onClick={handleClose} className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-secondary/80 transition-colors">
              <X className="w-5 h-5 text-foreground" />
            </button>
          </div>
        </div>

        <div className="flex-1 flex items-center justify-center px-4 pb-8">
          <div className="w-full max-w-5xl aspect-video rounded-xl overflow-hidden cinema-glow">
            {!trailerStarted ? (
              <div
                className="relative w-full h-full cursor-pointer group"
                onClick={() => { setTrailerStarted(true); logEvent('play', 0); }}
              >
                <img
                  src={movie.backdrop}
                  alt={movie.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/30 transition-colors">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="w-20 h-20 rounded-full bg-primary/90 flex items-center justify-center cinema-glow"
                  >
                    <Play className="w-10 h-10 text-primary-foreground ml-1" />
                  </motion.div>
                </div>
              </div>
            ) : (
              <div className="relative w-full h-full">
                <img src={movie.backdrop} alt={movie.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30 flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-white font-display text-3xl mb-2">{movie.title}</p>
                    <p className="text-white/60 text-sm">Trailer Playing • {movie.duration}</p>
                    <p className="text-primary text-xs mt-2 animate-pulse">▶ Simulated trailer experience</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {events.length > 0 && (
          <div className="absolute bottom-4 right-4 z-20 max-w-[200px]">
            <div className="bg-black/60 backdrop-blur-sm rounded-lg p-2 border border-border">
              <p className="text-[10px] text-primary font-semibold uppercase mb-1">Event Log</p>
              <div className="space-y-0.5 max-h-[100px] overflow-y-auto" style={{ scrollbarWidth: "none" }}>
                {events.slice(-5).map((ev, i) => (
                  <p key={i} className="text-[10px] text-muted-foreground">
                    <span className="text-primary">{ev.type}</span> at {fmt(ev.time)}
                  </p>
                ))}
              </div>
            </div>
          </div>
        )}
      </motion.div>
    );
  }

  // Simulated player fallback
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] bg-black"
        onMouseMove={() => setShowControls(true)}
      >
        <div className="absolute inset-0">
          <img src={movie.backdrop} alt="" className="w-full h-full object-cover opacity-60" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />
        </div>

        <AnimatePresence>
          {!isPlaying && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="absolute inset-0 flex items-center justify-center z-10"
            >
              <button onClick={() => { logEvent('play', currentTime); setIsPlaying(true); }} className="w-20 h-20 rounded-full bg-primary/80 flex items-center justify-center cinema-glow backdrop-blur-sm">
                <Play className="w-10 h-10 text-primary-foreground ml-1" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          animate={{ opacity: showControls ? 1 : 0 }}
          className="absolute top-0 left-0 right-0 z-20 p-4 flex justify-between items-start"
        >
          <div>
            <h2 className="font-display text-3xl text-white">{movie.title}</h2>
            <p className="text-white/50 text-sm">{movie.genre.join(" · ")} · {movie.year}</p>
          </div>
          <button onClick={handleClose} className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
            <X className="w-5 h-5 text-white" />
          </button>
        </motion.div>

        <motion.div
          animate={{ opacity: showControls ? 1 : 0 }}
          className="absolute bottom-0 left-0 right-0 z-20 p-6 space-y-3"
        >
          <div className="relative h-1.5 bg-white/20 rounded-full cursor-pointer group" onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const pct = (e.clientX - rect.left) / rect.width;
            const newTime = Math.floor(pct * duration);
            logEvent(newTime > currentTime ? 'seek_forward' : 'seek_backward', currentTime);
            setCurrentTime(newTime);
          }}>
            <div className="h-full bg-primary rounded-full transition-all relative" style={{ width: `${(currentTime / duration) * 100}%` }}>
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3.5 h-3.5 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity cinema-glow" />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-white/70 text-sm font-mono">{fmt(currentTime)} / {fmt(duration)}</span>

            <div className="flex items-center gap-3">
              <button onClick={() => { logEvent('replay', currentTime); setCurrentTime(prev => Math.max(prev - 15, 0)); }} className="text-white/70 hover:text-white transition-colors">
                <RotateCcw className="w-5 h-5" />
              </button>
              <button onClick={() => { logEvent('seek_backward', currentTime); setCurrentTime(prev => Math.max(prev - 10, 0)); }} className="text-white/70 hover:text-white transition-colors">
                <Rewind className="w-5 h-5" />
              </button>
              <button onClick={() => {
                if (isPlaying) logEvent('pause', currentTime);
                else logEvent('play', currentTime);
                setIsPlaying(!isPlaying);
              }} className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                {isPlaying ? <Pause className="w-6 h-6 text-white" /> : <Play className="w-6 h-6 text-white ml-0.5" />}
              </button>
              <button onClick={() => { logEvent('seek_forward', currentTime); setCurrentTime(prev => Math.min(prev + 10, duration)); }} className="text-white/70 hover:text-white transition-colors">
                <FastForward className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button onClick={() => setMuted(!muted)} className="text-white/70 hover:text-white transition-colors">
                {muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
              </button>
              <div className="w-20 h-1 bg-white/20 rounded-full cursor-pointer" onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                setVolume(Math.round(((e.clientX - rect.left) / rect.width) * 100));
              }}>
                <div className="h-full bg-white/60 rounded-full" style={{ width: `${muted ? 0 : volume}%` }} />
              </div>
            </div>
          </div>
        </motion.div>

        {events.length > 0 && showControls && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute top-20 right-4 z-20 max-w-[200px]">
            <div className="bg-black/60 backdrop-blur-sm rounded-lg p-2 border border-white/10">
              <p className="text-[10px] text-primary font-semibold uppercase mb-1">Live Events</p>
              <div className="space-y-0.5 max-h-[120px] overflow-y-auto" style={{ scrollbarWidth: "none" }}>
                {events.slice(-5).map((ev, i) => (
                  <p key={i} className="text-[10px] text-white/50">
                    <span className="text-primary">{ev.type}</span> at {fmt(ev.time)}
                  </p>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </motion.div>
    </AnimatePresence>
  );
};

export default VideoPlayer;

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ThumbsUp, SkipForward, Play, TrendingUp, BarChart3 } from "lucide-react";
import { ShortFilm, getRecommendedShorts } from "@/data/mockData";
import { recordEvent, startSession, endSession, updateGenrePreference, updateMoodPreference, getRecommendedMoods, getRecommendedGenres, getAnalytics } from "@/lib/analytics";
import ShortFilmCard from "./ShortFilmCard";

interface ShortFilmPlayerProps {
  film: ShortFilm;
  onClose: () => void;
  onPlayAnother: (film: ShortFilm) => void;
}

const ShortFilmPlayer = ({ film, onClose, onPlayAnother }: ShortFilmPlayerProps) => {
  const [showRecommendations, setShowRecommendations] = useState(false);
  const [hasStartedPlaying, setHasStartedPlaying] = useState(false);
  const [watchStartTime, setWatchStartTime] = useState(0);
  const [watchDuration, setWatchDuration] = useState(0);

  useEffect(() => {
    startSession(film.id);
    updateGenrePreference([film.genre], 2);
    updateMoodPreference(film.tags, 1);
  }, [film.id, film.genre, film.tags]);

  // Track watch duration live
  useEffect(() => {
    if (!hasStartedPlaying) return;
    const interval = setInterval(() => {
      setWatchDuration(Math.round((Date.now() - watchStartTime) / 1000));
    }, 1000);
    return () => clearInterval(interval);
  }, [hasStartedPlaying, watchStartTime]);

  const handlePlay = () => {
    setHasStartedPlaying(true);
    setWatchStartTime(Date.now());
    recordEvent({ type: 'play', timestamp: 0, realTime: Date.now(), movieId: film.id });
  };

  const handleClose = () => {
    const watchTime = hasStartedPlaying ? Math.round((Date.now() - watchStartTime) / 1000) : 0;
    if (watchTime > 30) {
      updateGenrePreference([film.genre], 3);
      updateMoodPreference(film.tags, 2);
    }
    if (watchTime > 10) {
      updateGenrePreference([film.genre], 1);
      updateMoodPreference(film.tags, 1);
    }
    endSession(watchTime > 60);
    setShowRecommendations(true);
  };

  const recommendedMoods = getRecommendedMoods();
  const recommendedGenres = getRecommendedGenres();
  const analytics = getAnalytics();
  const recommended = getRecommendedShorts(recommendedMoods, recommendedGenres)
    .filter(sf => sf.id !== film.id)
    .slice(0, 6);

  // Build genre weight bars for visualization
  const genreWeights = Object.entries(analytics.genrePreferences).sort(([,a], [,b]) => b - a);
  const maxWeight = genreWeights.length > 0 ? genreWeights[0][1] : 1;

  if (showRecommendations) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-sm overflow-y-auto"
      >
        <div className="max-w-5xl mx-auto px-4 py-12">
          <div className="flex items-start justify-between mb-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h1 className="font-display text-4xl sm:text-5xl text-foreground mb-2">
                Great Watch! 🎬
              </h1>
              <p className="text-muted-foreground">
                You watched <span className="text-primary">{film.title}</span> ({film.genre}) for {watchDuration}s
              </p>
            </motion.div>
            <button onClick={onClose} className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center hover:bg-secondary">
              <X className="w-5 h-5 text-foreground" />
            </button>
          </div>

          {/* Live preference visualization */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-8 grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            {/* Genre weights bar chart */}
            <div className="p-5 rounded-xl bg-card border border-border">
              <h3 className="font-display text-lg text-foreground mb-3 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-primary" /> Your Genre Preferences
              </h3>
              <div className="space-y-2">
                {genreWeights.slice(0, 6).map(([genre, weight], i) => (
                  <motion.div
                    key={genre}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + i * 0.05 }}
                    className="flex items-center gap-3"
                  >
                    <span className="text-xs text-muted-foreground w-20 text-right">{genre}</span>
                    <div className="flex-1 h-5 bg-secondary rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(weight / maxWeight) * 100}%` }}
                        transition={{ duration: 0.8, delay: 0.2 + i * 0.05 }}
                        className={`h-full rounded-full ${
                          genre === film.genre ? "bg-primary" : "bg-primary/50"
                        }`}
                      />
                    </div>
                    <span className="text-xs font-mono text-primary w-8">{weight}</span>
                  </motion.div>
                ))}
              </div>
              {film.genre && (
                <p className="text-xs text-muted-foreground mt-3">
                  ↑ <span className="text-primary">{film.genre}</span> just got boosted from watching "{film.title}"
                </p>
              )}
            </div>

            {/* Mood cloud */}
            <div className="p-5 rounded-xl bg-card border border-border">
              <h3 className="font-display text-lg text-foreground mb-3 flex items-center gap-2">
                <ThumbsUp className="w-5 h-5 text-primary" /> Mood Profile
              </h3>
              <div className="flex gap-2 flex-wrap">
                {recommendedMoods.map((mood, i) => {
                  const moodWeight = analytics.moodPreferences[mood] || 0;
                  const isFromThisFilm = film.tags.includes(mood);
                  return (
                    <motion.span
                      key={mood}
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.2 + i * 0.06 }}
                      className={`px-3 py-1.5 rounded-full text-sm border ${
                        isFromThisFilm
                          ? "bg-primary/20 text-primary border-primary/40 font-semibold"
                          : "bg-primary/10 text-primary/70 border-primary/20"
                      }`}
                    >
                      {mood} ({moodWeight})
                    </motion.span>
                  );
                })}
              </div>
              <p className="text-xs text-muted-foreground mt-3">
                Tags from this film are highlighted
              </p>
            </div>
          </motion.div>

          {/* WHY these recommendations */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-4 p-4 rounded-xl bg-primary/5 border border-primary/20"
          >
            <h3 className="font-display text-base text-foreground flex items-center gap-2 mb-1">
              <TrendingUp className="w-4 h-4 text-primary" /> How Recommendations Work
            </h3>
            <p className="text-xs text-muted-foreground">
              We scored each short film by matching its genre (+3 pts) and mood tags (+2 pts each) against your accumulated preferences.
              Watch more <span className="text-primary font-semibold">Action</span> → more Action suggestions. Watch <span className="text-primary font-semibold">Romance</span> next → the balance shifts!
            </p>
          </motion.div>

          {/* Recommended shorts */}
          {recommended.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="mb-10"
            >
              <h2 className="font-display text-2xl text-foreground mb-4 flex items-center gap-2">
                <SkipForward className="w-5 h-5 text-primary" /> Watch Next — Personalized For You
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {recommended.map((sf, i) => {
                  // Show match score
                  let score = 0;
                  sf.tags.forEach(t => { if (recommendedMoods.includes(t)) score += 2; });
                  if (recommendedGenres.includes(sf.genre)) score += 3;
                  return (
                    <div key={sf.id} className="relative">
                      <div className="absolute -top-2 -right-2 z-10 bg-primary text-primary-foreground text-[10px] font-bold px-2 py-0.5 rounded-full">
                        Score: {score}
                      </div>
                      <ShortFilmCard film={sf} index={i} onPlay={(f) => {
                        setShowRecommendations(false);
                        onPlayAnother(f);
                      }} />
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>
    );
  }

  // Player view — show thumbnail with play button, then embed on click
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black flex flex-col"
    >
      {/* Top bar */}
      <div className="flex items-center justify-between p-4 z-20">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl text-white">{film.title}</h2>
          <p className="text-white/40 text-xs sm:text-sm">
            {film.genre} · {film.duration} · Short Film
            {hasStartedPlaying && <span className="text-primary ml-2">⏱ {watchDuration}s watched</span>}
          </p>
        </div>
        <button onClick={handleClose} className="px-4 py-2 rounded-lg bg-primary/80 text-primary-foreground text-sm hover:bg-primary transition-colors font-semibold">
          Done Watching → See Recommendations
        </button>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 pb-8">
        <div className="w-full max-w-5xl aspect-video rounded-xl overflow-hidden cinema-glow relative">
          {!hasStartedPlaying ? (
            <div className="relative w-full h-full cursor-pointer group" onClick={handlePlay}>
              <img
                src={film.thumbnail}
                alt={film.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/30 transition-colors">
                <motion.div
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  whileHover={{ scale: 1.1 }}
                  className="w-20 h-20 rounded-full bg-primary/90 flex items-center justify-center cinema-glow"
                >
                  <Play className="w-10 h-10 text-primary-foreground ml-1" />
                </motion.div>
              </div>
              <div className="absolute bottom-4 left-4">
                <p className="text-white/80 text-sm font-semibold">Click to start watching</p>
                <p className="text-white/50 text-xs">Your viewing time will be tracked for recommendations</p>
              </div>
            </div>
          ) : (
            <video
              src={film.videoUrl}
              controls
              autoPlay
              playsInline
              className="w-full h-full object-contain bg-black"
            />
          )}
        </div>
      </div>

      {/* Live tracking indicator */}
      {hasStartedPlaying && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute bottom-4 right-4 z-20"
        >
          <div className="bg-black/70 backdrop-blur-sm rounded-lg p-3 border border-primary/30">
            <p className="text-[10px] text-primary font-semibold uppercase mb-1 flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" /> Live Tracking
            </p>
            <p className="text-xs text-white/70">Genre: <span className="text-primary">{film.genre}</span></p>
            <p className="text-xs text-white/70">Time: <span className="text-primary">{watchDuration}s</span></p>
            <p className="text-[10px] text-white/40 mt-1">
              {watchDuration > 60 ? "✓ Deep engagement — big preference boost!" :
               watchDuration > 30 ? "✓ Engaged — boosting preferences" :
               watchDuration > 10 ? "Tracking..." : "Start watching to build preferences"}
            </p>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default ShortFilmPlayer;

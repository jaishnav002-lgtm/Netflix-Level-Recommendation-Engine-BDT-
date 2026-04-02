import { motion, AnimatePresence } from "framer-motion";
import { X, Repeat, SkipForward, Clock, ThumbsUp, Film } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getMovieById, movies, allScenes, getRecommendedShorts } from "@/data/mockData";
import { getRecommendedMoods, getRecommendedGenres, formatTime } from "@/lib/analytics";
import MovieCard from "./MovieCard";
import SceneCard from "./SceneCard";
import ShortFilmCard from "./ShortFilmCard";

interface SessionSummaryProps {
  movieId: string;
  watchTime: number;
  completed: boolean;
  replayCount: number;
  skipCount: number;
  onClose: () => void;
}

const SessionSummary = ({ movieId, watchTime, completed, replayCount, skipCount, onClose }: SessionSummaryProps) => {
  const movie = getMovieById(movieId);
  const recommendedMoods = getRecommendedMoods();
  const recommendedGenres = getRecommendedGenres();

  // Recommend movies
  const recommendedMovies = movies
    .filter(m => m.id !== movieId)
    .map(m => {
      let score = 0;
      m.genre.forEach(g => { if (recommendedGenres.includes(g)) score += 3; });
      m.scenes.forEach(s => { s.mood.forEach(mood => { if (recommendedMoods.includes(mood)) score += 1; }); });
      return { movie: m, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map(r => r.movie);

  // Recommend scenes
  const recommendedScenes = allScenes
    .filter(s => s.movieId !== movieId)
    .map(s => {
      let score = 0;
      s.mood.forEach(m => { if (recommendedMoods.includes(m)) score += 2; });
      return { scene: s, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)
    .map(r => r.scene);

  // Recommend short films based on behavior
  const recommendedShorts = getRecommendedShorts(recommendedMoods, recommendedGenres).slice(0, 4);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[90] bg-background/95 backdrop-blur-sm overflow-y-auto"
      >
        <div className="max-w-5xl mx-auto px-4 py-12">
          {/* Header */}
          <div className="flex items-start justify-between mb-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h1 className="font-display text-4xl sm:text-5xl text-foreground mb-2">
                {completed ? "Movie Complete! 🎬" : "Session Summary"}
              </h1>
              <p className="text-muted-foreground">
                {movie?.title} · {formatTime(watchTime)} watched
              </p>
            </motion.div>
            <button onClick={onClose} className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center hover:bg-secondary">
              <X className="w-5 h-5 text-foreground" />
            </button>
          </div>

          {/* Session stats */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-3 gap-4 mb-10"
          >
            <div className="bg-card border border-border rounded-xl p-4 text-center">
              <Clock className="w-6 h-6 text-primary mx-auto mb-2" />
              <p className="font-display text-2xl text-foreground">{formatTime(watchTime)}</p>
              <p className="text-xs text-muted-foreground">Time Watched</p>
            </div>
            <div className="bg-card border border-border rounded-xl p-4 text-center">
              <Repeat className="w-6 h-6 text-green-400 mx-auto mb-2" />
              <p className="font-display text-2xl text-foreground">{replayCount}</p>
              <p className="text-xs text-muted-foreground">Replayed Moments</p>
            </div>
            <div className="bg-card border border-border rounded-xl p-4 text-center">
              <SkipForward className="w-6 h-6 text-orange-400 mx-auto mb-2" />
              <p className="font-display text-2xl text-foreground">{skipCount}</p>
              <p className="text-xs text-muted-foreground">Skipped Sections</p>
            </div>
          </motion.div>

          {/* Behavior analysis */}
          {recommendedMoods.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="mb-10 p-5 rounded-xl bg-card border border-border"
            >
              <h2 className="font-display text-2xl text-foreground mb-3 flex items-center gap-2">
                <ThumbsUp className="w-5 h-5 text-primary" /> Your Viewing Profile
              </h2>
              <p className="text-sm text-muted-foreground mb-3">
                {replayCount > skipCount
                  ? "You replayed more than you skipped — you love immersive, detailed content!"
                  : replayCount > 0
                  ? "You have a balanced viewing style — exploring what you like."
                  : "You're a focused viewer — watching content straight through."}
              </p>
              <div className="flex gap-2 flex-wrap">
                {recommendedMoods.map(mood => (
                  <span key={mood} className="px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm border border-primary/20">
                    {mood}
                  </span>
                ))}
                {recommendedGenres.map(genre => (
                  <span key={genre} className="px-3 py-1.5 rounded-full bg-accent/10 text-accent text-sm border border-accent/20">
                    {genre}
                  </span>
                ))}
              </div>
            </motion.div>
          )}

          {/* Recommended short films */}
          {recommendedShorts.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-10"
            >
              <h2 className="font-display text-2xl text-foreground mb-4 flex items-center gap-2">
                <Film className="w-5 h-5 text-primary" /> Short Films You'll Love
              </h2>
              <div className="flex gap-4 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
                {recommendedShorts.map((sf, i) => (
                  <ShortFilmCard key={sf.id} film={sf} index={i} onPlay={() => window.open(sf.videoUrl, '_blank')} />
                ))}
              </div>
            </motion.div>
          )}

          {/* Recommended movies */}
          {recommendedMovies.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mb-10"
            >
              <h2 className="font-display text-2xl text-foreground mb-4">Recommended Movies</h2>
              <div className="flex gap-4 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
                {recommendedMovies.map((movie, i) => (
                  <MovieCard key={movie.id} movie={movie} index={i} />
                ))}
              </div>
            </motion.div>
          )}

          {/* Recommended scenes */}
          {recommendedScenes.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mb-10"
            >
              <h2 className="font-display text-2xl text-foreground mb-4">Scenes You'll Love</h2>
              <div className="flex gap-5 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
                {recommendedScenes.map((scene, i) => (
                  <SceneCard key={scene.id} scene={scene} index={i} showSimilar />
                ))}
              </div>
            </motion.div>
          )}

          <div className="text-center pt-4">
            <Button onClick={onClose} className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 h-12 font-semibold">
              Continue Browsing
            </Button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default SessionSummary;

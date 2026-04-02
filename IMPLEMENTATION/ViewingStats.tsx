import { motion } from "framer-motion";
import { BarChart3, Repeat, SkipForward, Clock, Film, TrendingUp, Zap, Heart } from "lucide-react";
import { getSessionStats, formatTime, getAnalytics } from "@/lib/analytics";
import { getMovieById } from "@/data/mockData";

interface ViewingStatsProps {
  onClose?: () => void;
  showAsPage?: boolean;
}

const ViewingStats = ({ onClose, showAsPage = false }: ViewingStatsProps) => {
  const stats = getSessionStats();
  const analytics = getAnalytics();

  const topMoods = Object.entries(stats.moodPreferences)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 6);

  const topGenres = Object.entries(stats.genrePreferences)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 4);

  const maxMoodWeight = topMoods.length > 0 ? topMoods[0][1] : 1;

  const Container = showAsPage ? 'div' : motion.div;
  const containerProps = showAsPage ? {} : {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
  };

  return (
    <Container {...containerProps as any} className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="font-display text-3xl text-foreground flex items-center gap-2">
          <BarChart3 className="w-7 h-7 text-primary" /> Your Viewing Analytics
        </h2>
        {onClose && (
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground text-sm">
            Dismiss
          </button>
        )}
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { icon: Clock, label: "Watch Time", value: formatTime(stats.totalWatchTime), color: "text-primary" },
          { icon: Film, label: "Sessions", value: stats.totalSessions.toString(), color: "text-primary" },
          { icon: Repeat, label: "Replays", value: stats.replayCount.toString(), color: "text-green-400" },
          { icon: SkipForward, label: "Skips", value: stats.skipCount.toString(), color: "text-orange-400" },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-card border border-border rounded-xl p-4"
          >
            <stat.icon className={`w-5 h-5 ${stat.color} mb-2`} />
            <p className="font-display text-2xl text-foreground">{stat.value}</p>
            <p className="text-xs text-muted-foreground">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Mood preferences bar chart */}
      {topMoods.length > 0 && (
        <div className="bg-card border border-border rounded-xl p-5">
          <h3 className="font-display text-xl text-foreground mb-4 flex items-center gap-2">
            <Heart className="w-5 h-5 text-primary" /> Mood Preferences
          </h3>
          <div className="space-y-3">
            {topMoods.map(([mood, weight], i) => (
              <motion.div
                key={mood}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                className="flex items-center gap-3"
              >
                <span className="text-sm text-foreground/70 w-24 truncate">{mood}</span>
                <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(weight / maxMoodWeight) * 100}%` }}
                    transition={{ delay: 0.3 + i * 0.08, duration: 0.6 }}
                    className="h-full bg-primary rounded-full"
                  />
                </div>
                <span className="text-xs text-muted-foreground w-8 text-right">{weight}</span>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Genre preferences */}
      {topGenres.length > 0 && (
        <div className="bg-card border border-border rounded-xl p-5">
          <h3 className="font-display text-xl text-foreground mb-3 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" /> Top Genres
          </h3>
          <div className="flex gap-2 flex-wrap">
            {topGenres.map(([genre, weight]) => (
              <span key={genre} className="px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm border border-primary/20">
                {genre} <span className="text-primary/60 ml-1">×{weight}</span>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Most replayed moments */}
      {stats.topReplayed.length > 0 && (
        <div className="bg-card border border-border rounded-xl p-5">
          <h3 className="font-display text-xl text-foreground mb-3 flex items-center gap-2">
            <Repeat className="w-5 h-5 text-green-400" /> Most Replayed Moments
          </h3>
          <div className="space-y-2">
            {stats.topReplayed.map((item, i) => {
              const movie = getMovieById(item.movieId);
              return (
                <div key={i} className="flex items-center gap-3 text-sm">
                  <Zap className="w-4 h-4 text-green-400" />
                  <span className="text-foreground/80">{movie?.title || 'Unknown'}</span>
                  <span className="text-muted-foreground">at {formatTime(item.timestamp)}</span>
                  <span className="ml-auto text-green-400 text-xs">{item.count}× replayed</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Most skipped moments */}
      {stats.topSkipped.length > 0 && (
        <div className="bg-card border border-border rounded-xl p-5">
          <h3 className="font-display text-xl text-foreground mb-3 flex items-center gap-2">
            <SkipForward className="w-5 h-5 text-orange-400" /> Most Skipped Sections
          </h3>
          <div className="space-y-2">
            {stats.topSkipped.map((item, i) => {
              const movie = getMovieById(item.movieId);
              return (
                <div key={i} className="flex items-center gap-3 text-sm">
                  <SkipForward className="w-4 h-4 text-orange-400" />
                  <span className="text-foreground/80">{movie?.title || 'Unknown'}</span>
                  <span className="text-muted-foreground">at {formatTime(item.timestamp)}</span>
                  <span className="ml-auto text-orange-400 text-xs">{item.count}× skipped</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {stats.totalSessions === 0 && (
        <div className="text-center py-10 text-muted-foreground">
          <BarChart3 className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p>No viewing data yet. Start watching to see your analytics!</p>
        </div>
      )}
    </Container>
  );
};

export default ViewingStats;

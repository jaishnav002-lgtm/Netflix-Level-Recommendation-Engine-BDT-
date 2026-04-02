import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Play, Pause, SkipForward, RotateCcw, Rewind, ThumbsUp, BarChart3, TrendingUp, Heart } from "lucide-react";
import { Trailer, TrailerScene, getRecommendedTrailers } from "@/data/mockData";
import { recordEvent, startSession, endSession, updateGenrePreference, updateMoodPreference, getRecommendedMoods, getRecommendedGenres, getAnalytics } from "@/lib/analytics";

// Extend Window for YouTube IFrame API
declare global {
  interface Window {
    YT: any;
    onYouTubeIframeAPIReady: (() => void) | undefined;
  }
}

interface TrailerPlayerProps {
  trailer: Trailer;
  onClose: () => void;
  onPlayAnother: (trailer: Trailer) => void;
}

interface RewindMark {
  timestamp: number;
  label: string;
  count: number;
  detectedGenres?: string[];
  detectedMoods?: string[];
  sceneName?: string;
}

const TrailerPlayer = ({ trailer, onClose, onPlayAnother }: TrailerPlayerProps) => {
  const playerContainerRef = useRef<HTMLDivElement>(null);
  const ytPlayerRef = useRef<any>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [showRecommendations, setShowRecommendations] = useState(false);
  const [watchDuration, setWatchDuration] = useState(0);
  const [watchStartTime, setWatchStartTime] = useState(0);
  const [replayCount, setReplayCount] = useState(0);
  const [rewindMarks, setRewindMarks] = useState<RewindMark[]>([]);
  const [events, setEvents] = useState<Array<{ type: string; time: number }>>([]);
  const [ytReady, setYtReady] = useState(false);
  const [playerReady, setPlayerReady] = useState(false);
  const timeTracker = useRef<ReturnType<typeof setInterval>>();

  // Load YouTube IFrame API
  useEffect(() => {
    if (window.YT && window.YT.Player) {
      setYtReady(true);
      return;
    }
    const tag = document.createElement('script');
    tag.src = 'https://www.youtube.com/iframe_api';
    const firstScript = document.getElementsByTagName('script')[0];
    firstScript.parentNode?.insertBefore(tag, firstScript);
    window.onYouTubeIframeAPIReady = () => setYtReady(true);
    return () => { window.onYouTubeIframeAPIReady = undefined; };
  }, []);

  // Create player once API is ready
  useEffect(() => {
    if (!ytReady || !playerContainerRef.current) return;
    
    // Clean up old player
    if (ytPlayerRef.current) {
      try { ytPlayerRef.current.destroy(); } catch {}
    }

    ytPlayerRef.current = new window.YT.Player('yt-player-container', {
      videoId: trailer.youtubeId,
      playerVars: {
        autoplay: 0,
        controls: 0,
        modestbranding: 1,
        rel: 0,
        playsinline: 1,
        fs: 0,
        iv_load_policy: 3,
        disablekb: 1,
      },
      events: {
        onReady: () => {
          setPlayerReady(true);
          setDuration(ytPlayerRef.current.getDuration());
        },
        onStateChange: (e: any) => {
          if (e.data === window.YT.PlayerState.PLAYING) {
            setIsPlaying(true);
          } else if (e.data === window.YT.PlayerState.PAUSED) {
            setIsPlaying(false);
          } else if (e.data === window.YT.PlayerState.ENDED) {
            setIsPlaying(false);
          }
        }
      }
    });

    startSession(trailer.id);
    updateGenrePreference(trailer.genres, 2);
    updateMoodPreference(trailer.tags, 1);

    return () => {
      if (timeTracker.current) clearInterval(timeTracker.current);
      try { ytPlayerRef.current?.destroy(); } catch {}
    };
  }, [ytReady, trailer.youtubeId]);

  // Track current time
  useEffect(() => {
    if (!playerReady) return;
    timeTracker.current = setInterval(() => {
      if (ytPlayerRef.current?.getCurrentTime) {
        setCurrentTime(ytPlayerRef.current.getCurrentTime());
        if (ytPlayerRef.current.getDuration() > 0) {
          setDuration(ytPlayerRef.current.getDuration());
        }
      }
    }, 500);
    return () => { if (timeTracker.current) clearInterval(timeTracker.current); };
  }, [playerReady]);

  // Track total watch duration
  useEffect(() => {
    if (!isPlaying) return;
    if (watchStartTime === 0) setWatchStartTime(Date.now());
    const interval = setInterval(() => {
      setWatchDuration(Math.round((Date.now() - (watchStartTime || Date.now())) / 1000));
    }, 1000);
    return () => clearInterval(interval);
  }, [isPlaying, watchStartTime]);

  const logEvent = useCallback((type: string, time: number) => {
    recordEvent({ type: type as any, timestamp: time, realTime: Date.now(), movieId: trailer.id });
    setEvents(prev => [...prev, { type, time: Math.round(time) }]);
  }, [trailer.id]);

  const handlePlayPause = () => {
    if (!ytPlayerRef.current) return;
    if (isPlaying) {
      ytPlayerRef.current.pauseVideo();
      logEvent('pause', currentTime);
    } else {
      ytPlayerRef.current.playVideo();
      if (watchStartTime === 0) setWatchStartTime(Date.now());
      logEvent('play', currentTime);
    }
  };

  // Find which scene the current timestamp falls in
  const getSceneAtTime = useCallback((time: number): TrailerScene | null => {
    if (!trailer.scenes) return null;
    return trailer.scenes.find(s => time >= s.startTime && time <= s.endTime) || null;
  }, [trailer.scenes]);

  const handleRewind = (seconds: number = 10) => {
    if (!ytPlayerRef.current) return;
    const cur = ytPlayerRef.current.getCurrentTime();
    const newTime = Math.max(0, cur - seconds);
    ytPlayerRef.current.seekTo(newTime, true);
    logEvent('seek_backward', cur);

    // Detect which scene the user rewound at
    const scene = getSceneAtTime(cur);
    const rewindGenres = scene ? scene.genres : trailer.genres;
    const rewindMoods = scene ? scene.moods : trailer.tags;

    // Track this rewind position with detected genres
    const bucket = Math.round(cur);
    setRewindMarks(prev => {
      const existing = prev.find(m => Math.abs(m.timestamp - bucket) < 5);
      if (existing) {
        return prev.map(m => Math.abs(m.timestamp - bucket) < 5 
          ? { ...m, count: m.count + 1, detectedGenres: rewindGenres, detectedMoods: rewindMoods, sceneName: scene?.label }
          : m);
      }
      return [...prev, { 
        timestamp: bucket, label: `${fmt(bucket)}`, count: 1, 
        detectedGenres: rewindGenres, detectedMoods: rewindMoods, sceneName: scene?.label 
      }];
    });

    // Boost the SCENE-SPECIFIC genres, not just the trailer's overall genres
    updateGenrePreference(rewindGenres, 4);
    updateMoodPreference(rewindMoods, 3);
  };

  const handleReplay = () => {
    if (!ytPlayerRef.current) return;
    ytPlayerRef.current.seekTo(0, true);
    ytPlayerRef.current.playVideo();
    setReplayCount(prev => prev + 1);
    logEvent('replay', currentTime);
    updateGenrePreference(trailer.genres, 5);
    updateMoodPreference(trailer.tags, 3);
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ytPlayerRef.current || duration === 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const pct = (e.clientX - rect.left) / rect.width;
    const newTime = pct * duration;
    const oldTime = currentTime;
    ytPlayerRef.current.seekTo(newTime, true);
    logEvent(newTime > oldTime ? 'seek_forward' : 'seek_backward', oldTime);
  };

  const handleClose = () => {
    if (ytPlayerRef.current) {
      try { ytPlayerRef.current.pauseVideo(); } catch {}
    }
    const watchTime = watchStartTime > 0 ? Math.round((Date.now() - watchStartTime) / 1000) : 0;
    if (watchTime > 30) {
      updateGenrePreference(trailer.genres, 3);
      updateMoodPreference(trailer.tags, 2);
    }
    if (replayCount > 0) {
      updateGenrePreference(trailer.genres, replayCount * 2);
      updateMoodPreference(trailer.tags, replayCount);
    }
    // Extra boost for rewind marks — use SCENE-SPECIFIC genres
    if (rewindMarks.length > 0) {
      rewindMarks.forEach(mark => {
        const genres = mark.detectedGenres || trailer.genres;
        const moods = mark.detectedMoods || trailer.tags;
        updateGenrePreference(genres, mark.count * 2);
        updateMoodPreference(moods, mark.count);
      });
    }
    endSession(watchTime > 20);
    setShowRecommendations(true);
  };

  const fmt = (s: number) => `${Math.floor(s / 60)}:${Math.floor(s % 60).toString().padStart(2, '0')}`;

  const recommendedMoods = getRecommendedMoods();
  const recommendedGenres = getRecommendedGenres();
  const analytics = getAnalytics();
  const recommended = getRecommendedTrailers(recommendedMoods, recommendedGenres)
    .filter(t => t.id !== trailer.id)
    .slice(0, 6);

  const genreWeights = Object.entries(analytics.genrePreferences).sort(([,a], [,b]) => b - a);
  const maxWeight = genreWeights.length > 0 ? genreWeights[0][1] : 1;

  // === RECOMMENDATIONS VIEW ===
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
                {replayCount > 0 ? "You Loved It! 🔥" : rewindMarks.length > 0 ? "Caught Your Attention! ⏪" : "Great Watch! 🎬"}
              </h1>
              <p className="text-muted-foreground">
                Watched <span className="text-primary font-semibold">{trailer.movie}</span>{" "}
                ({trailer.genres.join(", ")}) for {watchDuration}s
                {replayCount > 0 && <span className="text-primary"> · Replayed {replayCount}x</span>}
                {rewindMarks.length > 0 && <span className="text-primary"> · Rewound {rewindMarks.reduce((s,m) => s+m.count, 0)}x</span>}
              </p>
            </motion.div>
            <button onClick={onClose} className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center hover:bg-secondary">
              <X className="w-5 h-5 text-foreground" />
            </button>
          </div>

          {/* Rewind heatmap with scene detection */}
          {rewindMarks.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="mb-6 p-5 rounded-xl bg-card border border-primary/30"
            >
              <h3 className="font-display text-lg text-foreground mb-3 flex items-center gap-2">
                <Rewind className="w-5 h-5 text-primary" /> Smart Rewind Analysis — Scene-Level Detection
              </h3>
              <div className="relative h-8 bg-secondary rounded-full overflow-hidden mb-3">
                {rewindMarks.map((mark, i) => {
                  const isRomance = mark.detectedGenres?.includes("Romance");
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.2 + i * 0.1 }}
                      className="absolute top-0 h-full"
                      style={{ left: `${(mark.timestamp / (duration || 1)) * 100}%`, width: `${Math.max(2, mark.count * 3)}%` }}
                    >
                      <div className={`h-full rounded-full ${
                        isRomance ? 'bg-pink-500' : mark.count > 2 ? 'bg-primary' : 'bg-primary/60'
                      }`} />
                    </motion.div>
                  );
                })}
              </div>
              <div className="flex gap-3 flex-wrap">
                {rewindMarks.sort((a,b) => b.count - a.count).map((mark, i) => {
                  const isRomance = mark.detectedGenres?.includes("Romance");
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 + i * 0.05 }}
                      className={`px-3 py-2 rounded-lg border ${
                        isRomance 
                          ? 'bg-pink-500/10 border-pink-500/30' 
                          : 'bg-primary/10 border-primary/20'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 mb-1">
                        {isRomance && <Heart className="w-3 h-3 text-pink-400" />}
                        <p className={`text-xs font-mono ${isRomance ? 'text-pink-400' : 'text-primary'}`}>{mark.label}</p>
                      </div>
                      {mark.sceneName && (
                        <p className="text-[10px] text-foreground font-medium mb-0.5">"{mark.sceneName}"</p>
                      )}
                      <p className="text-[10px] text-muted-foreground">
                        Rewound {mark.count}x → {mark.detectedGenres?.join(", ") || trailer.genres.join(", ")} boosted
                      </p>
                    </motion.div>
                  );
                })}
              </div>
              {(() => {
                // Calculate total boosts by genre from rewinds
                const genreBoosts: Record<string, number> = {};
                rewindMarks.forEach(mark => {
                  const genres = mark.detectedGenres || trailer.genres;
                  genres.forEach(g => {
                    genreBoosts[g] = (genreBoosts[g] || 0) + (mark.count * 4);
                  });
                });
                const sortedBoosts = Object.entries(genreBoosts).sort(([,a], [,b]) => b - a);
                const topGenre = sortedBoosts[0]?.[0];
                return (
                  <p className="text-xs text-muted-foreground mt-3">
                    ⏪ Your rewinds boosted: {sortedBoosts.map(([g, boost]) => (
                      <span key={g} className={`${g === 'Romance' ? 'text-pink-400' : 'text-primary'} font-semibold`}>
                        {g} +{boost}{" "}
                      </span>
                    ))}
                    {topGenre === 'Romance' && <span className="text-pink-400">💕 You really love the romance!</span>}
                  </p>
                );
              })()}
            </motion.div>
          )}

          {/* Genre + Mood visualization */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-8 grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            {/* Genre bar chart */}
            <div className="p-5 rounded-xl bg-card border border-border">
              <h3 className="font-display text-lg text-foreground mb-3 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-primary" /> Genre Preferences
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
                          trailer.genres.includes(genre) ? "bg-primary" : "bg-primary/50"
                        }`}
                      />
                    </div>
                    <span className="text-xs font-mono text-primary w-8">{weight}</span>
                  </motion.div>
                ))}
              </div>
              <p className="text-xs text-muted-foreground mt-3">
                {rewindMarks.length > 0 
                  ? <>⏪ {rewindMarks.reduce((s,m) => s+m.count, 0)} rewinds → <span className="text-primary font-semibold">{trailer.genres.join(", ")}</span> massively boosted</>
                  : <>↑ <span className="text-primary">{trailer.genres.join(", ")}</span> boosted from watching "{trailer.movie}"</>
                }
              </p>
            </div>

            {/* Mood cloud + event log */}
            <div className="p-5 rounded-xl bg-card border border-border">
              <h3 className="font-display text-lg text-foreground mb-3 flex items-center gap-2">
                <ThumbsUp className="w-5 h-5 text-primary" /> Mood Profile
              </h3>
              <div className="flex gap-2 flex-wrap mb-4">
                {recommendedMoods.map((mood, i) => {
                  const moodWeight = analytics.moodPreferences[mood] || 0;
                  const isFromThis = trailer.tags.includes(mood);
                  return (
                    <motion.span
                      key={mood}
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.2 + i * 0.06 }}
                      className={`px-3 py-1.5 rounded-full text-sm border ${
                        isFromThis
                          ? "bg-primary/20 text-primary border-primary/40 font-semibold"
                          : "bg-primary/10 text-primary/70 border-primary/20"
                      }`}
                    >
                      {mood} ({moodWeight})
                    </motion.span>
                  );
                })}
              </div>
              {events.length > 0 && (
                <div className="pt-3 border-t border-border">
                  <p className="text-[10px] text-primary font-semibold uppercase mb-1">Session Events</p>
                  <div className="space-y-0.5 max-h-[100px] overflow-y-auto" style={{ scrollbarWidth: "none" }}>
                    {events.map((ev, i) => (
                      <p key={i} className="text-[10px] text-muted-foreground">
                        <span className={`${ev.type === 'seek_backward' || ev.type === 'replay' ? 'text-yellow-400' : 'text-primary'}`}>{ev.type}</span> at {fmt(ev.time)}
                      </p>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>

          {/* Explainer */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-6 p-4 rounded-xl bg-primary/5 border border-primary/20"
          >
            <h3 className="font-display text-base text-foreground flex items-center gap-2 mb-1">
              <TrendingUp className="w-4 h-4 text-primary" /> How Your Behavior Shapes Recommendations
            </h3>
            <p className="text-xs text-muted-foreground">
              <strong>Watch = +2/genre.</strong>{" "}
              <strong>Watch &gt;30s = +3 extra.</strong>{" "}
              <strong>⏪ Rewind = +3/genre per rewind.</strong>{" "}
              <strong>🔄 Full replay = +5/genre.</strong>{" "}
              Rewind at an action scene? We know you love action. Multiple rewinds = massive genre boost.
            </p>
          </motion.div>

          {/* Recommended trailers */}
          {recommended.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
            >
              <h2 className="font-display text-2xl text-foreground mb-4 flex items-center gap-2">
                <SkipForward className="w-5 h-5 text-primary" /> Watch Next — Personalized
              </h2>
              <p className="text-xs text-muted-foreground mb-4">
                Based on your events: watched {watchDuration}s
                {replayCount > 0 && ` · replayed ${replayCount}x (+${replayCount * 5}/genre)`}
                {rewindMarks.length > 0 && ` · rewound ${rewindMarks.reduce((s,m) => s+m.count, 0)}x (+${rewindMarks.reduce((s,m) => s+m.count, 0) * 3}/genre)`}
                {watchDuration > 30 && " · 30s+ watch bonus (+3/genre)"}
              </p>
               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {recommended.map((t, i) => {
                  // Use actual accumulated weights for display
                  let score = 0;
                  const reasons: string[] = [];
                  const genreW = analytics.genrePreferences || {};
                  const moodW = analytics.moodPreferences || {};
                  t.genres.forEach(g => { 
                    const w = genreW[g] || 0;
                    score += w;
                    if (w > 5) reasons.push(`${g} (+${w})`);
                  });
                  t.tags.forEach(tag => { 
                    const w = moodW[tag] || 0;
                    score += Math.floor(w * 0.7);
                  });
                  const topReasons = reasons.length > 0 
                    ? `Because you love ${reasons.slice(0, 3).join(", ")}` 
                    : recommendedGenres.length > 0 ? `Matches your ${recommendedGenres[0]} preference` : "";
                  return (
                    <motion.div
                      key={t.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 + i * 0.05 }}
                      onClick={() => { setShowRecommendations(false); onPlayAnother(t); }}
                      className="group cursor-pointer rounded-xl overflow-hidden bg-card border border-border hover:border-primary/40 transition-all relative"
                    >
                      <div className="absolute top-2 right-2 z-10 bg-primary text-primary-foreground text-[10px] font-bold px-2 py-0.5 rounded-full">
                        Match: {score}
                      </div>
                      <div className="relative aspect-video overflow-hidden">
                        <img
                          src={`https://img.youtube.com/vi/${t.youtubeId}/hqdefault.jpg`}
                          alt={t.movie}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                          <Play className="w-10 h-10 text-white/80" />
                        </div>
                        <div className="absolute top-2 left-2 bg-black/60 text-[10px] text-white/80 px-2 py-0.5 rounded-full">{t.origin}</div>
                      </div>
                      <div className="p-3">
                        <h3 className="text-sm font-semibold text-foreground">{t.movie}</h3>
                        <p className="text-[10px] text-muted-foreground line-clamp-1 mb-1">{t.description}</p>
                        {topReasons && (
                          <p className="text-[10px] text-primary mb-1.5 flex items-center gap-1">
                            <TrendingUp className="w-3 h-3" /> {topReasons}
                          </p>
                        )}
                        <div className="flex gap-1">
                          {t.genres.map(g => (
                            <span key={g} className={`text-[10px] px-2 py-0.5 rounded-full ${
                              recommendedGenres.includes(g) ? "bg-primary/30 text-primary border border-primary/40 font-semibold" :
                              g === "Action" ? "bg-red-500/20 text-red-400" :
                              g === "Comedy" ? "bg-yellow-500/20 text-yellow-400" :
                              g === "Romance" ? "bg-pink-500/20 text-pink-400" :
                              "bg-primary/20 text-primary"
                            }`}>{g}</span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>
    );
  }

  // === PLAYER VIEW ===
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black flex flex-col"
    >
      {/* Top bar */}
      <div className="flex items-center justify-between p-4 z-20 relative">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl text-white">{trailer.movie}</h2>
          <p className="text-white/40 text-xs sm:text-sm">
            {trailer.genres.join(" · ")} · {trailer.origin} · {trailer.duration}
            {watchDuration > 0 && <span className="text-primary ml-2">⏱ {watchDuration}s</span>}
            {replayCount > 0 && <span className="text-primary ml-2">🔄 {replayCount}x</span>}
            {rewindMarks.length > 0 && <span className="text-yellow-400 ml-2">⏪ {rewindMarks.reduce((s,m)=>s+m.count,0)}x rewound</span>}
          </p>
        </div>
        <button onClick={handleClose} className="px-4 py-2 rounded-lg bg-primary/80 text-primary-foreground text-sm hover:bg-primary transition-colors font-semibold">
          Done → Recommendations
        </button>
      </div>

      {/* YouTube Player */}
      <div className="flex-1 flex items-center justify-center px-4 pb-24" ref={playerContainerRef}>
        <div className="w-full max-w-5xl aspect-video rounded-xl overflow-hidden cinema-glow relative bg-black">
          <div id="yt-player-container" className="w-full h-full" />
          {!playerReady && (
            <div className="absolute inset-0 flex items-center justify-center bg-black">
              <div className="text-center">
                <div className="w-12 h-12 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-3" />
                <p className="text-white/60 text-sm">Loading trailer...</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Custom controls overlay */}
      <div className="absolute bottom-0 left-0 right-0 z-20 p-6 space-y-3 bg-gradient-to-t from-black via-black/70 to-transparent">
        {/* Progress bar with rewind marks */}
        <div className="relative h-2 bg-white/20 rounded-full cursor-pointer group" onClick={handleSeek}>
          <div className="h-full bg-primary rounded-full transition-all relative" style={{ width: duration > 0 ? `${(currentTime / duration) * 100}%` : '0%' }}>
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity cinema-glow" />
          </div>
          {/* Rewind marks on progress bar */}
          {rewindMarks.map((mark, i) => (
            <div
              key={i}
              className="absolute top-1/2 -translate-y-1/2 w-1.5 h-4 rounded-full bg-yellow-400"
              style={{ left: `${(mark.timestamp / (duration || 1)) * 100}%` }}
              title={`Rewound at ${mark.label} (${mark.count}x)`}
            />
          ))}
        </div>

        <div className="flex items-center justify-between">
          <span className="text-white/70 text-sm font-mono">{fmt(currentTime)} / {fmt(duration)}</span>

          <div className="flex items-center gap-3">
            {/* Rewind -10s */}
            <button
              onClick={() => handleRewind(10)}
              className="text-yellow-400 hover:text-yellow-300 transition-colors flex items-center gap-1 bg-yellow-400/10 px-3 py-1.5 rounded-lg border border-yellow-400/20 hover:border-yellow-400/40"
              title="Rewind 10s (boosts this genre!)"
            >
              <Rewind className="w-4 h-4" />
              <span className="text-xs font-semibold">-10s</span>
            </button>

            {/* Rewind -30s */}
            <button
              onClick={() => handleRewind(30)}
              className="text-yellow-400 hover:text-yellow-300 transition-colors flex items-center gap-1 bg-yellow-400/10 px-2 py-1.5 rounded-lg border border-yellow-400/20 hover:border-yellow-400/40"
              title="Rewind 30s"
            >
              <Rewind className="w-4 h-4" />
              <span className="text-xs font-semibold">-30s</span>
            </button>

            {/* Play/Pause */}
            <button onClick={handlePlayPause} className="w-14 h-14 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center hover:bg-primary/30 transition-colors">
              {isPlaying ? <Pause className="w-7 h-7 text-primary" /> : <Play className="w-7 h-7 text-primary ml-0.5" />}
            </button>

            {/* Replay from start */}
            <button
              onClick={handleReplay}
              className="text-primary hover:text-primary/80 transition-colors flex items-center gap-1 bg-primary/10 px-3 py-1.5 rounded-lg border border-primary/20 hover:border-primary/40"
              title="Replay from start (big genre boost!)"
            >
              <RotateCcw className="w-4 h-4" />
              <span className="text-xs font-semibold">Replay</span>
            </button>
          </div>

          <div className="text-right min-w-[140px]">
            {rewindMarks.length > 0 && (() => {
              const lastMark = rewindMarks[rewindMarks.length - 1];
              const isRomance = lastMark?.detectedGenres?.includes("Romance");
              return (
                <p className={`text-[10px] font-semibold ${isRomance ? 'text-pink-400' : 'text-yellow-400'}`}>
                  ⏪ {rewindMarks.reduce((s,m)=>s+m.count,0)} rewinds
                  {lastMark?.sceneName && <> · "{lastMark.sceneName}"</>}
                  {lastMark?.detectedGenres && <> → {lastMark.detectedGenres.join("+")} boosted</>}
                </p>
              );
            })()}
            {replayCount > 0 && (
              <p className="text-[10px] text-primary font-semibold">🔄 {replayCount}x replayed → +{replayCount * 5}/genre</p>
            )}
          </div>
        </div>
      </div>

      {/* Live tracking panel */}
      {(isPlaying || watchDuration > 0) && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-20 right-4 z-20"
        >
          <div className="bg-black/80 backdrop-blur-sm rounded-lg p-3 border border-primary/30 min-w-[180px]">
            <p className="text-[10px] text-primary font-semibold uppercase mb-1 flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" /> Live Tracking
            </p>
            {(() => {
              const currentScene = getSceneAtTime(currentTime);
              return currentScene ? (
                <div className="mb-1.5 px-2 py-1 rounded bg-primary/10 border border-primary/20">
                  <p className="text-[10px] text-muted-foreground">Current Scene:</p>
                  <p className="text-xs text-foreground font-medium">{currentScene.label}</p>
                  <p className="text-[10px] text-primary">{currentScene.genres.join(", ")}</p>
                </div>
              ) : null;
            })()}
            <p className="text-xs text-white/70">Genres: <span className="text-primary">{trailer.genres.join(", ")}</span></p>
            <p className="text-xs text-white/70">Watch: <span className="text-primary">{watchDuration}s</span></p>
            <p className="text-xs text-white/70">Rewinds: <span className="text-yellow-400">{rewindMarks.reduce((s,m)=>s+m.count,0)}</span></p>
            <p className="text-xs text-white/70">Replays: <span className="text-primary">{replayCount}</span></p>
            {rewindMarks.length > 0 && (() => {
              const romanceRewinds = rewindMarks.filter(m => m.detectedGenres?.includes("Romance"));
              return romanceRewinds.length > 0 ? (
                <p className="text-[10px] text-pink-400 mt-1 font-semibold">
                  💕 {romanceRewinds.reduce((s,m)=>s+m.count,0)}x Romance rewinds detected!
                </p>
              ) : null;
            })()}
            <p className="text-[10px] text-white/40 mt-1">
              {rewindMarks.length > 0 ? "⏪ Scene-level genre detection active!" :
               watchDuration > 30 ? "✓ Deep engagement!" :
               watchDuration > 10 ? "Tracking..." : "Start watching…"}
            </p>
          </div>
        </motion.div>
      )}

      {/* Event log */}
      {events.length > 0 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute top-20 left-4 z-20 max-w-[180px]">
          <div className="bg-black/70 backdrop-blur-sm rounded-lg p-2 border border-border">
            <p className="text-[10px] text-primary font-semibold uppercase mb-1">Event Log</p>
            <div className="space-y-0.5 max-h-[140px] overflow-y-auto" style={{ scrollbarWidth: "none" }}>
              {events.slice(-10).map((ev, i) => (
                <p key={i} className="text-[10px] text-white/50">
                  <span className={`${ev.type.includes('backward') || ev.type === 'replay' ? 'text-yellow-400' : 'text-primary'}`}>{ev.type}</span> at {fmt(ev.time)}
                </p>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default TrailerPlayer;

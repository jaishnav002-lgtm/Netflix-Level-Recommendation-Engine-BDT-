// Playback Analytics Engine - tracks user viewing behavior

export interface PlaybackEvent {
  type: 'play' | 'pause' | 'seek_forward' | 'seek_backward' | 'replay' | 'complete';
  timestamp: number; // position in video (seconds)
  realTime: number; // when event occurred (Date.now())
  movieId: string;
  sceneId?: string;
}

export interface WatchSession {
  movieId: string;
  startTime: number;
  endTime?: number;
  events: PlaybackEvent[];
  totalWatchTime: number; // seconds
  completed: boolean;
}

export interface ViewingAnalytics {
  sessions: WatchSession[];
  moodPreferences: Record<string, number>; // mood -> weight
  genrePreferences: Record<string, number>;
  avgIntensityPreference: number;
  mostReplayedTimestamps: { movieId: string; timestamp: number; count: number }[];
  mostSkippedTimestamps: { movieId: string; timestamp: number; count: number }[];
}

const STORAGE_KEY = 'cineflex_analytics';
const SESSIONS_KEY = 'cineflex_sessions';

export function getAnalytics(): ViewingAnalytics {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) return JSON.parse(stored);
  return {
    sessions: [],
    moodPreferences: {},
    genrePreferences: {},
    avgIntensityPreference: 5,
    mostReplayedTimestamps: [],
    mostSkippedTimestamps: [],
  };
}

function saveAnalytics(data: ViewingAnalytics) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function getCurrentSession(): WatchSession | null {
  const stored = localStorage.getItem(SESSIONS_KEY);
  if (stored) return JSON.parse(stored);
  return null;
}

export function startSession(movieId: string): WatchSession {
  const session: WatchSession = {
    movieId,
    startTime: Date.now(),
    events: [],
    totalWatchTime: 0,
    completed: false,
  };
  localStorage.setItem(SESSIONS_KEY, JSON.stringify(session));
  return session;
}

export function recordEvent(event: PlaybackEvent) {
  const session = getCurrentSession();
  if (!session) return;
  session.events.push(event);
  localStorage.setItem(SESSIONS_KEY, JSON.stringify(session));
}

export function endSession(completed: boolean = false) {
  const session = getCurrentSession();
  if (!session) return null;
  
  session.endTime = Date.now();
  session.completed = completed;
  session.totalWatchTime = Math.round((session.endTime - session.startTime) / 1000);

  const analytics = getAnalytics();
  analytics.sessions.push(session);

  // Analyze replay patterns
  const replayEvents = session.events.filter(e => e.type === 'replay');
  replayEvents.forEach(e => {
    const bucket = Math.floor(e.timestamp / 30) * 30; // 30-sec buckets
    const existing = analytics.mostReplayedTimestamps.find(
      r => r.movieId === session.movieId && r.timestamp === bucket
    );
    if (existing) existing.count++;
    else analytics.mostReplayedTimestamps.push({ movieId: session.movieId, timestamp: bucket, count: 1 });
  });

  // Analyze skip/forward patterns
  const skipEvents = session.events.filter(e => e.type === 'seek_forward');
  skipEvents.forEach(e => {
    const bucket = Math.floor(e.timestamp / 30) * 30;
    const existing = analytics.mostSkippedTimestamps.find(
      r => r.movieId === session.movieId && r.timestamp === bucket
    );
    if (existing) existing.count++;
    else analytics.mostSkippedTimestamps.push({ movieId: session.movieId, timestamp: bucket, count: 1 });
  });

  // Sort by count
  analytics.mostReplayedTimestamps.sort((a, b) => b.count - a.count);
  analytics.mostSkippedTimestamps.sort((a, b) => b.count - a.count);

  saveAnalytics(analytics);
  localStorage.removeItem(SESSIONS_KEY);
  return session;
}

export function updateMoodPreference(moods: string[], weight: number = 1) {
  const analytics = getAnalytics();
  moods.forEach(mood => {
    analytics.moodPreferences[mood] = (analytics.moodPreferences[mood] || 0) + weight;
  });
  saveAnalytics(analytics);
}

export function updateGenrePreference(genres: string[], weight: number = 1) {
  const analytics = getAnalytics();
  genres.forEach(genre => {
    analytics.genrePreferences[genre] = (analytics.genrePreferences[genre] || 0) + weight;
  });
  saveAnalytics(analytics);
}

export function getRecommendedMoods(): string[] {
  const analytics = getAnalytics();
  const sorted = Object.entries(analytics.moodPreferences)
    .sort(([, a], [, b]) => b - a);
  return sorted.slice(0, 5).map(([mood]) => mood);
}

export function getRecommendedGenres(): string[] {
  const analytics = getAnalytics();
  const sorted = Object.entries(analytics.genrePreferences)
    .sort(([, a], [, b]) => b - a);
  return sorted.slice(0, 3).map(([genre]) => genre);
}

export function getSessionStats() {
  const analytics = getAnalytics();
  const totalSessions = analytics.sessions.length;
  const totalWatchTime = analytics.sessions.reduce((sum, s) => sum + s.totalWatchTime, 0);
  const completedMovies = analytics.sessions.filter(s => s.completed).length;
  const totalEvents = analytics.sessions.reduce((sum, s) => sum + s.events.length, 0);
  const replayCount = analytics.sessions.reduce(
    (sum, s) => sum + s.events.filter(e => e.type === 'replay').length, 0
  );
  const skipCount = analytics.sessions.reduce(
    (sum, s) => sum + s.events.filter(e => e.type === 'seek_forward').length, 0
  );

  return {
    totalSessions,
    totalWatchTime,
    completedMovies,
    totalEvents,
    replayCount,
    skipCount,
    topReplayed: analytics.mostReplayedTimestamps.slice(0, 5),
    topSkipped: analytics.mostSkippedTimestamps.slice(0, 5),
    moodPreferences: analytics.moodPreferences,
    genrePreferences: analytics.genrePreferences,
  };
}

export function formatTime(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);
  if (h > 0) return `${h}h ${m}m ${s}s`;
  if (m > 0) return `${m}m ${s}s`;
  return `${s}s`;
}

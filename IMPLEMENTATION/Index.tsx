import { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import MovieCarousel from "@/components/MovieCarousel";
import SceneCarousel from "@/components/SceneCarousel";
import ShortFilmCard from "@/components/ShortFilmCard";
import ShortFilmPlayer from "@/components/ShortFilmPlayer";
import { movies, sceneCategories, getScenesByMood, shortFilms, getRecommendedShorts, ShortFilm } from "@/data/mockData";
import { getRecommendedMoods, getRecommendedGenres } from "@/lib/analytics";
import { Sparkles, Film } from "lucide-react";
import { Link } from "react-router-dom";

const Index = () => {
  const [playingFilm, setPlayingFilm] = useState<ShortFilm | null>(null);

  const recommendedMoods = getRecommendedMoods();
  const recommendedGenres = getRecommendedGenres();
  const hasPreferences = recommendedMoods.length > 0 || recommendedGenres.length > 0;
  const personalizedShorts = hasPreferences
    ? getRecommendedShorts(recommendedMoods, recommendedGenres).slice(0, 4)
    : shortFilms.slice(0, 4);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />

      {playingFilm && (
        <ShortFilmPlayer
          film={playingFilm}
          onClose={() => setPlayingFilm(null)}
          onPlayAnother={(f) => setPlayingFilm(f)}
        />
      )}

      <div className="space-y-4 pb-20 -mt-10 relative z-10">
        <MovieCarousel title="Trending Now" movies={movies} />

        {/* Short Films Section */}
        <section className="py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-2xl sm:text-3xl text-foreground flex items-center gap-2">
                {hasPreferences ? (
                  <><Sparkles className="w-5 h-5 text-primary" /> Shorts For You</>
                ) : (
                  <><Film className="w-5 h-5 text-primary" /> Short Films</>
                )}
              </h2>
              <Link to="/shorts" className="text-sm text-primary hover:text-primary/80 transition-colors">
                View All →
              </Link>
            </div>
            {hasPreferences && (
              <p className="text-xs text-muted-foreground mb-4">
                Personalized based on your viewing behavior
              </p>
            )}
            <div className="flex gap-4 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
              {personalizedShorts.map((sf, i) => (
                <ShortFilmCard key={sf.id} film={sf} index={i} onPlay={setPlayingFilm} />
              ))}
            </div>
          </div>
        </section>

        {sceneCategories.map(cat => {
          const scenes = getScenesByMood(cat.moods);
          if (scenes.length === 0) return null;
          return (
            <SceneCarousel
              key={cat.name}
              title={cat.name}
              scenes={scenes}
              showSimilar
            />
          );
        })}

        <MovieCarousel title="New Releases" movies={[...movies].reverse()} />
      </div>
    </div>
  );
};

export default Index;

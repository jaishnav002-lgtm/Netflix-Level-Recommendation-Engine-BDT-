import { motion } from "framer-motion";
import { Play, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { movies } from "@/data/mockData";
import { useNavigate } from "react-router-dom";

const HeroSection = () => {
  const navigate = useNavigate();
  const featured = movies[0];

  return (
    <div className="relative h-[85vh] min-h-[600px] overflow-hidden">
      <img
        src={featured.backdrop}
        alt={featured.title}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 cinema-gradient" />
      <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/60 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-semibold border border-primary/30 uppercase tracking-wider">
              #1 Trending
            </span>
            <span className="flex items-center gap-1 text-sm text-muted-foreground">
              <Star className="w-4 h-4 text-primary fill-primary" />
              {featured.rating}
            </span>
          </div>

          <h1 className="font-display text-6xl sm:text-8xl text-foreground leading-[0.9] mb-4">
            {featured.title.toUpperCase()}
          </h1>

          <div className="flex items-center gap-3 text-sm text-muted-foreground mb-4">
            <span>{featured.year}</span>
            <span className="w-1 h-1 rounded-full bg-muted-foreground" />
            <span>{featured.duration}</span>
            <span className="w-1 h-1 rounded-full bg-muted-foreground" />
            <span>{featured.genre.join(" · ")}</span>
          </div>

          <p className="text-foreground/60 text-base sm:text-lg mb-8 leading-relaxed max-w-lg">
            {featured.description}
          </p>

          <div className="flex gap-4">
            <Button
              onClick={() => navigate(`/movie/${featured.id}`)}
              className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2 px-8 h-12 text-base font-semibold cinema-glow"
            >
              <Play className="w-5 h-5" /> Watch Trailer
            </Button>
            <Button
              onClick={() => navigate(`/movie/${featured.id}`)}
              variant="outline"
              className="border-border text-foreground/70 hover:bg-secondary h-12 px-6"
            >
              More Info
            </Button>
          </div>

          {/* Cast preview */}
          <div className="mt-8 flex items-center gap-3">
            <span className="text-xs text-muted-foreground uppercase tracking-wider">Starring</span>
            <div className="flex -space-x-2">
              {featured.cast.slice(0, 4).map((member) => (
                <img
                  key={member.name}
                  src={member.photo}
                  alt={member.name}
                  className="w-8 h-8 rounded-full border-2 border-background object-cover"
                  title={member.name}
                />
              ))}
            </div>
            <span className="text-xs text-muted-foreground">
              {featured.cast.slice(0, 3).map(c => c.name).join(", ")}
            </span>
          </div>
        </motion.div>
      </div>

      {/* Bottom row of posters */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-6">
          <div className="flex gap-3 overflow-hidden">
            {movies.slice(1, 8).map((movie, i) => (
              <motion.div
                key={movie.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                onClick={() => navigate(`/movie/${movie.id}`)}
                className="flex-shrink-0 w-[100px] sm:w-[120px] cursor-pointer cinema-card-hover"
              >
                <img
                  src={movie.poster}
                  alt={movie.title}
                  className="w-full aspect-[2/3] object-cover rounded-lg border border-border/50"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;

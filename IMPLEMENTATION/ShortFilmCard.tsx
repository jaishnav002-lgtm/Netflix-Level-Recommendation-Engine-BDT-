import { motion } from "framer-motion";
import { Play, Star, Clock } from "lucide-react";
import { ShortFilm } from "@/data/mockData";

interface ShortFilmCardProps {
  film: ShortFilm;
  index?: number;
  onPlay: (film: ShortFilm) => void;
}

const genreColors: Record<string, string> = {
  Action: "bg-red-500/20 text-red-400 border-red-500/30",
  Comedy: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  Romance: "bg-pink-500/20 text-pink-400 border-pink-500/30",
};

const ShortFilmCard = ({ film, index = 0, onPlay }: ShortFilmCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.35 }}
      className="flex-shrink-0 w-[280px] sm:w-[320px] group cursor-pointer"
      onClick={() => onPlay(film)}
    >
      <div className="relative rounded-xl overflow-hidden cinema-card-hover">
        <div className="aspect-video relative">
          <img src={film.thumbnail} alt={film.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
          
          {/* Play overlay */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="w-14 h-14 rounded-full bg-primary/90 flex items-center justify-center cinema-glow backdrop-blur-sm">
              <Play className="w-6 h-6 text-primary-foreground ml-0.5" />
            </div>
          </div>

          {/* Genre badge */}
          <div className="absolute top-3 left-3">
            <span className={`text-[10px] font-bold uppercase px-2.5 py-1 rounded-full border ${genreColors[film.genre] || "bg-primary/20 text-primary border-primary/30"}`}>
              {film.genre}
            </span>
          </div>

          {/* Duration */}
          <div className="absolute top-3 right-3">
            <span className="text-[10px] px-2 py-1 rounded-full bg-black/60 text-white/80 flex items-center gap-1">
              <Clock className="w-3 h-3" /> {film.duration}
            </span>
          </div>

          {/* Title */}
          <div className="absolute bottom-3 left-3 right-3">
            <h4 className="font-display text-lg text-foreground leading-tight">{film.title}</h4>
            <div className="flex items-center gap-2 mt-1">
              <span className="flex items-center gap-1 text-xs text-primary">
                <Star className="w-3 h-3 fill-primary" /> {film.rating}
              </span>
              <span className="text-xs text-muted-foreground">{film.year}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-2 px-1">
        <p className="text-xs text-muted-foreground line-clamp-2">{film.description}</p>
        <div className="flex gap-1.5 mt-2 flex-wrap">
          {film.tags.slice(0, 3).map(t => (
            <span key={t} className="text-[10px] px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground">
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default ShortFilmCard;

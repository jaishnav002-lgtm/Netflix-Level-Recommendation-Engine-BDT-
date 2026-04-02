import { motion } from "framer-motion";
import { Star, Play } from "lucide-react";
import { Movie } from "@/data/mockData";
import { useNavigate } from "react-router-dom";

interface MovieCardProps {
  movie: Movie;
  index?: number;
}

const MovieCard = ({ movie, index = 0 }: MovieCardProps) => {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.35 }}
      className="flex-shrink-0 w-[160px] sm:w-[180px] cursor-pointer group"
      onClick={() => navigate(`/movie/${movie.id}`)}
    >
      <div className="relative rounded-lg overflow-hidden cinema-card-hover">
        <img
          src={movie.poster}
          alt={movie.title}
          className="w-full aspect-[2/3] object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="w-12 h-12 rounded-full bg-primary/90 flex items-center justify-center cinema-glow">
            <Play className="w-5 h-5 text-primary-foreground ml-0.5" />
          </div>
        </div>
        <div className="absolute bottom-2 left-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="flex items-center gap-1">
            <Star className="w-3 h-3 text-primary fill-primary" />
            <span className="text-xs text-white font-semibold">{movie.rating}</span>
          </div>
        </div>
      </div>
      <div className="mt-2 px-0.5">
        <h3 className="font-display text-sm text-foreground truncate">{movie.title}</h3>
        <p className="text-[11px] text-muted-foreground">{movie.year} · {movie.genre[0]}</p>
      </div>
    </motion.div>
  );
};

export default MovieCard;

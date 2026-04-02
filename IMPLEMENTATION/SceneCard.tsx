import { motion } from "framer-motion";
import { Play, Zap } from "lucide-react";
import { Scene, getMovieById, getSimilarScenes } from "@/data/mockData";
import { useState } from "react";

interface SceneCardProps {
  scene: Scene;
  index?: number;
  showSimilar?: boolean;
}

const SceneCard = ({ scene, index = 0, showSimilar = false }: SceneCardProps) => {
  const [expanded, setExpanded] = useState(false);
  const movie = getMovieById(scene.movieId);
  const similar = getSimilarScenes(scene);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.08, duration: 0.35 }}
      className="flex-shrink-0 w-[300px] sm:w-[340px]"
    >
      <div
        className="relative rounded-xl overflow-hidden cinema-card-hover cursor-pointer group"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="aspect-video relative">
          <img src={scene.thumbnail} alt={scene.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="w-12 h-12 rounded-full bg-primary/90 flex items-center justify-center cinema-glow">
              <Play className="w-5 h-5 text-primary-foreground ml-0.5" />
            </div>
          </div>
          <div className="absolute bottom-2 left-3 right-3">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs text-primary font-mono">{scene.timestamp}</span>
              <div className="flex items-center gap-1">
                <Zap className="w-3 h-3 text-primary" />
                <span className="text-[10px] text-foreground/60">{scene.intensity}/10</span>
              </div>
            </div>
            <h4 className="font-display text-lg text-foreground">{scene.title}</h4>
          </div>
        </div>
      </div>
      <div className="mt-2 px-1">
        <p className="text-xs text-muted-foreground line-clamp-2">{scene.description}</p>
        <div className="flex gap-1.5 mt-2 flex-wrap">
          {scene.mood.map(m => (
            <span key={m} className="text-[10px] px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground">
              {m}
            </span>
          ))}
        </div>
        {movie && (
          <p className="text-xs text-muted-foreground mt-1.5">
            From <span className="text-primary">{movie.title}</span>
          </p>
        )}
      </div>

      {showSimilar && expanded && similar.length > 0 && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="mt-3 pl-3 border-l-2 border-primary/30 space-y-2"
        >
          <p className="text-xs text-primary font-semibold uppercase tracking-wider">Similar Scenes</p>
          {similar.slice(0, 3).map(s => {
            const sm = getMovieById(s.movieId);
            return (
              <div key={s.id} className="flex gap-2 items-center">
                <img src={s.thumbnail} alt={s.title} className="w-16 h-10 rounded object-cover" />
                <div>
                  <p className="text-xs font-medium text-foreground/80">{s.title}</p>
                  <p className="text-[10px] text-muted-foreground">{sm?.title}</p>
                </div>
              </div>
            );
          })}
        </motion.div>
      )}
    </motion.div>
  );
};

export default SceneCard;

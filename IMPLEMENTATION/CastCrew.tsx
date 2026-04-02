import { motion } from "framer-motion";
import { User } from "lucide-react";

export interface CastMember {
  name: string;
  role: string;
  character?: string;
  photo: string;
}

interface CastCrewProps {
  cast: CastMember[];
  crew: CastMember[];
}

const CastCrew = ({ cast, crew }: CastCrewProps) => {
  return (
    <div className="space-y-8">
      {/* Cast */}
      <div>
        <h3 className="font-display text-2xl text-foreground mb-4">Cast</h3>
        <div className="flex gap-4 overflow-x-auto pb-2" style={{ scrollbarWidth: "none" }}>
          {cast.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex-shrink-0 w-[140px] text-center group"
            >
              <div className="w-[120px] h-[120px] mx-auto rounded-full overflow-hidden border-2 border-border group-hover:border-primary/50 transition-colors mb-3">
                <img src={member.photo} alt={member.name} className="w-full h-full object-cover" />
              </div>
              <p className="text-sm font-medium text-foreground truncate">{member.name}</p>
              <p className="text-xs text-primary truncate">{member.character}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Crew */}
      <div>
        <h3 className="font-display text-2xl text-foreground mb-4">Crew</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {crew.map((member, i) => (
            <motion.div
              key={member.name + member.role}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.05 }}
              className="bg-card border border-border rounded-lg p-3 flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                <User className="w-4 h-4 text-muted-foreground" />
              </div>
              <div className="min-w-0">
                <p className="text-sm text-foreground truncate">{member.name}</p>
                <p className="text-xs text-muted-foreground truncate">{member.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CastCrew;

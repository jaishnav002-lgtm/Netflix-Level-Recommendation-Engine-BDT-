import { Link, useNavigate } from "react-router-dom";
import { Search, Bell, User } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  if (typeof window !== "undefined") {
    window.addEventListener("scroll", () => setScrolled(window.scrollY > 20));
  }

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-background/95 backdrop-blur-md border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2">
          <span className="font-display text-3xl tracking-wider text-gradient">CINEFLEX</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-sm text-foreground/70 hover:text-primary transition-colors">Home</Link>
          <Link to="/trailers" className="text-sm text-foreground/70 hover:text-primary transition-colors">Trailers</Link>
          <Link to="/scenes" className="text-sm text-foreground/70 hover:text-primary transition-colors">Scenes</Link>
          <Link to="/shorts" className="text-sm text-foreground/70 hover:text-primary transition-colors">Short Films</Link>
        </div>

        <div className="flex items-center gap-4">
          <button onClick={() => navigate("/search")} className="text-foreground/60 hover:text-primary transition-colors">
            <Search className="w-5 h-5" />
          </button>
          <button className="text-foreground/60 hover:text-primary transition-colors">
            <Bell className="w-5 h-5" />
          </button>
          <button
            onClick={() => navigate("/profile")}
            className="w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center hover:bg-primary/30 transition-colors"
          >
            <User className="w-4 h-4 text-primary" />
          </button>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;

import { useState } from "react";
import { Play, Pause, SkipBack, SkipForward, Volume2 } from "lucide-react";
import { Slider } from "../ui/slider";
import { motion } from "motion/react";

export function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(45);
  const [volume, setVolume] = useState(75);

  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ delay: 0.5, duration: 0.5 }}
      className="fixed bottom-0 left-0 right-0 z-40 bg-brand-card/95 backdrop-blur-md border-t border-brand-gold/30"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 py-3">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <div className="w-12 h-12 sm:w-14 sm:h-14 bg-brand-gold/20 rounded flex-shrink-0 overflow-hidden">
              <div className="w-full h-full bg-gradient-to-br from-brand-gold to-brand-gold-light" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-brand-cream text-sm sm:text-base font-medium truncate">
                The Name of Jesus (Oruko Jesu)
              </p>
              <p className="text-brand-muted text-xs sm:text-sm truncate">
                Sir T ft. Tope Alabi
              </p>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-4 flex-shrink-0">
            <button
              className="text-brand-cream hover:text-brand-gold transition-colors"
              aria-label="Previous track"
            >
              <SkipBack size={18} />
            </button>
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-10 h-10 rounded-full bg-brand-gold hover:bg-brand-gold-light transition-colors flex items-center justify-center text-brand-bg"
              aria-label={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? <Pause size={18} /> : <Play size={18} />}
            </button>
            <button
              className="text-brand-cream hover:text-brand-gold transition-colors"
              aria-label="Next track"
            >
              <SkipForward size={18} />
            </button>
          </div>

          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="sm:hidden w-10 h-10 rounded-full bg-brand-gold hover:bg-brand-gold-light transition-colors flex items-center justify-center text-brand-bg flex-shrink-0"
            aria-label={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? <Pause size={18} /> : <Play size={18} />}
          </button>

          <div className="hidden md:flex items-center gap-3 w-48 flex-shrink-0">
            <Volume2 size={18} className="text-brand-cream" />
            <Slider
              value={[volume]}
              onValueChange={(val) => setVolume(val[0])}
              max={100}
              step={1}
              className="flex-1"
            />
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-3 pb-3">
          <span className="text-brand-muted text-xs">2:15</span>
          <Slider
            value={[progress]}
            onValueChange={(val) => setProgress(val[0])}
            max={100}
            step={1}
            className="flex-1"
          />
          <span className="text-brand-muted text-xs">5:03</span>
        </div>
      </div>
    </motion.div>
  );
}

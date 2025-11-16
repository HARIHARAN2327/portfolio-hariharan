import { motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import { useThemeStore } from '@/store/themeStore';

export const ThemeToggle = () => {
  const { theme, toggleTheme } = useThemeStore();

  return (
    <motion.button
      onClick={toggleTheme}
      className="relative w-14 h-14 rounded-full glass-effect flex items-center justify-center overflow-hidden group"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      aria-label="Toggle theme"
    >
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-accent opacity-0 group-hover:opacity-20 transition-opacity"
        animate={{ rotate: 360 }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
      />
      
      <motion.div
        key={theme}
        initial={{ y: -30, opacity: 0, rotate: -180 }}
        animate={{ y: 0, opacity: 1, rotate: 0 }}
        exit={{ y: 30, opacity: 0, rotate: 180 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="relative z-10"
      >
        {theme === 'dark' ? (
          <Moon className="w-6 h-6 text-primary" />
        ) : (
          <Sun className="w-6 h-6 text-secondary" />
        )}
      </motion.div>
      
      <motion.div
        className="absolute inset-0 rounded-full border-2 border-primary opacity-0"
        animate={{ scale: [1, 1.2, 1], opacity: [0, 0.5, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
    </motion.button>
  );
};

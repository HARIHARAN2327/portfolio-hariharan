import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { Home, User, Briefcase, Code2, Link as LinkIcon } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';

const navItems = [
  { path: '/', label: 'Home', icon: Home },
  { path: '/about', label: 'About', icon: User },
  { path: '/projects', label: 'Projects', icon: Briefcase },
  { path: '/stats', label: 'Stats', icon: Code2 },
  { path: '/contact', label: 'Contact', icon: LinkIcon },
];

export const Navigation = () => {
  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
    >
      <div className="max-w-7xl mx-auto">
        <div className="glass-effect rounded-2xl px-4 md:px-6 py-3 flex flex-col md:flex-row md:items-center md:justify-between gap-3 md:gap-4">
          {/* Top row: logo + theme toggle */}
          <div className="flex items-center justify-between w-full">
            <motion.div
              className="text-xl md:text-2xl font-bold gradient-text"
              whileHover={{ scale: 1.05 }}
            >
              Portfolio
            </motion.div>

            <ThemeToggle />
          </div>

          {/* Second row: nav links (horizontal scroll on mobile if needed) */}
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-none w-full md:w-auto">
            {navItems.map((item, index) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `px-3 md:px-4 py-2 rounded-lg transition-all duration-300 flex items-center gap-2 whitespace-nowrap ${
                    isActive
                      ? 'bg-primary text-primary-foreground'
                      : 'hover:bg-muted'
                  }`
                }
              >
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-2"
                >
                  <item.icon className="w-4 h-4" />
                  <span className="text-xs md:text-sm font-medium">{item.label}</span>
                </motion.div>
              </NavLink>
            ))}
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

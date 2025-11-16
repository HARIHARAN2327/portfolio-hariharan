import React, { useState } from 'react';
import {
  motion,
  useMotionValue,
  useTransform,
  useSpring,
  AnimatePresence,
} from 'framer-motion';
import { ExternalLink, Github, Sparkles, MousePointer2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ParticlesBackground } from '@/components/ParticlesBackground';

type Project = {
  title: string;
  description: string;
  tech: string[];
  gradient: string;
  image: string;
};

export const projects: Project[] = [
  {
    title: 'E-Commerce Platform',
    description: 'Full-stack marketplace with real-time inventory & live payments.',
    tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    gradient: 'from-primary to-secondary',
    image:
      'https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=600&fit=crop',
  },
  {
    title: 'AI Chat Application',
    description: 'Real-time chat with AI copilots, analytics and custom tools.',
    tech: ['Next.js', 'OpenAI', 'WebSocket', 'PostgreSQL'],
    gradient: 'from-secondary to-accent',
    image:
      'https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=800&h=600&fit=crop',
  },
  {
    title: 'Portfolio Generator',
    description: 'No-code builder for dev portfolios with live themes.',
    tech: ['React', 'TypeScript', 'Tailwind', 'Framer Motion'],
    gradient: 'from-accent to-primary',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
  },
  {
    title: 'Task Management App',
    description: 'Collaborative tasks, files, and chat in one workspace.',
    tech: ['Vue.js', 'Firebase', 'Vuetify', 'PWA'],
    gradient: 'from-primary via-accent to-secondary',
    image:
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop',
  },
  {
    title: 'Fitness Tracker',
    description: 'Mobile-first fitness & nutrition tracking with insights.',
    tech: ['React Native', 'Express', 'MongoDB', 'Chart.js'],
    gradient: 'from-secondary via-primary to-accent',
    image:
      'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&h=600&fit=crop',
  },
  {
    title: 'Blog Platform',
    description: 'MDX-first publishing with SEO & draft flows.',
    tech: ['Next.js', 'Prisma', 'MySQL', 'MDX'],
    gradient: 'from-accent via-secondary to-primary',
    image:
      'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&h=600&fit=crop',
  },
];

// 3D Project Card
const ProjectCard: React.FC<{ project: Project; index: number }> = ({
  project,
  index,
}) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-40, 40], [12, -12]);
  const rotateY = useTransform(x, [-40, 40], [-14, 14]);

  const rotateXSpring = useSpring(rotateX, { stiffness: 220, damping: 22 });
  const rotateYSpring = useSpring(rotateY, { stiffness: 220, damping: 22 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    x.set(offsetX / 4);
    y.set(offsetY / 4);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 28, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 28, scale: 0.95 }}
      transition={{
        duration: 0.6,
        delay: 0.1 + index * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -8 }}
      className="relative group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/80 rounded-3xl"
      tabIndex={0}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Animated glow border halo */}
      <motion.div
        className="pointer-events-none absolute -inset-[1.5px] rounded-3xl bg-[conic-gradient(from_140deg_at_50%_50%,rgba(56,189,248,0.25),rgba(167,139,250,0.2),rgba(244,114,182,0.3),rgba(56,189,248,0.25))] opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500"
        aria-hidden="true"
      />

      <motion.div
        style={{
          rotateX: rotateXSpring,
          rotateY: rotateYSpring,
          transformStyle: 'preserve-3d',
        }}
        className="relative h-full rounded-3xl bg-card/80 border border-border/60 shadow-[0_24px_80px_rgba(0,0,0,0.75)] backdrop-blur-2xl overflow-hidden flex flex-col"
      >
        {/* Image Zone */}
        <div className="relative h-56 md:h-60 overflow-hidden">
          {/* Animated gradient overlay */}
          <motion.div
            initial={{ x: '-40%' }}
            animate={{ x: '40%' }}
            transition={{
              repeat: Infinity,
              repeatType: 'mirror',
              duration: 8,
              ease: 'linear',
            }}
            className={`pointer-events-none absolute inset-y-0 -left-1/3 w-2/3 bg-gradient-to-br ${project.gradient} opacity-20 mix-blend-screen`}
          />

          <motion.img
            src={project.image}
            alt={project.title}
            initial={{ scale: 1.06, y: 4 }}
            animate={{ scale: 1.02, y: 0 }}
            whileHover={{ scale: 1.12 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />

          {/* Optional mini 3D character / video preview on one card */}
          {index === 1 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="absolute bottom-3 right-3 w-24 h-24 md:w-28 md:h-28 rounded-2xl overflow-hidden border border-white/20 bg-black/60 backdrop-blur-md shadow-lg"
              style={{ transform: 'translateZ(30px)' }}
            >
              {/* Replace src with your 3D character / 3D animation video */}
              <video
                src="/videos/3d-character-demo.mp4"
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
              />
            </motion.div>
          )}

          {/* Floating corner label */}
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.25 + index * 0.05 }}
            className="absolute left-4 bottom-4 flex items-center gap-2 rounded-full bg-background/80 px-3 py-1 text-[11px] md:text-xs font-medium border border-white/10 backdrop-blur-md"
          >
            <span className="inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>{index === 0 ? 'Flagship Build' : 'Production Ready'}</span>
          </motion.div>
        </div>

        {/* Content */}
        <div
          className="p-6 md:p-7 flex-1 flex flex-col gap-4"
          style={{ transform: 'translateZ(22px)' }}
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-xl md:text-2xl font-semibold mb-1 tracking-tight group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="text-sm md:text-base text-muted-foreground">
                {project.description}
              </p>
            </div>

            {/* Small stacked metric chip */}
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.04 }}
              className="hidden md:flex flex-col items-end text-right text-[10px] leading-tight text-muted-foreground/80"
            >
              <span className="font-semibold text-xs text-primary">
                0{index + 1}
              </span>
              <span className="uppercase tracking-[0.14em]">Project</span>
            </motion.div>
          </div>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-2 mt-1">
            {project.tech.map((tech, i) => (
              <motion.span
                key={tech + i}
                whileHover={{ y: -2, scale: 1.04 }}
                transition={{ type: 'spring', stiffness: 400, damping: 22 }}
                className="px-3 py-1 rounded-full text-[11px] md:text-xs font-medium bg-primary/8 text-primary border border-primary/25 shadow-[0_0_0_1px_rgba(59,130,246,0.1)]"
              >
                {tech}
              </motion.span>
            ))}
          </div>

          {/* Animated status bar */}
          <div className="mt-1 flex items-center gap-2">
            <div className="flex-1 h-[3px] rounded-full bg-border overflow-hidden">
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: ['0%', '90%', '70%'] }}
                transition={{
                  duration: 4,
                  delay: 0.2 + index * 0.06,
                  repeat: Infinity,
                  repeatType: 'mirror',
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="h-full rounded-full bg-gradient-to-r from-primary via-accent to-secondary"
              />
            </div>
            <span className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground/70">
              Live
            </span>
          </div>

          {/* Buttons */}
          <div className="mt-auto flex gap-3 pt-2">
            <motion.div
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.96 }}
              className="flex-1"
            >
              <Button
                size="sm"
                variant="outline"
                className="w-full gap-2 justify-center group/btn"
              >
                <Github className="w-4 h-4 group-hover/btn:rotate-12 transition-transform duration-300" />
                <span className="text-xs md:text-sm">Code</span>
              </Button>
            </motion.div>

            <motion.div
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.96 }}
              className="flex-1"
            >
              <Button size="sm" className="w-full gap-2 justify-center group/btn">
                <ExternalLink className="w-4 h-4 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5 transition-transform duration-300" />
                <span className="text-xs md:text-sm">Live</span>
              </Button>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Projects: React.FC = () => {
  const [spotlight, setSpotlight] = useState<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpotlight({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setSpotlight((prev) => ({ ...prev, active: false }));
  };

  return (
    <section
      className="relative min-h-screen py-20 md:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Particles */}
      <ParticlesBackground />

      {/* Global gradient wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-primary/10 via-background to-background"
      />

      {/* Blob glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -right-40 w-80 h-80 rounded-full bg-primary/30 blur-3xl opacity-40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-accent/30 blur-3xl opacity-40"
      />

      {/* 3D-ish floating particles / orbs */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <motion.div
          className="absolute top-20 left-10 w-6 h-6 rounded-full bg-primary/40 blur-md"
          animate={{ y: [0, -15, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 6, repeat: Infinity, repeatType: 'mirror' }}
        />
        <motion.div
          className="absolute bottom-24 right-16 w-8 h-8 rounded-full bg-secondary/40 blur-md"
          animate={{ y: [0, 20, 0], x: [0, -10, 0] }}
          transition={{ duration: 7, repeat: Infinity, repeatType: 'mirror' }}
        />
        <motion.div
          className="absolute top-1/2 right-1/3 w-5 h-5 rounded-full bg-accent/40 blur-md"
          animate={{ y: [-10, 10, -10], scale: [1, 1.15, 1] }}
          transition={{ duration: 5, repeat: Infinity, repeatType: 'mirror' }}
        />
      </motion.div>

      {/* Spotlight following cursor */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute w-72 h-72 md:w-96 md:h-96 rounded-full bg-radial from-white/10 via-primary/20 to-transparent mix-blend-soft-light blur-3xl"
        animate={{
          x: spotlight.x - 180,
          y: spotlight.y - 180,
          opacity: spotlight.active ? 1 : 0,
        }}
        transition={{ type: 'spring', stiffness: 140, damping: 30, mass: 0.6 }}
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header (Hero-like) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center text-center mb-14 md:mb-16 gap-5"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/70 px-4 py-1.5 text-xs md:text-sm text-muted-foreground backdrop-blur-xl">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            <span>Live builds • Production-grade UX</span>
          </div>

          <div className="space-y-3">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight gradient-text">
              Signature Projects
            </h1>
            <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
              A collection of apps, tools, and experiments where I obsess over transitions,
              performance, and the tiny details that make interfaces feel alive.
            </p>
          </div>

          {/* Tiny stats row */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs md:text-sm text-muted-foreground/80">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-card/70 border border-border/70">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>10+ production-ready projects</span>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-card/70 border border-border/70">
              <MousePointer2 className="w-3.5 h-3.5" />
              <span>Optimized for micro-interactions</span>
            </div>
          </div>
        </motion.div>

        {/* Grid */}
        <AnimatePresence>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 auto-rows-[minmax(0,_1fr)] gap-7 md:gap-8">
            {projects.map((project, index) => (
              <ProjectCard key={project.title} project={project} index={index} />
            ))}
          </div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Projects;

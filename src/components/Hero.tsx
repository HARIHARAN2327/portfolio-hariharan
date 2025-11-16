import {
  motion,
  useMotionValue,
  useTransform,
  useSpring,
} from 'framer-motion';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Sparkles,
  MousePointer2,
  Rocket,
  Code2,
  Globe2,
} from 'lucide-react';
import { Button } from './ui/button';
import { Scene3D } from './Scene3D';
import { useNavigate } from 'react-router-dom';

export const Hero = () => {
  const navigate = useNavigate();
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
    },
  };

  const containerTransition = {
    staggerChildren: 0.2,
    delayChildren: 0.3,
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
    },
  };

  const itemTransition = {
    duration: 0.5,
  };

  // --- Parallax tilt for the main card ---
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-80, 80], [18, -18]);
  const rotateY = useTransform(x, [-80, 80], [-18, 18]);

  const springRotateX = useSpring(rotateX, { stiffness: 120, damping: 15 });
  const springRotateY = useSpring(rotateY, { stiffness: 120, damping: 15 });

  const handleMouseMove = (event: any) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    x.set(dx);
    y.set(dy);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* 3D Background */}
      <div className="pointer-events-none absolute inset-0 opacity-35">
        <Scene3D />
      </div>

      {/* Glow blobs / energy fields */}
      <div className="pointer-events-none absolute -top-40 -right-40 w-80 h-80 bg-primary/40 rounded-full blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 w-96 h-96 bg-secondary/30 rounded-full blur-3xl" />

      {/* Vertical energy line */}
      <div className="pointer-events-none absolute inset-y-0 left-1/2 w-px bg-gradient-to-b from-transparent via-primary/40 to-transparent opacity-60" />

      {/* Subtle grid / noise overlay */}
      <div className="pointer-events-none absolute inset-16 rounded-[2.5rem] border border-white/5 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.08),_transparent_60%),linear-gradient(to_bottom,_rgba(15,23,42,0.85),_rgba(15,23,42,0.95))] opacity-70" />
      <div className="pointer-events-none absolute inset-0 mix-blend-soft-light opacity-40 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      {/* Floating accent orbs */}
      <div className="pointer-events-none absolute inset-0 -z-0">
        <motion.span
          className="absolute w-3 h-3 rounded-full bg-emerald-400/80 blur-[1px] left-[15%] top-[30%]"
          animate={{ y: [0, -12, 0], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.span
          className="absolute w-2.5 h-2.5 rounded-full bg-cyan-400/80 right-[18%] top-[45%]"
          animate={{ y: [0, 10, 0], x: [0, -6, 0], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.span
          className="absolute w-2 h-2 rounded-full bg-violet-400/80 left-[30%] bottom-[25%]"
          animate={{ x: [0, 10, -6, 0], opacity: [0.3, 0.9, 0.6, 0.3] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        transition={containerTransition}
        className="relative z-10 max-w-6xl mx-auto px-6"
      >
        {/* Main tilted card */}
        <motion.div
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{
            rotateX: springRotateX,
            rotateY: springRotateY,
            transformPerspective: 1100,
          }}
          className="relative mx-auto max-w-5xl rounded-[32px] border border-white/10 bg-background/70 backdrop-blur-3xl shadow-[0_40px_150px_rgba(0,0,0,0.85)] px-6 py-8 md:px-10 md:py-12"
        >
          {/* Animated gradient border ring */}
          <motion.div
            aria-hidden
            className="pointer-events-none absolute -inset-[1px] rounded-[34px] bg-[conic-gradient(from_140deg,_rgba(56,189,248,0.25),rgba(129,140,248,0.35),rgba(52,211,153,0.35),rgba(56,189,248,0.25))] opacity-0 group-hover:opacity-100 transition-opacity duration-700"
          />

          {/* Tiny accent line on top */}
          <motion.div
            className="absolute left-1/2 -translate-x-1/2 -top-0.5 w-40 h-px bg-gradient-to-r from-transparent via-primary/80 to-transparent"
            animate={{ opacity: [0.2, 1, 0.2] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Small top badge row */}
          <motion.div
            variants={itemVariants}
            transition={itemTransition}
            className="mb-6 flex items-center justify-between gap-4 flex-wrap"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-effect text-xs md:text-sm font-medium text-primary animate-glow-pulse border border-primary/20">
              <Sparkles className="w-4 h-4" />
              <span>👋 Welcome to my universe</span>
            </span>

            <div className="flex items-center gap-3 text-[11px] md:text-xs text-muted-foreground">
              <motion.div
                className="hidden md:flex items-center gap-2"
                animate={{ opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <MousePointer2 className="w-4 h-4" />
                <span>Move your cursor to tilt the hero</span>
              </motion.div>

              <span className="hidden md:inline-block w-px h-4 bg-white/10" />

              <motion.div
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/20 text-emerald-300"
                animate={{ opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 2.8, repeat: Infinity }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>Available for exciting projects</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Layout: Left content + Right status / mini-panels */}
          <div className="grid gap-10 md:grid-cols-[minmax(0,1.7fr)_minmax(0,1.1fr)] items-center">
            {/* LEFT: Text + CTAs */}
            <div>
              {/* Main Heading */}
              <motion.h1
                variants={itemVariants}
                transition={itemTransition}
                className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 leading-tight text-center md:text-left"
              >
                Hi, I&apos;m{' '}
                <span className="gradient-text animate-float inline-block">
                  HARIHARAN&nbsp;K
                </span>
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                variants={itemVariants}
                transition={itemTransition}
                className="text-lg md:text-2xl text-muted-foreground mb-4 max-w-2xl md:text-left text-center mx-auto md:mx-0"
              >
                Full Stack Developer &amp; Creative Coder
              </motion.p>

              <motion.p
                variants={itemVariants}
                transition={itemTransition}
                className="text-sm md:text-base text-muted-foreground mb-8 max-w-xl text-center md:text-left mx-auto md:mx-0"
              >
                I blend{' '}
                <span className="font-semibold text-primary">Framer Motion</span>,{' '}
                <span className="font-semibold text-primary">
                  React Three Fiber
                </span>{' '}
                and modern design systems to build web experiences that feel
                <span className="font-semibold"> alive, smooth and cinematic</span>.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                variants={itemVariants}
                transition={itemTransition}
                className="flex flex-wrap gap-4 justify-center md:justify-start items-center mb-7"
              >
                <Button
                  size="lg"
                  className="group relative overflow-hidden bg-primary text-primary-foreground hover:bg-primary/90"
                  onClick={() => navigate('/projects')}
                >
                  <span className="relative z-10 flex items-center gap-2">
                    View My Work
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                  {/* Animated sweep */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-secondary to-accent opacity-0 group-hover:opacity-100 transition-opacity"
                    animate={{ x: ['-100%', '100%'] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  />
                </Button>

                <Button
                  size="lg"
                  variant="outline"
                  className="gap-2 glass-effect hover:bg-muted/70"
                >
                  <Download className="w-4 h-4" />
                  Download Resume
                </Button>
              </motion.div>

              {/* Tech badges */}
              <motion.div
                variants={itemVariants}
                transition={itemTransition}
                className="flex flex-wrap gap-3 mb-6 justify-center md:justify-start text-xs md:text-sm"
              >
                {[
                  'React · TypeScript',
                  'Framer Motion',
                  'React Three Fiber',
                  'Tailwind · shadcn/ui',
                ].map((label) => (
                  <motion.div
                    key={label}
                    whileHover={{ y: -3, scale: 1.05 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                    className="px-3 py-1.5 rounded-full glass-effect border border-white/5 text-muted-foreground flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>{label}</span>
                  </motion.div>
                ))}
              </motion.div>

              {/* Social Links */}
              <motion.div
                variants={itemVariants}
                transition={itemTransition}
                className="flex gap-4 justify-center md:justify-start"
              >
                {[
                  { icon: Github, href: '#', label: 'GitHub' },
                  { icon: Linkedin, href: '#', label: 'LinkedIn' },
                  { icon: Mail, href: '#', label: 'Email' },
                ].map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 md:w-12 md:h-12 rounded-full glass-effect flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all group"
                    whileHover={{ scale: 1.15, rotate: 6 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </motion.div>
            </div>

            {/* RIGHT: Status / mini-panels */}
            <div className="relative">
              {/* Floating radial avatar / monogram */}
              <motion.div
                variants={itemVariants}
                transition={itemTransition}
                className="relative mx-auto flex items-center justify-center w-40 h-40 md:w-44 md:h-44"
              >
                <motion.div
                  className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary/40 via-emerald-400/30 to-cyan-400/40 blur-xl"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 4, repeat: Infinity }}
                />
                <div className="relative w-32 h-32 md:w-36 md:h-36 rounded-full bg-background/80 border border-white/10 flex items-center justify-center shadow-[0_0_40px_rgba(34,197,235,0.35)]">
                  <span className="text-xl md:text-2xl font-semibold tracking-[0.2em] text-muted-foreground">
                    HK
                  </span>
                  {/* Orbiting tiny dots */}
                  <motion.span
                    className="absolute -top-1 w-2 h-2 rounded-full bg-emerald-400"
                    animate={{ x: [0, 6, 0, -6, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                  />
                  <motion.span
                    className="absolute -bottom-1 w-2 h-2 rounded-full bg-cyan-400"
                    animate={{ x: [0, -5, 0, 5, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  />
                </div>
              </motion.div>

              {/* Stats card */}
              <motion.div
                variants={itemVariants}
                transition={itemTransition}
                className="mt-6 grid gap-3"
              >
                <motion.div
                  whileHover={{ y: -3 }}
                  className="rounded-2xl glass-effect border border-white/10 px-4 py-3 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-primary/15 flex items-center justify-center">
                      <Rocket className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground/70">
                        Current Focus
                      </p>
                      <p className="text-sm font-medium">
                        High-motion portfolio & 3D experiences
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] text-emerald-300 bg-emerald-500/10 border border-emerald-500/30 px-2 py-1 rounded-full">
                    v3 · Live
                  </span>
                </motion.div>

                <motion.div
                  whileHover={{ y: -3 }}
                  className="rounded-2xl glass-effect border border-white/10 px-4 py-3 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-secondary/15 flex items-center justify-center">
                      <Code2 className="w-4 h-4 text-secondary-foreground" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground/70">
                        Stack
                      </p>
                      <p className="text-sm font-medium">
                        React · TypeScript · R3F · Motion
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] text-muted-foreground">
                    Polished for production
                  </span>
                </motion.div>

                <motion.div
                  whileHover={{ y: -3 }}
                  className="rounded-2xl glass-effect border border-white/10 px-4 py-3 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-amber-500/15 flex items-center justify-center">
                      <Globe2 className="w-4 h-4 text-amber-300" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground/70">
                        Vision
                      </p>
                      <p className="text-sm font-medium">
                        Bridging design, film sense & code
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] text-muted-foreground/80">
                    From Tamil cinema dreams to the web 🌐
                  </span>
                </motion.div>
              </motion.div>
            </div>
          </div>

          {/* Timeline / scroll hint line inside card */}
          <motion.div
            variants={itemVariants}
            transition={itemTransition}
            className="mt-10 hidden md:flex items-center gap-3 text-xs text-muted-foreground/80"
          >
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            <span className="uppercase tracking-[0.25em] text-[10px]">
              Scroll to explore my work
            </span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          </motion.div>
        </motion.div>

        {/* Scroll Indicator (outside card) */}
        <motion.div
          variants={itemVariants}
          transition={itemTransition}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-7 h-12 rounded-full border-2 border-primary flex items-start justify-center p-2 glass-effect"
          >
            <motion.div
              animate={{ opacity: [0, 1, 0], y: [0, 6, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-3 rounded-full bg-primary"
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

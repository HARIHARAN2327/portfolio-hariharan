import React, { useEffect, useRef, useState, useMemo } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { Trophy, Target, Zap, TrendingUp } from 'lucide-react';
import { ParticlesBackground } from '@/components/ParticlesBackground';
import { projects } from '@/pages/Projects';

// 🎨 Icons from other libraries
import { FaCode, FaMedal } from 'react-icons/fa';
import { Icon as IconifyIcon } from '@iconify/react';
import { StarFour } from '@phosphor-icons/react';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';

// Animations & effects
import { useSpring, animated } from 'react-spring';
import { useGesture } from 'react-use-gesture';
import gsap from 'gsap';
import anime from 'animejs';

// ✅ tsParticles (modern replacement)
import { initParticlesEngine, Particles } from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim';

// Reveal + Parallax
import { Fade, Slide } from 'react-awesome-reveal';
import { ParallaxProvider, ParallaxBanner } from 'react-scroll-parallax';

// Headless UI
import { Tab } from '@headlessui/react';

// Transitions & scroll
import { TransitionGroup, CSSTransition } from 'react-transition-group';
import { useInView } from 'react-intersection-observer';

// Hooks utils
import { useWindowSize } from 'usehooks-ts';

// Lottie header animation
import Lottie from 'lottie-react';
import codingAnimation from '@/lotties/coding-placeholder.json';

type StatCardProps = {
  icon: React.ComponentType<any>;
  label: string;
  value: number;
  suffix?: string;
  delay?: number;
};

const StatCard: React.FC<StatCardProps> = ({
  icon: Icon,
  label,
  value,
  suffix = '',
  delay = 0,
}) => {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  // react-spring hover scale
  const [springStyles, springApi] = useSpring(() => ({
    transform: 'scale(1) translateY(0px)',
    config: { tension: 220, friction: 20 },
  }));

  useEffect(() => {
    if (!inView) return;

    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [value, inView]);

  return (
    <animated.div
      ref={ref}
      style={springStyles}
      onMouseEnter={() =>
        springApi.start({ transform: 'scale(1.04) translateY(-4px)' })
      }
      onMouseLeave={() =>
        springApi.start({ transform: 'scale(1) translateY(0px)' })
      }
      className="relative"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, delay }}
        whileHover={{ y: -2 }}
        className="glass-effect rounded-2xl p-6 group cursor-pointer overflow-hidden"
      >
        {/* Rotating gradient overlay */}
        <motion.div
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/20 via-accent/10 to-secondary/20 opacity-0 group-hover:opacity-100 mix-blend-screen"
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
        />

        {/* Tiny particle overlay using anime.js (hooked to ref) */}
        <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-40 transition-opacity">
          {/* You can hook anime.js to small dots if you want */}
        </div>

        <div className="relative z-10 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-all">
              <Icon className="w-6 h-6" />
            </div>

            {/* Trending icon + react-icons + MUI */}
            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <TrendingUp className="w-5 h-5 text-primary" />
              <FaMedal className="w-4 h-4 text-yellow-400" />
              <EmojiEventsIcon className="!w-4 !h-4 text-amber-300" />
            </div>
          </div>

          <div className="text-4xl font-bold mb-1 gradient-text flex items-baseline gap-1">
            {count.toLocaleString()}
            {suffix}
            <StarFour weight="fill" className="w-4 h-4 text-primary/70" />
          </div>

          <div className="text-muted-foreground font-medium flex items-center gap-2">
            {label}
            <IconifyIcon icon="mdi:code-braces" className="w-4 h-4 opacity-80" />
          </div>
        </div>
      </motion.div>
    </animated.div>
  );
};

const Stats: React.FC = () => {
  // --- Dynamic LeetCode stats ---
  const [leetcodeStats, setLeetcodeStats] = useState({
    totalSolved: 542,
    easySolved: 198,
    mediumSolved: 287,
    hardSolved: 57,
  });
  const [leetcodeLoading, setLeetcodeLoading] = useState(true);

  useEffect(() => {
    const fetchLeetCode = async () => {
      try {
        // Public LeetCode stats API (unofficial). If it fails, we keep defaults above.
        const res = await fetch('https://leetcode-stats-api.herokuapp.com/harimng');
        if (!res.ok) throw new Error('Failed to fetch LeetCode stats');
        const data = await res.json();

        if (
          typeof data.totalSolved === 'number' &&
          data.easySolved != null &&
          data.mediumSolved != null &&
          data.hardSolved != null
        ) {
          setLeetcodeStats({
            totalSolved: data.totalSolved,
            easySolved: data.easySolved,
            mediumSolved: data.mediumSolved,
            hardSolved: data.hardSolved,
          });
        }
      } catch (err) {
        console.error('LeetCode stats fetch failed, using fallback values.', err);
      } finally {
        setLeetcodeLoading(false);
      }
    };

    fetchLeetCode();
  }, []);

  const stats = [
    {
      icon: Trophy,
      label: 'Total Problems Solved',
      value: leetcodeStats.totalSolved,
    },
    {
      icon: Target,
      label: 'Projects Completed',
      value: projects.length,
    },
    {
      icon: Zap,
      label: 'Easy Problems',
      value: leetcodeStats.easySolved,
    },
    {
      icon: Trophy,
      label: 'Medium + Hard Problems',
      value: leetcodeStats.mediumSolved + leetcodeStats.hardSolved,
    },
  ];

  const platforms = [
    {
      name: 'LeetCode',
      url: 'https://leetcode.com/u/harimng/',
      stats: [
        { label: 'Total Solved', value: leetcodeStats.totalSolved, suffix: '' },
        { label: 'Easy', value: leetcodeStats.easySolved, suffix: '' },
        { label: 'Medium', value: leetcodeStats.mediumSolved, suffix: '' },
        { label: 'Hard', value: leetcodeStats.hardSolved, suffix: '' },
      ],
      color: 'from-primary to-secondary',
    },
  ];

  const [selectedPlatformIndex, setSelectedPlatformIndex] = useState(0);
  const { width } = useWindowSize();

  // ✅ tsParticles init state
  const [particlesReady, setParticlesReady] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      // load the minimal engine
      await loadSlim(engine);
    }).then(() => {
      setParticlesReady(true);
    });
  }, []);

  // Parallax mouse move for subtle hero tilt
  const containerRef = useRef<HTMLDivElement | null>(null);
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useTransform(tiltY, [-20, 20], [8, -8]);
  const rotateY = useTransform(tiltX, [-20, 20], [-8, 8]);

  useGesture(
    {
      onMove: ({ event }) => {
        const e = event as MouseEvent;
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 40 - 20;
        const y = ((e.clientY - rect.top) / rect.height) * 40 - 20;
        tiltX.set(x);
        tiltY.set(y);
      },
      onHover: ({ hovering }) => {
        if (!hovering) {
          tiltX.set(0);
          tiltY.set(0);
        }
      },
    },
    {
      domTarget: containerRef,
      eventOptions: { passive: true },
    }
  );

  // GSAP intro animation for title glow
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  useEffect(() => {
    if (titleRef.current) {
      gsap.fromTo(
        titleRef.current,
        { textShadow: '0 0 0px rgba(255,255,255,0)' },
        {
          textShadow: '0 0 30px rgba(96,165,250,0.75)',
          duration: 1.5,
          repeat: 1,
          yoyo: true,
          ease: 'power2.out',
        }
      );
    }
  }, []);

  // ✅ tsParticles options (responsive to width)
  const particlesOptions = useMemo(
    () => ({
      fullScreen: {
        enable: false,
      },
      background: {
        color: {
          value: 'transparent',
        },
      },
      fpsLimit: 60,
      particles: {
        number: {
          value: width < 768 ? 20 : 40,
          density: {
            enable: false,
          },
        },
        size: {
          value: 2,
        },
        move: {
          enable: true,
          speed: 0.6,
          direction: 'none',
          outModes: {
            default: 'out',
          },
        },
        links: {
          enable: false,
        },
        opacity: {
          value: 0.6,
        },
        shape: {
          type: 'circle',
        },
      },
      detectRetina: true,
    } as any),
    [width]
  );

  return (
    <ParallaxProvider>
      <div className="relative min-h-screen py-24 px-6 overflow-hidden">
        {/* Background particles layer (your existing bg) */}
        <ParticlesBackground />

        {/* ✅ Overlay particles using tsParticles instead of react-particles-js */}
        {particlesReady && (
          <Particles
            id="coding-stats-overlay"
            className="pointer-events-none absolute inset-0 opacity-40"
            options={particlesOptions}
          />
        )}

        {/* Parallax gradient band */}
        <ParallaxBanner
          layers={[
            {
              speed: -20,
              expanded: false,
              children: (
                <div className="absolute inset-0 bg-gradient-to-r from-primary/30 via-accent/20 to-secondary/30 blur-3xl opacity-40" />
              ),
            },
          ]}
          className="absolute inset-x-0 top-20 h-64 -z-10"
        />

        <motion.div
          style={{ rotateX, rotateY }}
          ref={containerRef}
          className="max-w-7xl mx-auto relative z-10"
        >
          {/* Header with reveal + Lottie badge */}
          <Fade cascade triggerOnce>
            <div className="flex flex-col items-center justify-center text-center mb-16 gap-6">
              <div className="flex flex-col items-center gap-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/30">
                  <FaCode className="w-4 h-4 text-primary" />
                  <span className="text-xs font-medium uppercase tracking-[0.2em] text-primary">
                    Competitive Programming
                  </span>
                </div>

                <h1
                  ref={titleRef}
                  className="text-4xl md:text-6xl font-bold mb-2 gradient-text"
                >
                  Coding Stats
                </h1>

                <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                  My competitive programming journey, performance, and milestones across
                  LeetCode &amp; CodeChef – visualized in a futuristic way.
                </p>
              </div>

              {/* Lottie flair */}
              <div className="flex items-center gap-3">
                <Lottie
                  animationData={codingAnimation}
                  loop
                  className="w-14 h-14 opacity-70"
                />
                <span className="text-sm text-muted-foreground">
                  Animated achievements in progress…
                </span>
              </div>
            </div>
          </Fade>

          {/* Overview Stats */}
          <Slide direction="up" triggerOnce>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
              {stats.map((stat, index) => (
                <StatCard key={index} {...stat} delay={index * 0.1} />
              ))}
            </div>
          </Slide>

          {/* Platform Stats with HeadlessUI Tabs + TransitionGroup */}
          <div className="glass-effect rounded-3xl p-8 relative overflow-hidden mb-12">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10 opacity-70 pointer-events-none" />

            <div className="relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-3">
                  <EmojiEventsIcon className="!w-8 !h-8 text-yellow-300" />
                  <div>
                    <h2 className="text-2xl md:text-3xl font-bold flex items-center gap-2">
                      Platform Performance
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      Compare stats across your favorite competitive programming platforms.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <IconifyIcon icon="mdi:lightning-bolt-outline" className="w-4 h-4" />
                  Real-time stats visualizations coming soon
                </div>
              </div>

              <Tab.Group
                selectedIndex={selectedPlatformIndex}
                onChange={setSelectedPlatformIndex}
              >
                <Tab.List className="flex gap-3 rounded-2xl bg-background/40 p-2 mb-6">
                  {platforms.map((platform) => (
                    <Tab
                      key={platform.name}
                      className={({ selected }) =>
                        [
                          'flex-1 rounded-xl px-4 py-2 text-sm md:text-base font-medium transition-all',
                          selected
                            ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/30'
                            : 'bg-muted/60 text-muted-foreground hover:bg-muted',
                        ].join(' ')
                      }
                    >
                      {platform.name}
                    </Tab>
                  ))}
                </Tab.List>

                <Tab.Panels>
                  {platforms.map((platform, idx) => (
                    <Tab.Panel key={platform.name}>
                      <TransitionGroup className="space-y-4">
                        {platform.stats.map((stat, statIndex) => (
                          <CSSTransition
                            key={stat.label}
                            timeout={300}
                            classNames="fade-slide"
                          >
                            <motion.div
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{
                                duration: 0.4,
                                delay: 0.1 + statIndex * 0.05,
                              }}
                              className="flex items-center justify-between p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
                            >
                              <span className="text-muted-foreground font-medium flex items-center gap-2">
                                {stat.label}
                                {idx === 0 && statIndex === 0 && (
                                  <IconifyIcon
                                    icon="mdi:leetcode"
                                    className="w-4 h-4 opacity-80"
                                  />
                                )}
                              </span>
                              <span className="text-2xl font-bold gradient-text">
                                {stat.value.toLocaleString()}
                                {stat.suffix || ''}
                              </span>
                            </motion.div>
                          </CSSTransition>
                        ))}
                        {/* LeetCode profile link for the first platform */}
                        {platform.name === 'LeetCode' && (platform as any).url && (
                          <motion.a
                            href={(platform as any).url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-xs text-primary hover:underline mt-2"
                          >
                            <IconifyIcon
                              icon="mdi:open-in-new"
                              className="w-3.5 h-3.5"
                            />
                            View full LeetCode profile (harimng)
                          </motion.a>
                        )}
                      </TransitionGroup>
                    </Tab.Panel>
                  ))}
                </Tab.Panels>
              </Tab.Group>
            </div>
          </div>

          {/* Activity Graph Placeholder with future GSAP / anime hooks */}
          <Fade triggerOnce>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="glass-effect rounded-3xl p-8 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-accent/10 opacity-40 pointer-events-none" />

              <div className="relative z-10">
                <h2 className="text-2xl md:text-3xl font-bold mb-6 flex items-center gap-2">
                  Submission Activity
                  <IconifyIcon icon="mdi:chart-timeline-variant" className="w-5 h-5" />
                </h2>
                <div className="h-48 md:h-56 rounded-xl bg-muted/50 flex flex-col md:flex-row items-center justify-center gap-4">
                  <p className="text-muted-foreground text-center max-w-md">
                    Activity heatmap visualization coming soon. This area is perfect for a
                    GSAP / anime.js powered animated chart or a canvas-based contribution
                    graph.
                  </p>
                </div>
              </div>
            </motion.div>
          </Fade>
        </motion.div>
      </div>
    </ParallaxProvider>
  );
};

export default Stats;

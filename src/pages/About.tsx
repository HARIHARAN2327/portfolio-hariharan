import { motion } from 'framer-motion';
import { Code2, Palette, Zap, Award, Sparkles, Compass } from 'lucide-react';
import { FaReact, FaNodeJs, FaFigma, FaGithub } from 'react-icons/fa';
import { Button } from '@/components/ui/button';
import { ParticlesBackground } from '@/components/ParticlesBackground';

const skills = [
  {
    icon: Code2,
    title: 'Full Stack Development',
    description:
      'Building robust, scalable web apps with React, Node.js, TypeScript, and REST APIs.',
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    description:
      'Designing visually striking, intuitive interfaces with pixel-perfect detail.',
  },
  {
    icon: Zap,
    title: 'Performance & Animations',
    description:
      'Crafting ultra-smooth, 60fps experiences with Framer Motion & advanced optimization.',
  },
  {
    icon: Award,
    title: 'Engineering Best Practices',
    description:
      'Clean architecture, reusable components, and maintainable code that scales.',
  },
];

const highlights = [
  {
    label: 'Projects Delivered',
    value: '30+',
    note: 'Real-world web apps & experiences',
  },
  {
    label: 'Technologies Used',
    value: '15+',
    note: 'From frontend to backend & infra',
  },
  {
    label: 'Avg. Response Time',
    value: '< 24h',
    note: 'Fast collaboration & iteration',
  },
];

const timeline = [
  {
    year: '2019',
    title: 'Curiosity → Code',
    text: 'Started experimenting with web technologies, breaking things and learning by doing.',
  },
  {
    year: '2021',
    title: 'Deep Dive into Frontend',
    text: 'Fell in love with React, animations, and crafting immersive user interfaces.',
  },
  {
    year: '2023',
    title: 'Full Stack & Systems',
    text: 'Expanded into Node.js, APIs, databases, and production-ready application design.',
  },
  {
    year: 'Now',
    title: 'Futuristic Experiences',
    text: 'Pushing the boundaries of what a portfolio and modern web experience can feel like.',
  },
];

const techStack = [
  { icon: FaReact, label: 'React', tag: 'UI & Interactions' },
  { icon: FaNodeJs, label: 'Node.js', tag: 'APIs & Backend' },
  { icon: FaFigma, label: 'Figma', tag: 'Design Systems' },
  { icon: FaGithub, label: 'GitHub', tag: 'Collaboration' },
];

const fadeUp = (delay = 0, y = 24) => ({
  initial: { opacity: 0, y },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1], delay },
  viewport: { once: true, amount: 0.2 },
});

const About = () => {
  return (
    <section className="relative min-h-screen overflow-hidden py-24 px-6 md:px-8 lg:px-10">
      {/* Background Particles */}
      <ParticlesBackground />

      {/* Extra gradient auras */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -left-32 h-72 w-72 rounded-full bg-[radial-gradient(circle_at_center,_rgba(56,189,248,0.25),_transparent_60%)] blur-3xl" />
        <div className="absolute -bottom-40 -right-16 h-80 w-80 rounded-full bg-[radial-gradient(circle_at_center,_rgba(244,114,182,0.25),_transparent_60%)] blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.12),_transparent_55%)] opacity-40 mix-blend-soft-light" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-12 lg:gap-16">
        {/* Header */}
        <motion.div
          {...fadeUp(0)}
          className="text-center space-y-4"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1 text-xs font-medium uppercase tracking-[0.16em] text-primary/90 backdrop-blur-sm">
            <Sparkles className="h-3 w-3" />
            <span>Beyond a Typical Portfolio</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold gradient-text">
            About Me
          </h1>
          <p className="max-w-2xl mx-auto text-base md:text-lg text-muted-foreground">
            Crafting digital experiences where <span className="text-primary font-semibold">design</span>,{' '}
            <span className="text-primary font-semibold">engineering</span>, and{' '}
            <span className="text-primary font-semibold">motion</span> feel like one seamless story.
          </p>
        </motion.div>

        {/* Top section: Story + Highlights */}
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1.1fr)] items-start">
          {/* Story */}
          <motion.div
            {...fadeUp(0.1)}
            className="glass-effect rounded-3xl p-7 md:p-9 border border-white/10 bg-background/80 relative overflow-hidden"
          >
            <div className="pointer-events-none absolute right-0 top-0 h-40 w-40 translate-x-1/3 -translate-y-1/3 rounded-full bg-[radial-gradient(circle_at_center,_rgba(56,189,248,0.25),_transparent_60%)] blur-2xl" />
            <div className="pointer-events-none absolute left-6 bottom-0 h-20 w-20 rounded-full bg-[radial-gradient(circle_at_center,_rgba(129,140,248,0.25),_transparent_60%)] blur-2xl" />

            <div className="relative space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                <Compass className="h-3.5 w-3.5" />
                <span>My Story</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-semibold text-primary mb-2">
                From curiosity to immersive experiences.
              </h2>

              <div className="space-y-4 text-sm md:text-base text-muted-foreground leading-relaxed">
                <p>
                  I&apos;m a passionate full-stack developer obsessed with building interfaces that
                  feel alive. What started as simple curiosity turned into a constant drive to push
                  what&apos;s possible on the web — combining <span className="text-foreground font-medium">3D, motion, and design</span>.
                </p>
                <p>
                  I specialize in crafting applications where every interaction feels intentional:
                  from how buttons respond to pointer movement to how sections animate into view.
                  The goal is simple — make people <span className="text-foreground font-medium">feel</span> something when they use what I build.
                </p>
                <p>
                  When I&apos;m not coding, I&apos;m exploring new frontend techniques, experimenting with
                  animations, learning new tools, or sharing ideas with the dev community.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Highlights / Stats */}
          <motion.div
            {...fadeUp(0.15)}
            className="space-y-4"
          >
            <div className="glass-effect rounded-3xl p-6 border border-white/10 bg-background/80">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-primary/20">
                  <Zap className="h-4 w-4 text-primary" />
                </span>
                Quick Snapshot
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {highlights.map((item, idx) => (
                  <motion.div
                    key={item.label}
                    whileHover={{ y: -4, scale: 1.02 }}
                    transition={{ type: 'spring', stiffness: 220, damping: 18 }}
                    className="rounded-2xl border border-white/10 bg-gradient-to-b from-background/80 to-background/40 p-4 text-sm"
                  >
                    <p className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
                      {item.label}
                    </p>
                    <p className="mt-2 text-2xl font-semibold">{item.value}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{item.note}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Tech Stack Pills */}
            <div className="glass-effect rounded-3xl p-5 border border-white/10 bg-background/80">
              <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground mb-3">
                Core Tech Stack
              </p>
              <div className="flex flex-wrap gap-3">
                {techStack.map(({ icon: Icon, label, tag }) => (
                  <motion.div
                    key={label}
                    whileHover={{ y: -2, scale: 1.03 }}
                    className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-background/60 px-3 py-2 text-xs md:text-sm"
                  >
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10">
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <div className="flex flex-col">
                      <span className="font-medium">{label}</span>
                      <span className="text-[0.65rem] text-muted-foreground">{tag}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Skills Grid */}
        <motion.div
          {...fadeUp(0.2, 16)}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7"
        >
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: 0.25 + index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{
                y: -6,
                scale: 1.02,
                boxShadow: '0 24px 60px rgba(15,23,42,0.65)',
              }}
              className="glass-effect group cursor-pointer rounded-3xl p-6 md:p-7 border border-white/10 bg-gradient-to-b from-background/90 to-background/40 relative overflow-hidden"
            >
              <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[radial-gradient(circle_at_center,_rgba(56,189,248,0.22),_transparent_60%)] opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />
              <div className="flex items-start gap-4 relative">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center transition-all duration-300 group-hover:bg-primary group-hover:rotate-6">
                  <skill.icon className="w-6 h-6 group-hover:text-primary-foreground transition-colors" />
                </div>
                <div>
                  <h3 className="text-lg md:text-xl font-semibold mb-2 flex items-center gap-2">
                    {skill.title}
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80 group-hover:scale-125 transition-transform" />
                  </h3>
                  <p className="text-sm md:text-base text-muted-foreground">
                    {skill.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Timeline / Journey */}
        <motion.div
          {...fadeUp(0.25, 20)}
          className="glass-effect rounded-3xl p-7 md:p-9 border border-white/10 bg-background/80"
        >
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-6">
            <div>
              <h2 className="text-2xl md:text-3xl font-semibold mb-2">
                Journey so far
              </h2>
              <p className="text-sm md:text-base text-muted-foreground max-w-xl">
                Every project, experiment, and idea shaped how I think about
                interfaces today — hyper-focused on experience, emotion, and polish.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="absolute left-4 top-1 bottom-1 w-px bg-gradient-to-b from-primary/60 via-primary/20 to-transparent md:left-5" />
            <div className="space-y-5">
              {timeline.map((item, index) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: 0.1 + index * 0.08 }}
                  className="relative pl-10 md:pl-12"
                >
                  <div className="absolute left-0 top-2 flex h-8 w-8 items-center justify-center rounded-full border border-primary/40 bg-background">
                    <span className="h-2 w-2 rounded-full bg-primary" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary/80">
                      {item.year}
                    </span>
                    <h3 className="text-sm md:text-base font-semibold">{item.title}</h3>
                    <p className="text-xs md:text-sm text-muted-foreground">
                      {item.text}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          {...fadeUp(0.35, 16)}
          className="text-center mt-4"
        >
          <div className="relative inline-flex">
            <motion.div
              className="absolute -inset-1 rounded-full bg-gradient-to-r from-primary via-sky-500 to-fuchsia-500 opacity-60 blur-xl"
              animate={{ opacity: [0.3, 0.7, 0.3] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            />
            <Button
              size="lg"
              className="relative gap-2 group rounded-full px-8 py-6 text-sm md:text-base font-semibold"
            >
              Let&apos;s Build Something Crazy
              <motion.span
                animate={{ x: [0, 6, 0] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                className="inline-flex"
              >
                →
              </motion.span>
            </Button>
          </div>
          <p className="mt-3 text-xs md:text-sm text-muted-foreground">
            If someone visits this portfolio, the UI should give them a mini heart attack ⚡
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default About;

import React, { useState, useMemo, useRef, MouseEvent } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  useForm,
  SubmitHandler,
  type FieldErrors,
  type UseFormRegister,
} from 'react-hook-form';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

import {
  Github,
  Linkedin,
  Mail,
  Twitter,
  Instagram,
  Youtube,
  Send,
  Loader,
  CheckCircle,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { ParticlesBackground } from '@/components/ParticlesBackground';
// import { useTheme } from '@/context/ThemeContext';

type FormInputs = {
  name: string;
  email: string;
  message: string;
};

const socialLinks = [
  {
    name: 'GitHub',
    icon: Github,
    href: 'https://github.com/HARIHARAN2327',
    description: 'View my code, experiments & OSS',
  },
  {
    name: 'LinkedIn',
    icon: Linkedin,
    href: 'https://www.linkedin.com/in/hariharan-k-8986632b6/',
    description: 'Professional network & opportunities',
  },
  {
    name: 'Instagram',
    icon: Instagram,
    href: 'https://www.instagram.com/harihrxn_?igsh=MTl3Y3BiODR1ZWRveA%3D%3D&utm_source=qr',
    description: 'Frames, stills & visual storytelling',
  },
  {
    name: 'Email',
    icon: Mail,
    href: 'mailto:kmharimng@gmail.com',
    description: 'Direct, end-to-end encrypted vibes (almost)',
  },
];

type GlobeTheme = 'light' | 'dark';

// -------------- 3D HOLOGRAPHIC GLOBE (R3F) --------------

const HolographicGlobe: React.FC = () => {
  // const { theme } = useTheme();
  const theme: GlobeTheme = 'dark';

  return (
    <div className="relative h-full w-full">
      {/* Soft glow behind the globe */}
      <div className="pointer-events-none absolute inset-0 rounded-[32px] bg-[radial-gradient(circle_at_20%_0%,rgba(96,165,250,0.4),transparent_55%),radial-gradient(circle_at_80%_100%,rgba(45,212,191,0.35),transparent_55%)] blur-3xl opacity-60" />

      <motion.div
        className="relative h-full w-full rounded-[32px] border border-white/5 bg-gradient-to-b from-background/40 via-background/10 to-background/60 backdrop-blur-2xl overflow-hidden"
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        whileHover={{ scale: 1.01 }}
      >
        <Canvas camera={{ position: [0, 0, 2.5], fov: 50 }}>
          <HolographicGlobeScene theme={theme} />
        </Canvas>

        {/* HUD overlay */}
        <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-4 text-xs text-muted-foreground/70">
          <div className="flex items-center justify-between gap-2">
            <span className="rounded-full border border-white/10 bg-black/40 px-3 py-1 font-mono uppercase tracking-[0.2em] text-[0.6rem]">
              SIGNAL GRID ONLINE
            </span>
            <span className="font-mono text-[0.6rem]">
              LATENCY &lt; 180ms
            </span>
          </div>
          <div className="flex justify-between text-[0.65rem] font-mono">
            <span>SECURE CHANNEL: ACTIVE</span>
            <span>NODE: @portfolio-contact</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

interface HolographicGlobeSceneProps {
  theme: GlobeTheme;
}

const HolographicGlobeScene: React.FC<HolographicGlobeSceneProps> = ({ theme }) => {
  const meshRef = useRef<THREE.Mesh | null>(null);
  const pointsRef = useRef<THREE.Points | null>(null);
  const ringRef = useRef<THREE.Mesh | null>(null);

  useFrame((_state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.22 * delta;
      meshRef.current.rotation.x += 0.04 * delta;
    }
    if (pointsRef.current) {
      pointsRef.current.rotation.y -= 0.12 * delta;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= 0.3 * delta;
    }
  });

  const particles = useMemo(() => {
    const count = 650;
    const positions = new Float32Array(count * 3);
    const p = new THREE.Vector3();
    const sphere = new THREE.SphereGeometry(1.08, 64, 64);

    const positionAttr = sphere.getAttribute('position');
    const len = positionAttr.count;

    for (let i = 0; i < count; i++) {
      const idx = i % len;
      p.fromBufferAttribute(positionAttr, idx);
      positions[i * 3] = p.x;
      positions[i * 3 + 1] = p.y;
      positions[i * 3 + 2] = p.z;
    }
    return positions;
  }, []);

  return (
    <>
      {theme === 'dark' && (
        <>
          {/* Outer particle shell */}
          <Points ref={pointsRef} positions={particles} stride={3}>
            <PointMaterial
              transparent
              color="var(--accent-1)"
              size={0.015}
              sizeAttenuation
              depthWrite={false}
            />
          </Points>

          {/* Central holographic sphere */}
          <Sphere ref={meshRef} args={[1, 64, 64]}>
            <meshStandardMaterial
              color="#050712"
              emissive="var(--accent-2)"
              emissiveIntensity={0.9}
              roughness={0.35}
              metalness={0.2}
              wireframe
            />
          </Sphere>

          {/* Rotating ring */}
          <mesh ref={ringRef} rotation={[Math.PI / 2.4, 0, 0]}>
            <torusGeometry args={[1.25, 0.02, 16, 128]} />
            <meshStandardMaterial
              emissive="var(--accent-1)"
              emissiveIntensity={1}
              color="#0f172a"
            />
          </mesh>

          {/* Scanline */}
          <mesh rotation={[0, 0, 0]}>
            <cylinderGeometry args={[1.08, 1.08, 0.02, 64]} />
            <meshBasicMaterial color="var(--accent-2)" transparent opacity={0.25} />
          </mesh>

          <pointLight color="var(--accent-1)" intensity={1.8} position={[0, 1.2, 2]} />
          <pointLight color="var(--accent-2)" intensity={1.6} position={[0, -1.2, -2]} />
          <spotLight
            position={[2.5, 2.5, 4]}
            angle={0.45}
            penumbra={0.6}
            intensity={1.1}
          />
        </>
      )}

      {theme === 'light' && (
        <Sphere ref={meshRef} args={[1, 32, 32]}>
          <meshBasicMaterial color="var(--text-primary)" wireframe />
        </Sphere>
      )}

      <ambientLight intensity={theme === 'dark' ? 0.15 : 0.5} />
    </>
  );
};

// -------------- FUTURISTIC INPUTS --------------

interface FuturisticInputProps {
  name: keyof FormInputs;
  label: string;
  type?: string;
  required?: boolean;
  register: UseFormRegister<FormInputs>;
  errors: FieldErrors<FormInputs>;
}

const FuturisticInput: React.FC<FuturisticInputProps> = ({
  register,
  name,
  label,
  type = 'text',
  required,
  errors,
}) => {
  const fieldError = errors[name];

  return (
    <motion.div
      className="relative z-0 mb-6"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-accent-1/0 via-accent-1/10 to-transparent opacity-0 blur-xl transition-opacity peer-focus-within:opacity-100" />
      <input
        type={type}
        id={name}
        {...register(name, required ? { required: `${label} is required` } : {})}
        className="block w-full border-0 border-b-2 border-muted-foreground/40 bg-transparent px-0 py-2.5 text-lg text-text-primary outline-none ring-0 transition-all placeholder-transparent focus:border-accent-1"
        placeholder=" "
      />
      <label
        htmlFor={name}
        className="pointer-events-none absolute top-3 origin-[0] -translate-y-0 scale-100 text-lg text-muted-foreground transition-all duration-300 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:-translate-y-6 peer-focus:scale-75 peer-focus:text-accent-1"
      >
        {label}
      </label>
      {fieldError && (
        <p className="mt-1 text-sm text-red-500">{String(fieldError.message)}</p>
      )}
    </motion.div>
  );
};

// -------------- TILT WRAPPER FOR CARDS --------------

interface TiltProps {
  children: React.ReactNode;
  intensity?: number;
  className?: string;
}

const TiltCard: React.FC<TiltProps> = ({ children, intensity = 18, className }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 120, damping: 12 });
  const springY = useSpring(y, { stiffness: 120, damping: 12 });

  const rotateX = useTransform(springY, [-1, 1], [intensity, -intensity]);
  const rotateY = useTransform(springX, [-1, 1], [-intensity, intensity]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = (e.clientX - rect.left) / rect.width;
    const dy = (e.clientY - rect.top) / rect.height;
    x.set(dx * 2 - 1);
    y.set(dy * 2 - 1);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      style={{ rotateX, rotateY }}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      transition={{ type: 'spring', stiffness: 120, damping: 12 }}
    >
      {children}
    </motion.div>
  );
};

// -------------- MAIN CONTACT COMPONENT --------------

const Contact: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('Establish Connection');
  const [loadingMessages] = useState<string[]>([
    'Connecting node…',
    'Encrypting payload…',
    'Routing packets…',
    'Handshake in progress…',
  ]);
  const [loadingIndex, setLoadingIndex] = useState(0);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormInputs>();

  const onSubmit: SubmitHandler<FormInputs> = async (data) => {
    setIsSubmitting(true);
    setLoadingIndex(0);

    const interval = setInterval(() => {
      setLoadingIndex((prev) => {
        if (prev >= loadingMessages.length - 1) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 800);

    try {
      const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(data),
      });

      clearInterval(interval);

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      setIsSent(true);
      setSubmitStatus('Connection Established!');
      reset();
    } catch (error) {
      console.error('Failed to send message:', error);
      setSubmitStatus('Connection Failed');
    } finally {
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSent(false);
        setSubmitStatus('Establish Connection');
      }, 3000);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden px-6 py-24">
      {/* Animated background particles */}
      <ParticlesBackground />

      {/* Subtle radial spotlight */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(96,165,250,0.25),transparent_60%),radial-gradient(circle_at_bottom,_rgba(45,212,191,0.18),transparent_55%)] opacity-70" />

      {/* Decorative grid lines */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.15)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.12)_1px,transparent_1px)] bg-[size:90px_90px] opacity-20" />

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-14">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mb-4 inline-flex items-center gap-3 rounded-full border border-white/10 bg-black/40 px-4 py-1.5 text-xs font-mono uppercase tracking-[0.25em] text-muted-foreground">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/80 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Live Connection Portal
          </div>
          <h1 className="mb-4 bg-gradient-to-r from-sky-400 via-emerald-300 to-cyan-400 bg-clip-text text-4xl font-bold text-transparent md:text-5xl lg:text-6xl">
            Establish a Secure Creative Link
          </h1>
          <p className="mx-auto max-w-2xl text-base text-muted-foreground md:text-lg">
            Share your idea, project, or story. I&apos;ll respond with direction,
            design and cinematic thinking—no matter where you are on the map.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs text-muted-foreground">
            <span className="rounded-full border border-white/10 bg-black/40 px-3 py-1 font-mono">
              Avg. Response: &lt; 24 hours
            </span>
            <span className="rounded-full border border-white/10 bg-black/40 px-3 py-1 font-mono">
              Preferred: film, web, storytelling
            </span>
          </div>
        </motion.div>

        {/* Split layout */}
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1.2fr)]">
          {/* Left: Globe + Form */}
          <div className="flex flex-col gap-8">
            <div className="h-64 w-full md:h-80 lg:h-96">
              <HolographicGlobe />
            </div>

            <TiltCard intensity={10} className="transform-gpu">
              <motion.form
                onSubmit={handleSubmit(onSubmit)}
                className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-background/70 via-background/40 to-background/80 p-8 shadow-[0_0_80px_rgba(15,23,42,0.9)] backdrop-blur-2xl"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
              >
                {/* Gradient border glow */}
                <div className="pointer-events-none absolute inset-0 rounded-3xl border border-transparent bg-[radial-gradient(circle_at_0%_0%,rgba(56,189,248,0.25),transparent_55%),radial-gradient(circle_at_100%_100%,rgba(74,222,128,0.22),transparent_55%)] opacity-40 mix-blend-screen" />

                {/* Matrix lines overlay */}
                <div className="pointer-events-none absolute inset-px rounded-[22px] bg-[linear-gradient(to_bottom,rgba(148,163,184,0.16)_1px,transparent_1px)] bg-[size:100%_32px] opacity-20" />

                <div className="relative space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="text-2xl font-semibold">Send a Secure Message</h3>
                      <p className="text-sm text-muted-foreground">
                        Your message will be routed through a priority channel.
                      </p>
                    </div>
                    <div className="flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-xs font-mono text-emerald-300">
                      <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
                      Channel: Stable
                    </div>
                  </div>

                  <FuturisticInput
                    name="name"
                    label="Your Name"
                    register={register}
                    errors={errors}
                    required
                  />

                  <FuturisticInput
                    name="email"
                    label="Your Email"
                    type="email"
                    register={register}
                    errors={errors}
                    required
                  />

                  <motion.div
                    className="relative z-0 mb-2"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: 0.05 }}
                  >
                    <textarea
                      id="message"
                      {...register('message', { required: 'Message is required' })}
                      className="peer block w-full resize-none border-0 border-b-2 border-muted-foreground/40 bg-transparent px-0 py-2.5 text-lg text-text-primary outline-none ring-0 transition-all placeholder-transparent focus:border-accent-1"
                      placeholder=" "
                      rows={4}
                    />
                    <label
                      htmlFor="message"
                      className="pointer-events-none absolute top-3 origin-[0] -translate-y-0 scale-100 text-lg text-muted-foreground transition-all duration-300 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:-translate-y-6 peer-focus:scale-75 peer-focus:text-accent-1"
                    >
                      Your Message
                    </label>
                    {errors.message && (
                      <p className="mt-1 text-sm text-red-500">
                        {errors.message.message}
                      </p>
                    )}
                  </motion.div>

                  <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <Button
                      type="submit"
                      size="lg"
                      className="group relative w-full overflow-hidden md:w-auto"
                      disabled={isSubmitting || isSent}
                    >
                      {/* Button glow */}
                      <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_0%_0%,rgba(59,130,246,0.4),transparent_55%),radial-gradient(circle_at_100%_100%,rgba(45,212,191,0.4),transparent_55%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                      <span className="relative flex items-center gap-2" aria-live="polite">
                        <AnimatePresence mode="wait" initial={false}>
                          {isSubmitting ? (
                            <motion.span
                              key="loading"
                              initial={{ opacity: 0, y: -10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: 10 }}
                              className="flex items-center gap-2"
                            >
                              <Loader className="h-5 w-5 animate-spin" />
                              <span>{loadingMessages[loadingIndex]}</span>
                            </motion.span>
                          ) : isSent ? (
                            <motion.span
                              key="sent"
                              initial={{ opacity: 0, y: -10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: 10 }}
                              className="flex items-center gap-2"
                            >
                              <CheckCircle className="h-5 w-5" />
                              <span>{submitStatus}</span>
                            </motion.span>
                          ) : (
                            <motion.span
                              key="idle"
                              initial={{ opacity: 0, y: -10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: 10 }}
                              className="flex items-center gap-2"
                            >
                              <Send className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:rotate-6" />
                              <span>{submitStatus}</span>
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </span>
                    </Button>

                    <p className="max-w-xs text-xs text-muted-foreground">
                      No spam. No automated newsletters. Just a direct response from me
                      about your project or question.
                    </p>
                  </div>
                </div>
              </motion.form>
            </TiltCard>
          </div>

          {/* Right: Social / Network Channels */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="flex flex-col gap-6"
          >
            <div className="space-y-3">
              <h3 className="text-2xl font-semibold">Network Channels</h3>
              <p className="text-sm text-muted-foreground">
                Prefer async communication? Reach out on any of these platforms. I&apos;m
                actively monitoring these channels for new collaborations, film ideas and
                interesting problems to solve.
              </p>

              <div className="grid grid-cols-2 gap-2 text-[0.7rem] text-muted-foreground">
                <div className="rounded-xl border border-white/10 bg-black/40 px-3 py-2 font-mono">
                  MODE: <span className="text-emerald-300">COLLAB-READY</span>
                </div>
                <div className="rounded-xl border border-white/10 bg-black/40 px-3 py-2 font-mono">
                  TIME ZONE: <span className="text-sky-300">IST (UTC+5:30)</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              {socialLinks.map((link, index) => (
                <TiltCard
                  key={link.name}
                  intensity={8}
                  className="transform-gpu"
                >
                  <motion.a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.35 + index * 0.08 }}
                    whileHover={{
                      scale: 1.02,
                    }}
                    whileTap={{
                      scale: 0.985,
                    }}
                    className="group relative flex cursor-pointer items-center gap-4 overflow-hidden rounded-2xl border border-white/8 bg-gradient-to-r from-background/80 via-background/60 to-background/80 p-4 backdrop-blur-xl transition-all duration-300 hover:border-accent-1/60"
                  >
                    {/* Animated accent bar */}
                    <motion.div
                      className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-sky-400 via-emerald-400 to-cyan-300"
                      initial={{ scaleY: 0 }}
                      whileHover={{ scaleY: 1 }}
                      transition={{ duration: 0.35 }}
                      style={{ originY: 0.5 }}
                    />

                    {/* Glow overlay */}
                    <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <div className="absolute inset-y-0 right-[-40%] w-1/2 bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.35),transparent_60%)] blur-3xl" />
                    </div>

                    <div className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-slate-900 via-slate-900/40 to-slate-800 text-primary transition-all duration-300 group-hover:border-accent-1/70 group-hover:text-accent-1">
                      <link.icon className="h-6 w-6" />
                    </div>

                    <div className="relative flex-1">
                      <div className="flex items-center justify-between gap-3">
                        <h4 className="text-base font-semibold">{link.name}</h4>
                        <span className="text-[0.7rem] font-mono uppercase tracking-[0.15em] text-muted-foreground">
                          Tap to open
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {link.description}
                      </p>
                    </div>
                  </motion.a>
                </TiltCard>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;

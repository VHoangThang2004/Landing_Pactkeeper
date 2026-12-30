import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';

/**
 * Fixed ambient spotlight that follows the pointer across the 9×7 tactical grid.
 * Uses requestAnimationFrame + CSS custom properties (zero React re-renders).
 */
export function TacticalGridSpotlight() {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (prefersReduced) return;
    const el = ref.current;
    if (!el) return;

    let raf = 0;
    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.25;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      targetX = e.clientX;
      targetY = e.clientY;
      if (!raf) {
        raf = window.requestAnimationFrame(() => {
          raf = 0;
          el.style.setProperty('--pk-mx', `${targetX}px`);
          el.style.setProperty('--pk-my', `${targetY}px`);
          el.style.opacity = '1';
        });
      }
    };

    const onLeave = () => {
      el.style.opacity = '0';
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerleave', onLeave);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [prefersReduced]);

  if (prefersReduced) return null;

  return <div ref={ref} aria-hidden="true" className="pk-grid-spotlight" />;
}

/**
 * Time Sight Scroll Progress Bar anchored to the top of the viewport.
 */
export function TimeSightScrollBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 inset-x-0 h-[3px] z-50 pointer-events-none"
      style={{ backgroundColor: 'color-mix(in srgb, var(--color-border) 35%, transparent)' }}
    >
      <motion.div
        className="h-full origin-left"
        style={{
          scaleX,
          background:
            'linear-gradient(90deg, var(--color-info) 0%, var(--color-accent) 65%, #fde69e 100%)',
          boxShadow: '0 0 12px color-mix(in srgb, var(--color-accent) 70%, transparent)',
        }}
      />
    </div>
  );
}

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  accentColor?: string;
  maxTilt?: number;
  glareOpacity?: number;
}

/**
 * 3D Perspective Tilt + Holographic Foil Sheen card (inspired by Unity 8_UnitConfigNew).
 */
export function TiltCard({
  children,
  className = '',
  accentColor = '#f2bf4e',
  maxTilt = 9,
  glareOpacity = 0.24,
}: TiltCardProps) {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const [hovered, setHovered] = useState(false);

  const smoothRotateX = useSpring(rotateX, { stiffness: 260, damping: 24 });
  const smoothRotateY = useSpring(rotateY, { stiffness: 260, damping: 24 });

  const glareBg = useMotionTemplate`radial-gradient(circle 220px at ${glareX}% ${glareY}%, ${accentColor}55 0%, rgba(255,255,255,0.18) 28%, transparent 72%)`;

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rotateY.set((px - 0.5) * maxTilt * 2);
    rotateX.set((0.5 - py) * maxTilt * 2);
    glareX.set(px * 100);
    glareY.set(py * 100);
  };

  const handleLeave = () => {
    setHovered(false);
    rotateX.set(0);
    rotateY.set(0);
  };

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={className}
      style={{ perspective: 900 }}
    >
      <motion.div
        style={{
          rotateX: smoothRotateX,
          rotateY: smoothRotateY,
          transformStyle: 'preserve-3d',
        }}
        className="relative w-full h-full"
      >
        {children}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] z-20 transition-opacity duration-200"
          style={{
            background: glareBg,
            opacity: hovered ? glareOpacity : 0,
            mixBlendMode: 'screen',
          }}
        />
      </motion.div>
    </div>
  );
}

interface MagneticWrapProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

/**
 * Subtle magnetic hover pull for primary CTAs.
 */
export function MagneticWrap({ children, className = '', strength = 7 }: MagneticWrapProps) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const smoothX = useSpring(x, { stiffness: 320, damping: 22 });
  const smoothY = useSpring(y, { stiffness: 320, damping: 22 });

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const dy = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  };

  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ x: smoothX, y: smoothY }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

interface RevealBlockProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Crisp blur-to-sharp entrance when scrolling into view.
 */
export function RevealBlock({ children, className = '', delay = 0 }: RevealBlockProps) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18, filter: 'blur(4px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.52, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  Expand,
  Images,
  ShieldCheck,
} from 'lucide-react';
import { Button } from '@astryxdesign/core/Button';
import { HERO_SLIDES } from '../data/gameData';
import { useLanguage } from '../i18n/LanguageContext';
import { AmbientParticles } from './AmbientParticles';
import { MagneticWrap, TiltCard } from './MotionPrimitives';

interface HeroSectionProps {
  onDownloadClick: () => void;
  onGalleryClick: (index: number) => void;
  latestVersion?: string;
}

const SLIDE_INTERVAL_MS = 4600;

export function HeroSection({
  onDownloadClick,
  onGalleryClick,
  latestVersion,
}: HeroSectionProps) {
  const { lang, t } = useLanguage();
  const [slideIdx, setSlideIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [paused]);

  const currentSlide = HERO_SLIDES[slideIdx];
  const prevSlide = () =>
    setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const nextSlide = () => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative min-h-[96dvh] flex flex-col justify-end pt-28 pb-10 md:pb-14 overflow-hidden"
    >
      {/* Full-Bleed Continuous Ken Burns Game Art Stage with Scroll Parallax */}
      <motion.div
        style={{ y: bgParallaxY }}
        className="absolute inset-0 z-0 pointer-events-none"
      >
        <AnimatePresence mode="sync">
          <motion.img
            key={currentSlide.src}
            src={currentSlide.src}
            alt=""
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 0.42, scale: 1.0 }}
            exit={{ opacity: 0, scale: 1.03 }}
            transition={{ duration: 1.4, ease: 'easeInOut' }}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        </AnimatePresence>

        {/* Cinematic Vignette & Theme-Aware Scrim */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, color-mix(in srgb, var(--color-background-body) 94%, transparent) 0%, color-mix(in srgb, var(--color-background-body) 68%, transparent) 55%, color-mix(in srgb, var(--color-background-body) 42%, transparent) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, color-mix(in srgb, var(--color-background-body) 72%, transparent) 0%, transparent 35%, color-mix(in srgb, var(--color-background-body) 96%, transparent) 100%)',
          }}
        />
      </motion.div>

      {/* Floating Golden & Arcane Cyan Dust Motes */}
      <AmbientParticles />

      {/* Main Editorial Grid */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Editorial Identity & CTA */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-7 space-y-5"
          >
            {/* Royal Crest Brand Mark */}
            <div className="flex items-center gap-3.5">
              <div
                className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl p-1.5 shrink-0 flex items-center justify-center"
                style={{
                  backgroundColor: 'var(--color-background-card)',
                  border: '1px solid var(--color-border-emphasized)',
                  boxShadow: 'var(--shadow-med)',
                }}
              >
                <img
                  src="/assets/ui/pactkeeper_logo.png"
                  alt="Pactkeeper Royal Crest"
                  className="w-full h-full object-contain pixel-art pk-logo-glow"
                />
              </div>
              <div className="leading-tight">
                <span className="pk-brand-title font-extrabold text-lg sm:text-xl pk-gold-text block">
                  PACTKEEPER
                </span>
                <span
                  className="text-xs font-mono uppercase tracking-[0.18em]"
                  style={{ color: 'var(--color-text-secondary)' }}
                >
                  {lang === 'vi' ? 'Game Chiến Thuật RPG 1v1' : '2-Player Online Strategy RPG'}
                </span>
              </div>
            </div>

            <h1 className="font-display font-extrabold text-4xl sm:text-5xl xl:text-[56px] leading-[1.12] tracking-tight">
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="block"
                  style={{ color: 'var(--color-text-primary)' }}
                >
                  {t.hero.titleLine1}
                </motion.span>
              </span>
              <span className="block overflow-hidden mt-1.5">
                <motion.span
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className="pk-gold-shimmer block"
                >
                  {t.hero.titleLine2}
                </motion.span>
              </span>
            </h1>

            <div className="pk-diamond-divider">
              <span className="pk-diamond-divider-node" />
            </div>

            <p
              className="text-base sm:text-lg pk-prose-copy"
              style={{ color: 'var(--color-text-secondary)' }}
            >
              {t.hero.subtitle}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <MagneticWrap>
                <div className="pk-primary-cta pk-cta-sweep">
                  <Button
                    variant="primary"
                    size="lg"
                    onClick={onDownloadClick}
                    icon={<Download className="w-5 h-5" />}
                    label={`${t.hero.ctaPrimary} · ${latestVersion ? `v${latestVersion}` : t.hero.ctaSub}`}
                  />
                </div>
              </MagneticWrap>

              <Button
                variant="secondary"
                size="lg"
                onClick={() => onGalleryClick(slideIdx)}
                icon={<Images className="w-4 h-4" />}
                label={t.hero.ctaSecondary}
              />
            </div>

            {/* Trust Strip */}
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-x-5 gap-y-2.5 pt-2">
              {t.hero.trust.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 text-xs font-semibold"
                  style={{ color: 'var(--color-text-secondary)' }}
                >
                  <ShieldCheck
                    className="w-4 h-4 shrink-0"
                    style={{ color: 'var(--color-icon-accent)' }}
                  />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Floating Scene Showcase Deck with 3D Tilt & Foil Sheen */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-5"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <TiltCard maxTilt={6} glareOpacity={0.22} className="rounded-2xl">
              <div className="pk-crest-frame rounded-2xl p-2">
              <div className="relative rounded-xl overflow-hidden bg-[#070A14] aspect-[16/10] group">
                <AnimatePresence mode="sync">
                  <motion.img
                    key={currentSlide.src}
                    src={currentSlide.src}
                    alt={currentSlide.caption[lang]}
                    initial={{ opacity: 0, scale: 1.07 }}
                    animate={{ opacity: 1, scale: 1.0 }}
                    exit={{ opacity: 0, scale: 1.02 }}
                    transition={{ duration: 0.85, ease: 'easeInOut' }}
                    onClick={() => onGalleryClick(slideIdx)}
                    className="absolute inset-0 w-full h-full object-cover cursor-pointer"
                  />
                </AnimatePresence>

                <div className="absolute inset-0 bg-gradient-to-t from-[#070A14]/92 via-transparent to-[#070A14]/30 pointer-events-none" />

                {/* Top Tag + Expand */}
                <div className="absolute top-3 inset-x-3 flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-[#070A14]/80 backdrop-blur border border-[#F2BF4E]/45 text-[#F2BF4E] font-mono text-[11px] font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8] animate-pulse" />
                    {currentSlide.tag}
                  </span>

                  <button
                    type="button"
                    onClick={() => onGalleryClick(slideIdx)}
                    aria-label={t.hero.ctaSecondary}
                    className="w-8 h-8 rounded-lg bg-[#070A14]/75 backdrop-blur border border-white/20 text-slate-100 hover:border-[#F2BF4E] hover:text-[#F2BF4E] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <Expand className="w-4 h-4" />
                  </button>
                </div>

                {/* Prev / Next */}
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Previous scene"
                  className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#070A14]/75 border border-white/20 text-white hover:bg-[#F2BF4E] hover:text-[#070A14] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next scene"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#070A14]/75 border border-white/20 text-white hover:bg-[#F2BF4E] hover:text-[#070A14] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>

                {/* Caption + 6 Progress Bars */}
                <div className="absolute bottom-3 inset-x-3.5 space-y-2">
                  <div className="flex items-end justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[10px] font-mono uppercase tracking-widest text-slate-300">
                        {t.hero.showcaseCaption}
                      </p>
                      <p className="text-sm font-bold text-white truncate">
                        {currentSlide.caption[lang]}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-[#F2BF4E] bg-[#070A14]/80 px-2 py-0.5 rounded border border-[#F2BF4E]/35 shrink-0">
                      0{slideIdx + 1} / 0{HERO_SLIDES.length}
                    </span>
                  </div>

                  <div
                    className="grid gap-1.5"
                    style={{
                      gridTemplateColumns: `repeat(${HERO_SLIDES.length}, minmax(0, 1fr))`,
                    }}
                  >
                    {HERO_SLIDES.map((s, i) => (
                      <button
                        key={s.src}
                        type="button"
                        onClick={() => setSlideIdx(i)}
                        aria-label={`Scene ${i + 1}`}
                        className="h-1 rounded-full bg-white/25 overflow-hidden cursor-pointer"
                      >
                        {i === slideIdx ? (
                          <motion.div
                            key={`${slideIdx}-${paused}`}
                            initial={{ width: '0%' }}
                            animate={{ width: '100%' }}
                            transition={{
                              duration: paused ? 0.2 : SLIDE_INTERVAL_MS / 1000,
                              ease: 'linear',
                            }}
                            className="h-full bg-[#F2BF4E]"
                          />
                        ) : (
                          <div
                            className={`h-full ${
                              i < slideIdx ? 'w-full bg-[#F2BF4E]/60' : 'w-0'
                            }`}
                          />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            </TiltCard>
          </motion.div>
        </div>
      </div>

      {/* Scroll-Down Editorial Cue */}
      <div className="relative z-10 mt-10 flex justify-center">
        <a
          href="#combat"
          className="inline-flex flex-col items-center gap-1 text-[11px] font-mono uppercase tracking-[0.25em] opacity-75 hover:opacity-100 transition-opacity"
          style={{ color: 'var(--color-text-secondary)' }}
        >
          <span>{lang === 'vi' ? 'Cuộn xuống khám phá' : 'Scroll to Explore'}</span>
          <ChevronDown
            className="w-4 h-4 animate-bounce"
            style={{ color: 'var(--color-icon-accent)' }}
          />
        </a>
      </div>
    </section>
  );
}

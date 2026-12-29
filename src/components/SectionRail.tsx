import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { useLanguage } from '../i18n/LanguageContext';

export interface SectionNode {
  id: string;
  num: string;
  label: { en: string; vi: string };
}

/**
 * Logical player-first journey:
 * 01 Home -> 02 Combat & Arena -> 03 Units & Classes -> 04 World & Lore -> 05 Events & News -> 06 Media & FAQ
 */
export const SECTION_NODES: SectionNode[] = [
  { id: 'top', num: '01', label: { en: 'Home', vi: 'Trang Chủ' } },
  { id: 'combat', num: '02', label: { en: 'Gameplay', vi: 'Lối Chơi' } },
  { id: 'classes', num: '03', label: { en: 'Roster', vi: 'Tướng & Hệ' } },
  { id: 'world', num: '04', label: { en: 'World & Lore', vi: 'Thế Giới' } },
  { id: 'chronicles', num: '05', label: { en: 'Events & News', vi: 'Sự Kiện & Tin' } },
  { id: 'media-faq', num: '06', label: { en: 'Start & FAQ', vi: 'Tải & FAQ' } },
];

const NAV_OFFSET_PX = 80;
const SCROLL_ACTIVATION_OFFSET_PX = 140;

export function useActiveSection() {
  const [activeId, setActiveId] = useState('top');
  const lockUntilRef = useRef(0);

  const navigateToSection = useCallback((id: string) => {
    setActiveId(id);
    lockUntilRef.current = Date.now() + 750;

    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const target = document.getElementById(id);
    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY - NAV_OFFSET_PX;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    let rafId = 0;

    const computeActive = () => {
      rafId = 0;
      if (Date.now() < lockUntilRef.current) return;

      const scrollY = window.scrollY;
      if (scrollY < 40) {
        setActiveId('top');
        return;
      }

      const docHeight = document.documentElement.scrollHeight;
      if (window.innerHeight + scrollY >= docHeight - 24) {
        setActiveId(SECTION_NODES[SECTION_NODES.length - 1].id);
        return;
      }

      const probeY = scrollY + SCROLL_ACTIVATION_OFFSET_PX;
      let current = SECTION_NODES[0].id;

      for (const node of SECTION_NODES) {
        const el = document.getElementById(node.id);
        if (!el) continue;
        const elTop = el.getBoundingClientRect().top + scrollY;
        if (elTop <= probeY) {
          current = node.id;
        }
      }

      setActiveId(current);
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(computeActive);
      }
    };

    computeActive();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, []);

  return { activeId, navigateToSection };
}

interface SectionRailProps {
  activeId: string;
  onNavigate: (id: string) => void;
}

export function SectionRail({ activeId, onNavigate }: SectionRailProps) {
  const { lang } = useLanguage();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <>
      <motion.div
        style={{
          scaleX,
          transformOrigin: '0% 50%',
          background: 'linear-gradient(90deg, var(--color-info), var(--color-accent))',
        }}
        className="fixed top-0 inset-x-0 h-[2px] z-[60] pointer-events-none"
      />

      <nav
        aria-label={lang === 'vi' ? 'Điều hướng mục trang' : 'Section navigation'}
        className="hidden xl:flex fixed right-4 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-1 p-1.5 rounded-2xl backdrop-blur-md"
        style={{
          backgroundColor: 'color-mix(in srgb, var(--color-background-card) 86%, transparent)',
          border: '1px solid var(--color-border-emphasized)',
          boxShadow: 'var(--shadow-med)',
        }}
      >
        {SECTION_NODES.map((node) => {
          const isActive = activeId === node.id;
          const showTooltip = hoveredId === node.id;

          return (
            <div key={node.id} className="relative flex items-center">
              {/* Floating label tooltip on hover/focus (never blocks clicks) */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-full mr-3 whitespace-nowrap text-[11px] font-mono font-semibold uppercase tracking-wider px-2.5 py-1.5 rounded-lg transition-all duration-150"
                style={{
                  opacity: showTooltip ? 1 : 0,
                  transform: showTooltip ? 'translateX(0)' : 'translateX(6px)',
                  backgroundColor: 'var(--color-background-card)',
                  border: '1px solid var(--color-border-emphasized)',
                  color: isActive ? 'var(--color-text-accent)' : 'var(--color-text-primary)',
                  boxShadow: 'var(--shadow-med)',
                }}
              >
                {node.num} · {node.label[lang]}
              </span>

              <button
                type="button"
                onClick={() => onNavigate(node.id)}
                onMouseEnter={() => setHoveredId(node.id)}
                onMouseLeave={() => setHoveredId((prev) => (prev === node.id ? null : prev))}
                onFocus={() => setHoveredId(node.id)}
                onBlur={() => setHoveredId((prev) => (prev === node.id ? null : prev))}
                aria-label={`${node.num} ${node.label[lang]}`}
                aria-current={isActive ? 'true' : undefined}
                title={`${node.num} · ${node.label[lang]}`}
                className="relative w-9 h-8 rounded-xl flex items-center justify-center font-mono text-[11px] font-bold transition-all duration-150 cursor-pointer active:scale-95"
                style={{
                  backgroundColor: isActive
                    ? 'var(--color-accent)'
                    : showTooltip
                      ? 'var(--color-accent-muted)'
                      : 'transparent',
                  color: isActive
                    ? 'var(--color-on-accent)'
                    : showTooltip
                      ? 'var(--color-text-accent)'
                      : 'var(--color-text-secondary)',
                  boxShadow: isActive
                    ? '0 0 12px color-mix(in srgb, var(--color-accent) 45%, transparent)'
                    : 'none',
                }}
              >
                {node.num}
              </button>
            </div>
          );
        })}
      </nav>
    </>
  );
}

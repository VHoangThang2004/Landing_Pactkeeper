import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Flame,
  Footprints,
  Layers,
  Shield,
  Sparkles,
} from 'lucide-react';
import { Badge } from '@astryxdesign/core/Badge';
import { Card } from '@astryxdesign/core/Card';
import type { UnitRosterItem } from '../data/gameData';
import { useLanguage } from '../i18n/LanguageContext';
import { RevealBlock, TiltCard } from './MotionPrimitives';

type RosterFilter = 'all' | 'starter' | 'unlock';

interface ClassesRosterSectionProps {
  units: UnitRosterItem[];
  selectedUnitId: string;
  onSelectUnitId: (id: string) => void;
  rateUpUnitIds?: string[];
}

export function ClassesRosterSection({
  units,
  selectedUnitId,
  onSelectUnitId,
  rateUpUnitIds = [],
}: ClassesRosterSectionProps) {
  const { lang, t } = useLanguage();
  const [filter, setFilter] = useState<RosterFilter>('all');
  const [slideDir, setSlideDir] = useState(1);
  const [kitSelection, setKitSelection] = useState<{ unitId: string; idx: number }>({
    unitId: selectedUnitId,
    idx: 0,
  });

  const rateUpSet = new Set(rateUpUnitIds);

  const selectedInCurrentFilter = units
    .filter((u) => (filter === 'starter' ? u.starter : filter === 'unlock' ? !u.starter : true))
    .some((u) => u.id === selectedUnitId);

  const effectiveFilter: RosterFilter =
    !selectedInCurrentFilter && units.some((u) => u.id === selectedUnitId) ? 'all' : filter;

  const visibleUnits = units.filter((u) => {
    if (effectiveFilter === 'starter') return u.starter;
    if (effectiveFilter === 'unlock') return !u.starter;
    return true;
  });

  const activeUnit =
    visibleUnits.find((u) => u.id === selectedUnitId) ?? visibleUnits[0] ?? units[0];
  const currentIdx = visibleUnits.findIndex((u) => u.id === activeUnit.id);

  const activeKitIdx = kitSelection.unitId === activeUnit.id ? kitSelection.idx : 0;
  const activeKit = activeUnit.kits[activeKitIdx] ?? activeUnit.kits[0];
  const isDualClass = activeUnit.kits.length > 1;
  const isRateUp = rateUpSet.has(activeUnit.id);

  const cycleUnit = (delta: number) => {
    if (visibleUnits.length <= 1) return;
    setSlideDir(delta);
    const nextIdx = (currentIdx + delta + visibleUnits.length) % visibleUnits.length;
    onSelectUnitId(visibleUnits[nextIdx].id);
  };

  const starterCount = units.filter((u) => u.starter).length;
  const unlockCount = units.length - starterCount;

  const filterLabels: Record<RosterFilter, { en: string; vi: string }> = {
    all: { en: `All Units (${units.length})`, vi: `Tất Cả (${units.length})` },
    starter: { en: `Free at Login (${starterCount})`, vi: `Tặng Sẵn (${starterCount})` },
    unlock: { en: `Collectible (${unlockCount})`, vi: `Mở Khóa (${unlockCount})` },
  };

  return (
    <section
      id="classes"
      className="py-20 md:py-28 relative overflow-hidden"
      style={{ borderTop: '1px solid var(--color-border)' }}
    >
      {/* Oversized Theatrical Watermark (Counter-Parallax Glide) */}
      <div className="absolute inset-x-0 top-24 flex justify-center overflow-hidden pointer-events-none">
        <AnimatePresence mode="wait">
          <motion.span
            key={activeUnit.id}
            initial={{ opacity: 0, x: -slideDir * 44 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: slideDir * 44 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="pk-watermark text-[18vw] lg:text-[150px] whitespace-nowrap"
          >
            {activeUnit.characterName}
          </motion.span>
        </AnimatePresence>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Filter Bar */}
        <RevealBlock className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-10">
          <div className="min-w-0 flex-1">
            <span className="pk-eyebrow">
              03 · {lang === 'vi' ? 'ĐỘI HÌNH TƯỚNG' : 'TACTICAL ROSTER'}
            </span>
            <h2 className="pk-section-title font-bold text-3xl sm:text-4xl mt-2">
              {t.classes.title}
            </h2>
          </div>

          <div
            className="inline-flex flex-nowrap items-center gap-1 p-1 rounded-xl shrink-0 self-start lg:self-auto"
            style={{
              backgroundColor: 'var(--color-background-card)',
              border: '1px solid var(--color-border)',
            }}
          >
            {(Object.keys(filterLabels) as RosterFilter[]).map((key) => {
              const selected = effectiveFilter === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setFilter(key);
                    const nextList = units.filter((u) =>
                      key === 'starter' ? u.starter : key === 'unlock' ? !u.starter : true,
                    );
                    if (nextList[0] && !nextList.some((u) => u.id === selectedUnitId)) {
                      onSelectUnitId(nextList[0].id);
                    }
                  }}
                  className="relative px-3.5 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                  style={{
                    color: selected
                      ? 'var(--color-on-accent)'
                      : 'var(--color-text-secondary)',
                  }}
                >
                  {selected && (
                    <motion.span
                      layoutId="pk-roster-filter"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-lg"
                      style={{ backgroundColor: 'var(--color-accent)' }}
                    />
                  )}
                  <span className="relative z-10">{filterLabels[key][lang]}</span>
                </button>
              );
            })}
          </div>
        </RevealBlock>

        {/* Clean Single-View Character Introduction Card */}
        <Card variant="default" padding={6} width="100%">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            {/* Left Official Character Portrait Card (3D Holographic Foil) */}
            <div className="lg:col-span-5 flex flex-col items-center text-center relative">
              <TiltCard
                accentColor={activeUnit.accentColor}
                maxTilt={10}
                glareOpacity={0.32}
                className="w-full max-w-[270px] aspect-[3/4] rounded-2xl"
              >
                <div
                  className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl"
                  style={{
                    background: `radial-gradient(circle at 50% 35%, ${activeUnit.accentColor}30 0%, var(--color-background-surface) 80%)`,
                    border: `1px solid color-mix(in srgb, ${activeUnit.accentColor} 45%, var(--color-border-emphasized))`,
                    boxShadow: `0 18px 40px -16px ${activeUnit.accentColor}55`,
                  }}
                >
                {visibleUnits.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => cycleUnit(-1)}
                      aria-label="Previous unit"
                      className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full flex items-center justify-center cursor-pointer backdrop-blur-sm"
                      style={{
                        backgroundColor: 'color-mix(in srgb, var(--color-background-card) 82%, transparent)',
                        border: '1px solid var(--color-border-emphasized)',
                        color: 'var(--color-text-primary)',
                      }}
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => cycleUnit(1)}
                      aria-label="Next unit"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full flex items-center justify-center cursor-pointer backdrop-blur-sm"
                      style={{
                        backgroundColor: 'color-mix(in srgb, var(--color-background-card) 82%, transparent)',
                        border: '1px solid var(--color-border-emphasized)',
                        color: 'var(--color-text-primary)',
                      }}
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}

                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeUnit.id}
                    src={activeUnit.portrait}
                    alt={activeUnit.name[lang]}
                    initial={{ opacity: 0, x: slideDir * 24, scale: 1.04 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: -slideDir * 24, scale: 0.97 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full h-full object-cover object-top"
                  />
                </AnimatePresence>

                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#070A14]/90 via-[#070A14]/35 to-transparent pointer-events-none" />

                {isRateUp && (
                  <div className="absolute top-3 right-3 z-10">
                    <Badge
                      variant="error"
                      icon={<Flame className="w-3 h-3" />}
                      label="RATE-UP"
                    />
                  </div>
                )}

                <div className="absolute bottom-3 inset-x-3 flex items-center justify-between gap-2 z-10">
                  <span
                    className="font-mono text-[11px] font-bold px-2.5 py-0.5 rounded-full backdrop-blur-sm"
                    style={{
                      backgroundColor: 'rgba(7, 10, 20, 0.72)',
                      border: '1px solid rgba(255, 255, 255, 0.16)',
                      color: '#F8FAFC',
                    }}
                  >
                    {activeUnit.shortTag[lang]}
                  </span>
                  <span
                    className="font-mono text-[11px] px-2.5 py-0.5 rounded-full backdrop-blur-sm"
                    style={{
                      backgroundColor: 'rgba(7, 10, 20, 0.72)',
                      border: '1px solid rgba(255, 255, 255, 0.16)',
                      color: '#CBD5E1',
                    }}
                  >
                    0{currentIdx + 1} / 0{visibleUnits.length}
                  </span>
                </div>
                </div>
              </TiltCard>

              <div className="mt-4">
                <h3
                  className="font-display font-bold text-2xl sm:text-3xl"
                  style={{ color: 'var(--color-text-primary)' }}
                >
                  {activeUnit.name[lang]}
                </h3>
                <p
                  className="text-sm font-semibold mt-1"
                  style={{ color: 'var(--color-text-accent)' }}
                >
                  {activeUnit.role[lang]}
                </p>
              </div>
            </div>

            {/* Right Concise Character Summary */}
            <div className="lg:col-span-7 lg:min-h-[320px] flex flex-col justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeUnit.id}-${activeKit.classId}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-4"
                >
                  {/* Unlock / Class Status Badges + Inline Dual-Class Switcher (Zero Layout Shift) */}
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge
                        variant={activeUnit.starter ? 'success' : 'warning'}
                        label={
                          activeUnit.starter
                            ? t.classes.starterBadge
                            : activeUnit.unlockHint?.[lang] ?? t.classes.unlockBadge
                        }
                      />
                      <Badge variant="neutral" label={activeKit.className[lang]} />
                    </div>

                    {isDualClass && (
                      <div className="inline-flex items-center gap-2">
                        <span
                          className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider"
                          style={{ color: 'var(--color-text-secondary)' }}
                        >
                          <Layers className="w-3 h-3" />
                          {lang === 'vi' ? 'Đa Hệ' : 'Style'}
                        </span>
                        <div
                          className="inline-flex items-center gap-1 p-0.5 rounded-lg"
                          style={{
                            backgroundColor: 'var(--color-background-surface)',
                            border: '1px solid var(--color-border)',
                          }}
                        >
                          {activeUnit.kits.map((kit, idx) => {
                            const selected = idx === activeKitIdx;
                            return (
                              <button
                                key={kit.classId}
                                type="button"
                                onClick={() => setKitSelection({ unitId: activeUnit.id, idx })}
                                className="px-2.5 py-1 rounded-md text-xs font-bold transition-colors cursor-pointer"
                                style={{
                                  backgroundColor: selected ? 'var(--color-accent)' : 'transparent',
                                  color: selected
                                    ? 'var(--color-on-accent)'
                                    : 'var(--color-text-secondary)',
                                }}
                              >
                                {kit.className[lang].split(' ')[0]}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Brief Bio / Playstyle Summary */}
                  <p
                    className="text-base sm:text-lg pk-prose-copy"
                    style={{ color: 'var(--color-text-primary)' }}
                  >
                    {activeUnit.summary[lang]}
                  </p>

                  {/* Signature Passive */}
                  <div
                    className="rounded-xl p-5"
                    style={{
                      backgroundColor: 'var(--color-accent-muted)',
                      border: '1px solid var(--color-border-emphasized)',
                    }}
                  >
                    <div
                      className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider font-bold mb-1.5"
                      style={{ color: 'var(--color-text-accent)' }}
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>
                        {t.classes.passiveLabel}: {activeUnit.passive.name}
                      </span>
                    </div>
                    <p
                      className="text-sm sm:text-base leading-relaxed"
                      style={{ color: 'var(--color-text-primary)' }}
                    >
                      {activeUnit.passive.description[lang]}
                    </p>
                  </div>

                  {/* Signature Kit Summary (3D Flip when switching Dual-Class Style) */}
                  <div style={{ perspective: 900 }}>
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={`${activeUnit.id}-kit-${activeKit.classId}`}
                        initial={{ opacity: 0, rotateX: -14, y: 6 }}
                        animate={{ opacity: 1, rotateX: 0, y: 0 }}
                        exit={{ opacity: 0, rotateX: 14, y: -6 }}
                        transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                        className="grid sm:grid-cols-2 gap-3.5 items-stretch"
                      >
                        <div
                          className="rounded-xl p-4 h-full flex flex-col pk-glow-card"
                          style={{
                            backgroundColor: 'var(--color-background-surface)',
                            border: '1px solid var(--color-border)',
                          }}
                        >
                          <div
                            className="flex items-center gap-2 text-xs font-mono font-bold mb-1.5"
                            style={{ color: 'var(--color-text-info)' }}
                          >
                            <Footprints className="w-4 h-4 shrink-0" />
                            <span>{activeKit.moveSkill.name}</span>
                          </div>
                          <p
                            className="text-xs sm:text-sm leading-relaxed flex-1"
                            style={{ color: 'var(--color-text-secondary)' }}
                          >
                            {activeKit.moveSkill.description[lang]}
                          </p>
                        </div>

                        <div
                          className="rounded-xl p-4 h-full flex flex-col pk-glow-card"
                          style={{
                            backgroundColor: 'var(--color-background-surface)',
                            border: '1px solid var(--color-border)',
                          }}
                        >
                          <div
                            className="flex items-center gap-2 text-xs font-mono font-bold mb-1.5"
                            style={{ color: 'var(--color-text-accent)' }}
                          >
                            <Shield className="w-4 h-4 shrink-0" />
                            <span>{activeKit.classSkill.name}</span>
                          </div>
                          <p
                            className="text-xs sm:text-sm leading-relaxed flex-1"
                            style={{ color: 'var(--color-text-secondary)' }}
                          >
                            {activeKit.classSkill.description[lang]}
                          </p>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Card>

        {/* Bottom 7-Unit Portrait Rail Selector */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
          {visibleUnits.map((unit) => {
            const selected = unit.id === activeUnit.id;
            const unitRateUp = rateUpSet.has(unit.id);
            return (
              <button
                key={unit.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => onSelectUnitId(unit.id)}
                className="group relative flex items-center gap-2.5 p-2 rounded-xl transition-all cursor-pointer"
                style={{
                  backgroundColor: selected
                    ? 'var(--color-accent-muted)'
                    : 'var(--color-background-card)',
                  border: selected
                    ? '1px solid var(--color-accent)'
                    : '1px solid var(--color-border)',
                  boxShadow: selected ? 'var(--shadow-low)' : 'none',
                }}
              >
                <div
                  className="relative w-10 h-10 rounded-lg overflow-hidden shrink-0"
                  style={{
                    border: selected
                      ? '1px solid var(--color-accent)'
                      : '1px solid var(--color-border)',
                  }}
                >
                  <img
                    src={unit.portrait}
                    alt={unit.name[lang]}
                    className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform"
                  />
                </div>
                <div className="min-w-0 flex-1 text-left">
                  <div className="flex items-center gap-1.5">
                    <span
                      className="text-xs font-bold truncate"
                      style={{
                        color: selected ? 'var(--color-text-accent)' : 'var(--color-text-primary)',
                      }}
                    >
                      {unit.characterName}
                    </span>
                    {unitRateUp && (
                      <span
                        className="px-1.5 py-0.2 rounded-full text-[9px] font-mono font-bold uppercase shrink-0"
                        style={{
                          backgroundColor: 'var(--color-error)',
                          color: '#fff',
                        }}
                      >
                        UP
                      </span>
                    )}
                  </div>
                  <div
                    className="text-[10px] font-mono truncate"
                    style={{ color: 'var(--color-text-secondary)' }}
                  >
                    {unit.shortTag[lang]}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

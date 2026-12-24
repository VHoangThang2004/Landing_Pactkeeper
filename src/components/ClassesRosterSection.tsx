import { useEffect, useState } from 'react';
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
  const [activeKitIdx, setActiveKitIdx] = useState(0);

  const rateUpSet = new Set(rateUpUnitIds);

  useEffect(() => {
    const inCurrentFilter = units
      .filter((u) => (filter === 'starter' ? u.starter : filter === 'unlock' ? !u.starter : true))
      .some((u) => u.id === selectedUnitId);
    if (!inCurrentFilter && units.some((u) => u.id === selectedUnitId)) {
      setFilter('all');
    }
  }, [selectedUnitId, filter, units]);

  const visibleUnits = units.filter((u) => {
    if (filter === 'starter') return u.starter;
    if (filter === 'unlock') return !u.starter;
    return true;
  });

  const activeUnit =
    visibleUnits.find((u) => u.id === selectedUnitId) ?? visibleUnits[0] ?? units[0];
  const currentIdx = visibleUnits.findIndex((u) => u.id === activeUnit.id);

  useEffect(() => {
    setActiveKitIdx(0);
  }, [activeUnit.id]);

  const activeKit = activeUnit.kits[activeKitIdx] ?? activeUnit.kits[0];
  const isDualClass = activeUnit.kits.length > 1;
  const isRateUp = rateUpSet.has(activeUnit.id);

  const cycleUnit = (delta: number) => {
    if (visibleUnits.length <= 1) return;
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
      {/* Oversized Theatrical Watermark */}
      <div className="absolute inset-x-0 top-24 flex justify-center overflow-hidden pointer-events-none">
        <AnimatePresence mode="wait">
          <motion.span
            key={activeUnit.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.35 }}
            className="pk-watermark text-[18vw] lg:text-[150px] whitespace-nowrap"
          >
            {activeUnit.name.en.split(' ')[0]}
          </motion.span>
        </AnimatePresence>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-10">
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
              const selected = filter === key;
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
        </div>

        {/* Clean Single-View Character Introduction Card */}
        <Card variant="default" padding={6} width="100%">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            {/* Left Character Pedestal */}
            <div className="lg:col-span-5 flex flex-col items-center text-center relative">
              <div
                className="relative w-full max-w-[300px] aspect-square rounded-2xl flex items-center justify-center overflow-hidden"
                style={{
                  background: `radial-gradient(circle at 50% 45%, ${activeUnit.accentColor}2A 0%, var(--color-background-surface) 72%)`,
                  border: '1px solid var(--color-border-emphasized)',
                }}
              >
                {visibleUnits.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => cycleUnit(-1)}
                      aria-label="Previous unit"
                      className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full flex items-center justify-center cursor-pointer"
                      style={{
                        backgroundColor: 'var(--color-background-card)',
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
                      className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full flex items-center justify-center cursor-pointer"
                      style={{
                        backgroundColor: 'var(--color-background-card)',
                        border: '1px solid var(--color-border-emphasized)',
                        color: 'var(--color-text-primary)',
                      }}
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}

                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${activeUnit.id}-${activeKit.classId}`}
                    initial={{ opacity: 0, scale: 0.9, x: 20 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.92, x: -20 }}
                    transition={{ duration: 0.28 }}
                    className="relative w-48 h-48 flex items-center justify-center"
                  >
                    <img
                      src={activeKit.frame}
                      alt=""
                      className="absolute inset-0 w-full h-full object-contain opacity-90"
                    />
                    <img
                      src={activeUnit.sprite}
                      alt={activeUnit.name[lang]}
                      className="relative w-32 h-32 object-contain pixel-art drop-shadow-2xl"
                    />
                  </motion.div>
                </AnimatePresence>

                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                  <Badge
                    variant={activeUnit.starter ? 'success' : 'warning'}
                    label={
                      activeUnit.starter
                        ? t.classes.starterBadge
                        : activeUnit.unlockHint?.[lang] ?? t.classes.unlockBadge
                    }
                  />
                  {isRateUp && (
                    <Badge
                      variant="error"
                      icon={<Flame className="w-3 h-3" />}
                      label="RATE-UP"
                    />
                  )}
                </div>

                <div className="absolute bottom-3 inset-x-3 flex justify-center">
                  <span
                    className="font-mono text-[11px] px-2.5 py-0.5 rounded-full"
                    style={{
                      backgroundColor: 'var(--color-background-card)',
                      border: '1px solid var(--color-border)',
                      color: 'var(--color-text-secondary)',
                    }}
                  >
                    0{currentIdx + 1} / 0{visibleUnits.length}
                  </span>
                </div>
              </div>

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

                {isDualClass && (
                  <div className="mt-3 inline-flex flex-col items-center gap-1.5">
                    <span
                      className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider"
                      style={{ color: 'var(--color-text-secondary)' }}
                    >
                      <Layers className="w-3 h-3" />
                      {lang === 'vi' ? 'Lối Chơi Đa Hệ' : 'Dual-Class Style'}
                    </span>
                    <div
                      className="inline-flex items-center gap-1 p-1 rounded-xl"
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
                            onClick={() => setActiveKitIdx(idx)}
                            className="px-3 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer"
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
            </div>

            {/* Right Concise Character Summary */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeUnit.id}-${activeKit.classId}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-4"
                >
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

                  {/* Signature Kit Summary (No Numeric Clutter) */}
                  <div className="grid sm:grid-cols-2 gap-3.5 items-stretch">
                    <div
                      className="rounded-xl p-4 h-full flex flex-col"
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
                      className="rounded-xl p-4 h-full flex flex-col"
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
            const unitKit = unit.kits[0];
            const unitRateUp = rateUpSet.has(unit.id);
            return (
              <button
                key={unit.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => onSelectUnitId(unit.id)}
                className="group relative flex items-center gap-2.5 p-2.5 rounded-xl transition-all cursor-pointer"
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
                {unitRateUp && (
                  <span
                    className="absolute -top-1.5 -right-1.5 px-1.5 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase"
                    style={{
                      backgroundColor: 'var(--color-error)',
                      color: '#fff',
                    }}
                  >
                    UP
                  </span>
                )}
                <div className="relative w-9 h-9 flex items-center justify-center shrink-0">
                  <img
                    src={unitKit.frame}
                    alt=""
                    className="absolute inset-0 w-full h-full object-contain opacity-85"
                  />
                  <img
                    src={unit.sprite}
                    alt={unit.name[lang]}
                    className="relative w-7 h-7 object-contain pixel-art group-hover:scale-110 transition-transform"
                  />
                </div>
                <div className="min-w-0 text-left">
                  <div
                    className="text-xs font-bold truncate"
                    style={{
                      color: selected ? 'var(--color-text-accent)' : 'var(--color-text-primary)',
                    }}
                  >
                    {unit.name.en.split(' ')[0]}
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

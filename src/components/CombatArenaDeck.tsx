import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BookOpen,
  Crosshair,
  ExternalLink,
  Eye,
  Gift,
  Scale,
  Server,
  ShieldCheck,
  Swords,
  Trophy,
  Users,
  Wifi,
  Zap,
} from 'lucide-react';
import { Badge } from '@astryxdesign/core/Badge';
import { Button } from '@astryxdesign/core/Button';
import { Card } from '@astryxdesign/core/Card';
import { RANK_TIERS } from '../data/gameData';
import type { LegalDocId } from '../data/legalPolicies';
import { useLanguage } from '../i18n/LanguageContext';
import { RevealBlock } from './MotionPrimitives';

type CombatTab = 'timeline' | 'modes' | 'fairness';

interface CombatArenaDeckProps {
  onOpenLegal: (doc: LegalDocId) => void;
  enableTopUpStore?: boolean;
}

export function CombatArenaDeck({ onOpenLegal, enableTopUpStore = true }: CombatArenaDeckProps) {
  const { lang, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<CombatTab>('timeline');
  const [selectedRankIdx, setSelectedRankIdx] = useState(3);

  const topupUrl = (import.meta.env.VITE_TOPUP_URL as string | undefined)?.trim();

  const pillarIcons = [Eye, Zap, Crosshair];
  const modeIcons = [Trophy, Swords, Users, BookOpen];
  const fairnessIcons = [Scale, Gift, Server, Wifi];

  const tabs: { id: CombatTab; icon: typeof Eye; label: { en: string; vi: string } }[] = [
    {
      id: 'timeline',
      icon: Eye,
      label: { en: 'Time Sight & Timeline', vi: 'Thời Nhãn & Timeline' },
    },
    {
      id: 'modes',
      icon: Trophy,
      label: { en: '4 Modes & 7-Tier Rank', vi: '4 Chế Độ & 7 Bậc Rank' },
    },
    {
      id: 'fairness',
      icon: ShieldCheck,
      label: { en: 'Fair Play & Server', vi: 'Công Bằng & Server' },
    },
  ];

  return (
    <section
      id="combat"
      className="py-20 md:py-28 relative"
      style={{
        backgroundColor: 'var(--color-background-surface)',
        borderTop: '1px solid var(--color-border)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Single-Row Non-Wrapping Segmented Deck Tabs */}
        <RevealBlock className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-10">
          <div className="min-w-0 flex-1">
            <span className="pk-eyebrow">
              02 · {lang === 'vi' ? 'CƠ CHẾ & ĐẤU TRƯỜNG' : 'COMBAT & ARENA DECK'}
            </span>
            <h2 className="pk-section-title font-bold text-2xl sm:text-3xl lg:whitespace-nowrap mt-2">
              {activeTab === 'timeline'
                ? t.timeline.title
                : activeTab === 'modes'
                  ? t.modes.title
                  : t.fairness.title}
            </h2>
          </div>

          <div
            className="inline-flex flex-nowrap items-center gap-1 p-1 rounded-xl shrink-0 self-start lg:self-auto overflow-x-auto max-w-full"
            style={{
              backgroundColor: 'var(--color-background-card)',
              border: '1px solid var(--color-border)',
            }}
          >
            {tabs.map((tab) => {
              const selected = activeTab === tab.id;
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id)}
                  className="relative inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                  style={{
                    color: selected
                      ? 'var(--color-on-accent)'
                      : 'var(--color-text-secondary)',
                  }}
                >
                  {selected && (
                    <motion.span
                      layoutId="pk-combat-deck-tab"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-lg"
                      style={{ backgroundColor: 'var(--color-accent)' }}
                    />
                  )}
                  <Icon className="relative z-10 w-3.5 h-3.5 shrink-0" />
                  <span className="relative z-10">{tab.label[lang]}</span>
                </button>
              );
            })}
          </div>
        </RevealBlock>

        <AnimatePresence mode="wait">
          {activeTab === 'timeline' && (
            <motion.div
              key="timeline"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24 }}
              className="space-y-6"
            >
              <p
                className="text-sm sm:text-base pk-prose-copy"
                style={{ color: 'var(--color-text-secondary)' }}
              >
                {t.timeline.subtitle}
              </p>

              <div className="grid md:grid-cols-3 gap-5 items-stretch">
                {t.timeline.pillars.map((pillar, i) => {
                  const Icon = pillarIcons[i];
                  return (
                    <div
                      key={pillar.title}
                      className="pk-card pk-glow-card p-5 h-full flex flex-col"
                    >
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center mb-3.5 shrink-0"
                        style={{
                          backgroundColor: 'var(--color-accent-muted)',
                          color: 'var(--color-icon-accent)',
                        }}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3
                        className="font-display font-bold text-base sm:text-lg mb-2"
                        style={{ color: 'var(--color-text-primary)' }}
                      >
                        {pillar.title}
                      </h3>
                      <p
                        className="text-sm leading-relaxed flex-1"
                        style={{ color: 'var(--color-text-secondary)' }}
                      >
                        {pillar.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {activeTab === 'modes' && (
            <motion.div
              key="modes"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24 }}
              className="space-y-8"
            >
              <p
                className="text-sm sm:text-base pk-prose-copy"
                style={{ color: 'var(--color-text-secondary)' }}
              >
                {t.modes.subtitle}
              </p>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
                {t.modes.list.map((mode, idx) => {
                  const Icon = modeIcons[idx];
                  return (
                    <Card key={mode.name} variant="default" padding={5} width="100%">
                      <div className="h-full flex flex-col">
                        <div className="flex items-center justify-between gap-2 mb-4">
                          <div
                            className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                            style={{
                              backgroundColor: 'var(--color-accent-muted)',
                              color: 'var(--color-icon-accent)',
                            }}
                          >
                            <Icon className="w-5 h-5" />
                          </div>
                          <Badge variant="neutral" label={mode.tag} />
                        </div>
                        <h3
                          className="font-display font-bold text-base sm:text-lg mb-2"
                          style={{ color: 'var(--color-text-primary)' }}
                        >
                          {mode.name}
                        </h3>
                        <p
                          className="text-sm leading-relaxed flex-1"
                          style={{ color: 'var(--color-text-secondary)' }}
                        >
                          {mode.desc}
                        </p>
                      </div>
                    </Card>
                  );
                })}
              </div>

              <Card variant="default" padding={6} width="100%">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
                  <div>
                    <h3
                      className="font-display font-bold text-xl"
                      style={{ color: 'var(--color-text-primary)' }}
                    >
                      {t.modes.ladderTitle}
                    </h3>
                    <p className="text-xs sm:text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                      {t.modes.ladderSub}
                    </p>
                  </div>
                  <Badge
                    variant="yellow"
                    label={`${RANK_TIERS[selectedRankIdx].name} · ${RANK_TIERS[selectedRankIdx].lp}`}
                  />
                </div>

                {/* Animated Glowing Rank Progression Track */}
                <div
                  className="hidden lg:block relative h-1.5 rounded-full mb-5 overflow-hidden"
                  style={{ backgroundColor: 'var(--color-background-surface)' }}
                >
                  <motion.div
                    className="h-full rounded-full"
                    animate={{
                      width: `${((selectedRankIdx + 1) / RANK_TIERS.length) * 100}%`,
                    }}
                    transition={{ type: 'spring', stiffness: 280, damping: 28 }}
                    style={{
                      background: `linear-gradient(90deg, #94A3B8 0%, ${RANK_TIERS[selectedRankIdx].color} 100%)`,
                      boxShadow: `0 0 12px ${RANK_TIERS[selectedRankIdx].color}88`,
                    }}
                  />
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
                  {RANK_TIERS.map((tier, idx) => {
                    const selected = idx === selectedRankIdx;
                    const reached = idx <= selectedRankIdx;
                    return (
                      <motion.button
                        key={tier.name}
                        type="button"
                        whileHover={{ y: -3 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => setSelectedRankIdx(idx)}
                        className="rounded-xl p-4 text-center flex flex-col items-center justify-between transition-colors cursor-pointer"
                        style={{
                          backgroundColor: selected
                            ? 'var(--color-accent-muted)'
                            : 'var(--color-background-surface)',
                          border: selected
                            ? `1px solid ${tier.color}`
                            : reached
                              ? '1px solid var(--color-border-emphasized)'
                              : '1px solid var(--color-border)',
                          boxShadow: selected ? `0 10px 24px -10px ${tier.color}66` : 'none',
                        }}
                      >
                        <motion.div
                          animate={{ scale: selected ? 1.12 : 1 }}
                          transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                          className="w-10 h-10 rounded-full flex items-center justify-center font-display font-black text-sm border-2 mb-3"
                          style={{
                            borderColor: tier.color,
                            color: tier.color,
                            backgroundColor: `${tier.color}1C`,
                          }}
                        >
                          {tier.badge}
                        </motion.div>
                        <div
                          className="font-bold text-xs sm:text-sm leading-tight"
                          style={{ color: 'var(--color-text-primary)' }}
                        >
                          {tier.name}
                        </div>
                        <div
                          className="text-[11px] font-mono mt-1"
                          style={{ color: 'var(--color-text-secondary)' }}
                        >
                          {tier.lp}
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </Card>
            </motion.div>
          )}

          {activeTab === 'fairness' && (
            <motion.div
              key="fairness"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24 }}
              className="space-y-6"
            >
              <p
                className="text-sm sm:text-base pk-prose-copy"
                style={{ color: 'var(--color-text-secondary)' }}
              >
                {t.fairness.subtitle}
              </p>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
                {t.fairness.cards.map((card, i) => {
                  const Icon = fairnessIcons[i];
                  return (
                    <Card key={card.title} variant="default" padding={5} width="100%">
                      <div className="h-full flex flex-col">
                        <div
                          className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 shrink-0"
                          style={{
                            backgroundColor: 'var(--color-success-muted)',
                            color: 'var(--color-icon-success)',
                          }}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <h3
                          className="font-display font-bold text-base sm:text-lg mb-2"
                          style={{ color: 'var(--color-text-primary)' }}
                        >
                          {card.title}
                        </h3>
                        <p
                          className="text-sm leading-relaxed flex-1"
                          style={{ color: 'var(--color-text-secondary)' }}
                        >
                          {card.desc}
                        </p>
                      </div>
                    </Card>
                  );
                })}
              </div>

              <div className="pk-card px-5 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
                <p
                  className="text-sm text-center md:text-left font-medium"
                  style={{ color: 'var(--color-text-secondary)' }}
                >
                  {t.fairness.topupNote}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2.5 shrink-0">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => onOpenLegal('fair-play')}
                    icon={<ShieldCheck className="w-3.5 h-3.5" />}
                    label={t.fairness.policyBtn}
                  />
                  {!enableTopUpStore ? (
                    <Badge
                      variant="yellow"
                      label={lang === 'vi' ? 'Cổng Nạp Tạm Bảo Trì' : 'Top-Up Temporarily Paused'}
                    />
                  ) : topupUrl ? (
                    <Button
                      variant="secondary"
                      size="sm"
                      href={topupUrl}
                      target="_blank"
                      rel="noreferrer"
                      icon={<ExternalLink className="w-3.5 h-3.5" />}
                      label={t.fairness.topupBtn}
                    />
                  ) : (
                    <Badge variant="success" label="PayOS • VietQR Verified" />
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

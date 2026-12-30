import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Calendar, Flame, Newspaper, X } from 'lucide-react';
import { Badge } from '@astryxdesign/core/Badge';
import { Button } from '@astryxdesign/core/Button';
import { Card } from '@astryxdesign/core/Card';
import { IconButton } from '@astryxdesign/core/IconButton';
import {
  CHRONICLES,
  type ChronicleArticle,
  type ChronicleCategory,
} from '../data/chronicles';
import type { ActiveGachaBanner } from '../hooks/useActiveBanners';
import type { GameVersionReleaseEntry } from '../hooks/useGameVersion';
import { useLanguage } from '../i18n/LanguageContext';
import { BannerSpotlight } from './BannerSpotlight';
import { RevealBlock } from './MotionPrimitives';

type HubMode = 'banners' | 'news';
type FilterTab = 'all' | ChronicleCategory;

interface ChroniclesSectionProps {
  banners: ActiveGachaBanner[];
  isLiveBanners: boolean;
  enableGachaSummons?: boolean;
  releaseHistory?: GameVersionReleaseEntry[];
  onInspectUnit: (unitId: string) => void;
  onDownloadClick: () => void;
}

const MAX_LIVE_PATCH_ARTICLES = 5;

function toIsoDate(iso?: string): string {
  if (!iso) return new Date().toISOString().slice(0, 10);
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return iso.slice(0, 10);
  return parsed.toISOString().slice(0, 10);
}

function buildLivePatchArticles(history: GameVersionReleaseEntry[]): ChronicleArticle[] {
  return history.slice(0, MAX_LIVE_PATCH_ARTICLES).map((entry, idx) => {
    const rawLines = (entry.patchNotes ?? '')
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);

    const summaryText =
      rawLines.find((line) => !line.toLowerCase().startsWith('patch v')) ??
      rawLines[0] ??
      `Official release build v${entry.version} for Windows PC.`;

    const bodyLinesEn =
      rawLines.length > 0
        ? rawLines
        : [`Official release build v${entry.version} published for Windows PC.`];
    const bodyLinesVi =
      rawLines.length > 0
        ? rawLines
        : [`Phiên bản phát hành chính thức v${entry.version} dành cho Windows PC.`];

    return {
      id: `live-release-${entry.version}`,
      category: 'patch',
      date: toIsoDate(entry.releasedAtUtc),
      featured: idx === 0,
      isLive: true,
      image: idx === 0 ? '/assets/showcase/Background_Image_MainMenu.png' : '/assets/showcase/chapter4.png',
      title: {
        en: idx === 0 ? `Latest Release v${entry.version} — Patch Notes` : `Release v${entry.version} — Patch Notes`,
        vi: idx === 0 ? `Bản Phát Hành Mới Nhất v${entry.version} — Ghi Chú Cập Nhật` : `Phiên Bản v${entry.version} — Ghi Chú Cập Nhật`,
      },
      summary: {
        en: summaryText,
        vi: summaryText,
      },
      body: {
        en: bodyLinesEn,
        vi: bodyLinesVi,
      },
    };
  });
}

const CATEGORY_LABELS: Record<FilterTab, { en: string; vi: string }> = {
  all: { en: 'All', vi: 'Tất Cả' },
  event: { en: 'Events', vi: 'Sự Kiện' },
  patch: { en: 'Patch Notes', vi: 'Cập Nhật' },
  dev: { en: 'Dev Notes', vi: 'Nhật Ký Dev' },
};

const CATEGORY_BADGE_VARIANT: Record<ChronicleCategory, 'yellow' | 'info' | 'success'> = {
  patch: 'yellow',
  event: 'info',
  dev: 'success',
};

export function ChroniclesSection({
  banners,
  isLiveBanners,
  enableGachaSummons = true,
  releaseHistory = [],
  onInspectUnit,
  onDownloadClick,
}: ChroniclesSectionProps) {
  const { lang } = useLanguage();
  const [hubMode, setHubMode] = useState<HubMode>('banners');
  const [activeTab, setActiveTab] = useState<FilterTab>('all');
  const [featuredIdx, setFeaturedIdx] = useState(0);
  const [readingArticle, setReadingArticle] = useState<ChronicleArticle | null>(null);

  const articles = useMemo(() => {
    if (releaseHistory.length === 0) return CHRONICLES;
    const livePatches = buildLivePatchArticles(releaseHistory);
    const nonPatchStatic = CHRONICLES.filter((c) => c.category !== 'patch');
    return [...livePatches, ...nonPatchStatic];
  }, [releaseHistory]);

  const featuredList = articles.filter((c) => c.featured);
  const filteredList =
    activeTab === 'all' ? articles : articles.filter((c) => c.category === activeTab);

  useEffect(() => {
    if (hubMode !== 'news' || featuredList.length <= 1) return;
    const timer = window.setInterval(() => {
      setFeaturedIdx((prev) => (prev + 1) % featuredList.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [hubMode, featuredList.length]);

  useEffect(() => {
    if (!readingArticle) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setReadingArticle(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [readingArticle]);

  const activeFeatured = featuredList[featuredIdx % Math.max(1, featuredList.length)] ?? articles[0];

  const modeTabs: { id: HubMode; icon: typeof Flame; label: { en: string; vi: string } }[] = [
    {
      id: 'banners',
      icon: Flame,
      label: {
        en: `Summon Banners (${banners.length})`,
        vi: `Banner Sự Kiện (${banners.length})`,
      },
    },
    {
      id: 'news',
      icon: Newspaper,
      label: {
        en: 'News & Patch Notes',
        vi: 'Tin Tức & Cập Nhật',
      },
    },
  ];

  return (
    <section
      id="chronicles"
      className="py-20 md:py-28 relative"
      style={{ borderTop: '1px solid var(--color-border)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Header + Clear 2-Mode Switcher */}
        <RevealBlock className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-10">
          <div className="min-w-0 flex-1">
            <span className="pk-eyebrow">
              05 · {lang === 'vi' ? 'SỰ KIỆN & BẢN TIN' : 'EVENTS & DISPATCHES'}
            </span>
            <h2 className="pk-section-title font-bold text-3xl sm:text-4xl mt-2">
              {hubMode === 'banners'
                ? lang === 'vi'
                  ? 'Banner Triệu Hồi Đang Mở'
                  : 'Active Summon Banners'
                : lang === 'vi'
                  ? 'Tin Tức & Bản Cập Nhật Mới'
                  : 'Latest News & Patch Dispatches'}
            </h2>
            {hubMode === 'banners' && !enableGachaSummons && (
              <div className="mt-2.5">
                <Badge
                  variant="yellow"
                  label={
                    lang === 'vi'
                      ? 'Triệu hồi Gacha đang tạm dừng bảo trì'
                      : 'Gacha Summons Temporarily Paused for Maintenance'
                  }
                />
              </div>
            )}
          </div>

          <div
            className="inline-flex flex-nowrap items-center gap-1 p-1 rounded-xl shrink-0 self-start lg:self-auto"
            style={{
              backgroundColor: 'var(--color-background-card)',
              border: '1px solid var(--color-border)',
            }}
          >
            {modeTabs.map((tab) => {
              const selected = hubMode === tab.id;
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setHubMode(tab.id)}
                  className="relative inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                  style={{
                    color: selected
                      ? 'var(--color-on-accent)'
                      : 'var(--color-text-secondary)',
                  }}
                >
                  {selected && (
                    <motion.span
                      layoutId="pk-chronicles-hub-mode"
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
          {hubMode === 'banners' ? (
            <motion.div
              key="banners"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24 }}
            >
              <BannerSpotlight
                banners={banners}
                isLive={isLiveBanners}
                onInspectUnit={onInspectUnit}
                onDownloadClick={onDownloadClick}
              />
            </motion.div>
          ) : (
            <motion.div
              key="news"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24 }}
              className="grid lg:grid-cols-12 gap-7 items-stretch"
            >
              {/* Left: Featured Dispatch Carousel */}
              <div className="lg:col-span-6">
                <div
                  onClick={() => setReadingArticle(activeFeatured)}
                  className="group relative h-[380px] lg:h-[468px] rounded-2xl overflow-hidden pk-crest-frame cursor-pointer flex flex-col justify-end"
                >
                  <AnimatePresence mode="sync">
                    <motion.img
                      key={activeFeatured.id}
                      src={activeFeatured.image}
                      alt={activeFeatured.title[lang]}
                      initial={{ opacity: 0, scale: 1.06 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.7 }}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </AnimatePresence>

                  <div className="absolute inset-0 bg-gradient-to-t from-[#070A14]/95 via-[#070A14]/45 to-transparent" />

                  <div className="relative z-10 p-6 sm:p-7 space-y-3">
                    <div className="flex items-center gap-3">
                      <Badge
                        variant={CATEGORY_BADGE_VARIANT[activeFeatured.category]}
                        label={CATEGORY_LABELS[activeFeatured.category][lang]}
                      />
                      <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-300">
                        <Calendar className="w-3.5 h-3.5" />
                        {activeFeatured.date}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-white leading-snug group-hover:text-[#F2BF4E] transition-colors">
                      {activeFeatured.title[lang]}
                    </h3>
                    <p className="text-sm text-slate-300 line-clamp-2">
                      {activeFeatured.summary[lang]}
                    </p>

                    {/* Carousel Dots */}
                    <div
                      className="flex items-center gap-2 pt-2"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {featuredList.map((f, i) => (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => setFeaturedIdx(i)}
                          aria-label={`Featured ${i + 1}`}
                          className="h-1.5 rounded-full transition-all cursor-pointer"
                          style={{
                            width: i === featuredIdx ? '28px' : '10px',
                            backgroundColor:
                              i === featuredIdx ? '#F2BF4E' : 'rgba(255,255,255,0.3)',
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Category Filter + Article Feed */}
              <div className="lg:col-span-6 flex flex-col gap-3">
                <div
                  className="inline-flex flex-nowrap items-center gap-1 p-1 rounded-xl self-start overflow-x-auto max-w-full"
                  style={{
                    backgroundColor: 'var(--color-background-card)',
                    border: '1px solid var(--color-border)',
                  }}
                >
                  {(Object.keys(CATEGORY_LABELS) as FilterTab[]).map((tab) => {
                    const selected = activeTab === tab;
                    return (
                      <button
                        key={tab}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveTab(tab)}
                        className="relative px-3.5 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                        style={{
                          color: selected
                            ? 'var(--color-on-accent)'
                            : 'var(--color-text-secondary)',
                        }}
                      >
                        {selected && (
                          <motion.span
                            layoutId="pk-chronicles-cat-tab"
                            transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                            className="absolute inset-0 rounded-lg"
                            style={{ backgroundColor: 'var(--color-accent)' }}
                          />
                        )}
                        <span className="relative z-10">{CATEGORY_LABELS[tab][lang]}</span>
                      </button>
                    );
                  })}
                </div>

                <Card variant="default" padding={5} width="100%">
                  <div className="max-h-[372px] overflow-y-auto pr-2">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2 }}
                        className="divide-y"
                        style={{ borderColor: 'var(--color-border)' }}
                      >
                        {filteredList.map((article) => (
                          <button
                            key={article.id}
                            type="button"
                            onClick={() => setReadingArticle(article)}
                            className="group w-full py-3.5 first:pt-1 last:pb-1 text-left flex items-center justify-between gap-4 cursor-pointer"
                          >
                            <div className="min-w-0 space-y-1.5">
                              <div className="flex items-center gap-2.5 flex-wrap">
                                <Badge
                                  variant={CATEGORY_BADGE_VARIANT[article.category]}
                                  label={CATEGORY_LABELS[article.category][lang]}
                                />
                                {article.isLive && (
                                  <Badge variant="success" label="LIVE" />
                                )}
                                <span
                                  className="text-xs font-mono"
                                  style={{ color: 'var(--color-text-secondary)' }}
                                >
                                  {article.date}
                                </span>
                              </div>
                              <div
                                className="font-semibold text-sm sm:text-base truncate group-hover:underline"
                                style={{ color: 'var(--color-text-primary)' }}
                              >
                                {article.title[lang]}
                              </div>
                              <p
                                className="text-xs line-clamp-1"
                                style={{ color: 'var(--color-text-secondary)' }}
                              >
                                {article.summary[lang]}
                              </p>
                            </div>

                            <ArrowRight
                              className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-1"
                              style={{ color: 'var(--color-icon-accent)' }}
                            />
                          </button>
                        ))}
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </Card>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Chronicle Article Reader Modal */}
      {readingArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-md"
          style={{ backgroundColor: 'var(--color-overlay)' }}
          onClick={() => setReadingArticle(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl pk-card-elevated"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[21/9] bg-[#070A14]">
              <img
                src={readingArticle.image}
                alt={readingArticle.title[lang]}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute top-3 right-3">
                <IconButton
                  variant="secondary"
                  size="sm"
                  label="Close article"
                  icon={<X className="w-4 h-4" />}
                  onClick={() => setReadingArticle(null)}
                />
              </div>
              <div className="absolute bottom-3 left-5 flex items-center gap-2.5">
                <Badge
                  variant={CATEGORY_BADGE_VARIANT[readingArticle.category]}
                  icon={<Newspaper className="w-3 h-3" />}
                  label={CATEGORY_LABELS[readingArticle.category][lang]}
                />
                <span className="text-xs font-mono text-slate-200">{readingArticle.date}</span>
              </div>
            </div>

            <div className="p-6 sm:p-7 space-y-4">
              <h3
                className="font-display font-bold text-2xl leading-snug"
                style={{ color: 'var(--color-text-primary)' }}
              >
                {readingArticle.title[lang]}
              </h3>
              <div className="space-y-3 text-sm sm:text-base leading-relaxed">
                {readingArticle.body[lang].map((para) => (
                  <p key={para} style={{ color: 'var(--color-text-secondary)' }}>
                    {para}
                  </p>
                ))}
              </div>
              <div className="pt-3 flex justify-end">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setReadingArticle(null)}
                  label={lang === 'vi' ? 'Đóng bài viết' : 'Close Article'}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

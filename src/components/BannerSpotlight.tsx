import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Clock, Download, Flame, Gem, ShieldCheck, Sparkles, Swords } from 'lucide-react';
import { Badge } from '@astryxdesign/core/Badge';
import { Button } from '@astryxdesign/core/Button';
import type { ActiveGachaBanner } from '../hooks/useActiveBanners';
import { useLanguage } from '../i18n/LanguageContext';

interface BannerSpotlightProps {
  banners: ActiveGachaBanner[];
  isLive: boolean;
  onInspectUnit: (unitId: string) => void;
  onDownloadClick: () => void;
}

function formatRemainingTime(
  expiryIso: string | undefined,
  lang: 'en' | 'vi',
  nowMs: number,
): string | null {
  if (!expiryIso) return null;
  const target = new Date(expiryIso).getTime();
  if (Number.isNaN(target)) return null;
  const diff = target - nowMs;
  if (diff <= 0) {
    return lang === 'vi' ? 'Đã kết thúc' : 'Ended';
  }
  const totalMinutes = Math.floor(diff / 60000);
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  const mins = totalMinutes % 60;

  if (lang === 'vi') {
    return days > 0 ? `Còn ${days} ngày ${hours}g ${mins}p` : `Còn ${hours}g ${mins}p`;
  }
  return days > 0 ? `${days}d ${hours}h ${mins}m left` : `${hours}h ${mins}m left`;
}

function formatDateRange(
  startIso: string | undefined,
  expiryIso: string | undefined,
  lang: 'en' | 'vi',
): string | null {
  if (!startIso && !expiryIso) return null;
  const locale = lang === 'vi' ? 'vi-VN' : 'en-US';
  const fmt = (iso?: string) => {
    if (!iso) return '';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '';
    return d.toLocaleDateString(locale, { month: 'short', day: 'numeric', year: 'numeric' });
  };
  const s = fmt(startIso);
  const e = fmt(expiryIso);
  if (s && e) return `${s} – ${e}`;
  return e || s || null;
}

export function BannerSpotlight({
  banners,
  isLive,
  onInspectUnit,
  onDownloadClick,
}: BannerSpotlightProps) {
  const { lang } = useLanguage();
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    const timer = window.setInterval(() => setNowMs(Date.now()), 60000);
    return () => window.clearInterval(timer);
  }, []);

  if (banners.length === 0) return null;

  const safeIdx = selectedIdx < banners.length ? selectedIdx : 0;
  const active = banners[safeIdx] ?? banners[0];
  const countdown = formatRemainingTime(active.expiryDate, lang, nowMs);
  const dateRange = formatDateRange(active.startDate, active.expiryDate, lang);

  return (
    <div id="events" className="space-y-5">
      {/* Banner Selector Strip when multiple banners are active */}
      {banners.length > 1 && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {banners.map((b, idx) => {
            const selected = idx === safeIdx;
            return (
              <button
                key={b.id}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className="flex items-center gap-3 p-3 rounded-2xl text-left transition-all cursor-pointer"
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
                <div className="w-16 h-11 rounded-lg overflow-hidden bg-[#070A14] shrink-0">
                  <img src={b.image} alt={b.name} className="w-full h-full object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span
                      className="text-[10px] font-mono font-bold uppercase"
                      style={{
                        color: b.isLimited
                          ? 'var(--color-text-error)'
                          : 'var(--color-text-info)',
                      }}
                    >
                      {b.isLimited
                        ? lang === 'vi'
                          ? 'Rate-Up Giới Hạn'
                          : 'Limited Rate-Up'
                        : lang === 'vi'
                          ? 'Thường Trực'
                          : 'Permanent'}
                    </span>
                  </div>
                  <div
                    className="font-display font-bold text-sm truncate"
                    style={{ color: 'var(--color-text-primary)' }}
                  >
                    {b.name}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Main Active Banner Detail Card */}
      <div className="rounded-3xl overflow-hidden pk-crest-frame">
        <div
          className="grid lg:grid-cols-12 items-stretch"
          style={{ backgroundColor: 'var(--color-background-card)' }}
        >
          {/* Left: High-Res 16:9 Promo Artwork */}
          <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[340px] bg-[#070A14] overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.img
                key={active.id}
                src={active.image}
                alt={active.name}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="w-full h-full object-cover absolute inset-0"
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-[#070A14]/85 via-transparent to-[#070A14]/35" />

            <div className="relative z-10 p-4 sm:p-5 h-full flex flex-col justify-between">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <Badge
                  variant={active.isLimited ? 'error' : 'info'}
                  icon={
                    active.isLimited ? (
                      <Flame className="w-3.5 h-3.5" />
                    ) : (
                      <Sparkles className="w-3.5 h-3.5" />
                    )
                  }
                  label={
                    active.isLimited
                      ? lang === 'vi'
                        ? 'SỰ KIỆN RATE-UP GIỚI HẠN'
                        : 'LIMITED RATE-UP EVENT'
                      : lang === 'vi'
                        ? 'BANNER THƯỜNG TRỰC'
                        : 'PERMANENT BANNER'
                  }
                />

                {countdown && (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#070A14]/85 border border-[#F2BF4E]/45 text-[#F2BF4E] font-mono text-xs font-bold">
                    <Clock className="w-3.5 h-3.5" />
                    {countdown}
                  </span>
                )}
              </div>

              <div className="flex items-end justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-amber-300">
                    {active.isLimited
                      ? lang === 'vi'
                        ? 'TRIỆU HỒI TĂNG TỶ LỆ'
                        : 'FEATURED SUMMON'
                      : lang === 'vi'
                        ? 'KHO TRIỆU HỒI TIÊU CHUẨN'
                        : 'STANDARD SUMMON POOL'}
                  </p>
                  <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white truncate">
                    {active.name}
                  </h3>
                </div>
                {isLive && (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#070A14]/80 border border-emerald-400/40 text-emerald-300 font-mono text-[10px] font-bold shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    LIVE
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Right: Structured Rules, Drop Rates & CTAs */}
          <div className="lg:col-span-5 p-6 sm:p-7 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: 'var(--color-text-secondary)' }}
                >
                  {active.description}
                </p>
                {dateRange && (
                  <p
                    className="text-xs font-mono mt-2"
                    style={{ color: 'var(--color-text-accent)' }}
                  >
                    {lang === 'vi' ? 'Thời gian mở: ' : 'Event Window: '}
                    {dateRange}
                  </p>
                )}
              </div>

              {active.featuredItems.length > 0 ? (
                <div
                  className="rounded-xl p-4 space-y-2.5"
                  style={{
                    backgroundColor: 'var(--color-accent-muted)',
                    border: '1px solid var(--color-border-emphasized)',
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="text-xs font-mono font-bold uppercase tracking-wider"
                      style={{ color: 'var(--color-text-accent)' }}
                    >
                      {lang === 'vi' ? 'Tỷ Lệ Tăng Cường (Rate-Up)' : 'Featured Rate-Up'}
                    </span>
                    <Badge
                      variant="yellow"
                      label={`${active.totalFeaturedRatePercent}% TOTAL`}
                    />
                  </div>
                  <div className="space-y-1.5">
                    {active.featuredItems.map((item) => (
                      <div
                        key={`${item.type}-${item.definitionId}-${item.classId}`}
                        className="flex items-center justify-between text-xs"
                      >
                        <span
                          className="font-semibold"
                          style={{ color: 'var(--color-text-primary)' }}
                        >
                          {item.label}
                          {item.classLabel ? ` · ${item.classLabel}` : ''}
                        </span>
                        <span
                          className="font-mono font-bold"
                          style={{ color: 'var(--color-text-accent)' }}
                        >
                          {item.dropRatePercent}%
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div
                  className="rounded-xl p-4 text-xs leading-relaxed"
                  style={{
                    backgroundColor: 'var(--color-background-surface)',
                    border: '1px solid var(--color-border)',
                    color: 'var(--color-text-secondary)',
                  }}
                >
                  {lang === 'vi'
                    ? 'Bao gồm toàn bộ các tướng hiện có (Assassin, Tank, Warrior, Archer, Physician, Druid, Slayer) cùng hệ thống vũ khí & trinket. Vật phẩm trùng tự động quy đổi sang Gem.'
                    : 'Includes all available units (Assassin, Tank, Warrior, Archer, Physician, Druid, Slayer) plus weapons & trinkets. Duplicate pulls automatically convert into Gems.'}
                </div>
              )}

              {/* Pull Cost & Pity Metrics */}
              <div className="grid grid-cols-2 gap-2.5">
                <div
                  className="rounded-xl p-3"
                  style={{
                    backgroundColor: 'var(--color-background-surface)',
                    border: '1px solid var(--color-border)',
                  }}
                >
                  <div
                    className="flex items-center gap-1.5 text-[10px] font-mono uppercase"
                    style={{ color: 'var(--color-text-secondary)' }}
                  >
                    <Gem className="w-3.5 h-3.5" style={{ color: 'var(--color-icon-info)' }} />
                    {lang === 'vi' ? 'Chi Phí Quay' : 'Summon Cost'}
                  </div>
                  <div
                    className="text-xs sm:text-sm font-mono font-bold mt-1"
                    style={{ color: 'var(--color-text-primary)' }}
                  >
                    {active.singlePrice ?? 160} / {active.tenPrice ?? 1500} Gems
                  </div>
                </div>

                <div
                  className="rounded-xl p-3"
                  style={{
                    backgroundColor: 'var(--color-background-surface)',
                    border: '1px solid var(--color-border)',
                  }}
                >
                  <div
                    className="flex items-center gap-1.5 text-[10px] font-mono uppercase"
                    style={{ color: 'var(--color-text-secondary)' }}
                  >
                    <ShieldCheck
                      className="w-3.5 h-3.5"
                      style={{ color: 'var(--color-icon-success)' }}
                    />
                    {lang === 'vi' ? 'Bảo Hiểm (Pity)' : 'Pity Guarantee'}
                  </div>
                  <div
                    className="text-xs sm:text-sm font-mono font-bold mt-1"
                    style={{ color: 'var(--color-text-primary)' }}
                  >
                    {active.pityThreshold
                      ? lang === 'vi'
                        ? `${active.pityThreshold} Lượt Quay`
                        : `${active.pityThreshold} Pulls`
                      : lang === 'vi'
                        ? 'Tiêu Chuẩn'
                        : 'Standard'}
                  </div>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              {active.featuredUnitId ? (
                <div className="pk-primary-cta">
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => onInspectUnit(active.featuredUnitId!)}
                    icon={<Swords className="w-4 h-4" />}
                    label={lang === 'vi' ? 'Xem Chi Tiết Slayer' : 'Inspect Slayer Kit'}
                  />
                </div>
              ) : (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => onInspectUnit('slayer')}
                  icon={<Swords className="w-4 h-4" />}
                  label={lang === 'vi' ? 'Xem Tướng Slayer' : 'View Slayer'}
                />
              )}
              <Button
                variant={active.featuredUnitId ? 'secondary' : 'primary'}
                size="sm"
                onClick={onDownloadClick}
                icon={<Download className="w-4 h-4" />}
                label={lang === 'vi' ? 'Tải Game Để Quay' : 'Play & Summon'}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

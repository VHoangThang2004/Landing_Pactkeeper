import { useEffect, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Expand,
  HelpCircle,
  Images,
  LogIn,
  Minus,
  Monitor,
  Plus,
  Rocket,
  Swords,
} from 'lucide-react';
import { Badge } from '@astryxdesign/core/Badge';
import { Button } from '@astryxdesign/core/Button';
import { Card } from '@astryxdesign/core/Card';
import { HERO_SLIDES } from '../data/gameData';
import { useLanguage } from '../i18n/LanguageContext';
import { MagneticWrap, RevealBlock } from './MotionPrimitives';

interface MediaFaqSectionProps {
  onDownloadClick: () => void;
  onGalleryClick: (index: number) => void;
  latestVersion?: string;
}

type HubTab = 'gallery' | 'quickstart' | 'faq';

export function MediaFaqSection({ onDownloadClick, onGalleryClick, latestVersion }: MediaFaqSectionProps) {
  const { lang, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<HubTab>('quickstart');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqCount = t.faq.items.length;

  useEffect(() => {
    if (activeTab !== 'faq' || openFaq === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenFaq(null);
      } else if (e.key === 'ArrowRight') {
        setOpenFaq((prev) => (prev === null ? 0 : (prev + 1) % faqCount));
      } else if (e.key === 'ArrowLeft') {
        setOpenFaq((prev) => (prev === null ? 0 : (prev - 1 + faqCount) % faqCount));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeTab, openFaq, faqCount]);

  const stepIcons = [Download, LogIn, Swords];

  const tabs: { id: HubTab; icon: typeof Images; label: { en: string; vi: string } }[] = [
    { id: 'quickstart', icon: Rocket, label: { en: 'Quick Start & Specs', vi: 'Bắt Đầu & Cấu Hình' } },
    {
      id: 'gallery',
      icon: Images,
      label: {
        en: `Media Gallery (${HERO_SLIDES.length})`,
        vi: `Thư Viện Ảnh (${HERO_SLIDES.length})`,
      },
    },
    { id: 'faq', icon: HelpCircle, label: { en: 'FAQ', vi: 'Câu Hỏi Thường Gặp' } },
  ];

  return (
    <section
      id="media-faq"
      className="py-20 md:py-28 relative"
      style={{
        backgroundColor: 'var(--color-background-surface)',
        borderTop: '1px solid var(--color-border)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + 3 Hub Tabs */}
        <RevealBlock className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-10">
          <div>
            <span className="pk-eyebrow">
              06 · {lang === 'vi' ? 'THƯ VIỆN, CẤU HÌNH & HỎI ĐÁP' : 'MEDIA, SPECS & FAQ'}
            </span>
            <h2 className="pk-section-title font-bold text-3xl sm:text-4xl mt-2">
              {activeTab === 'gallery'
                ? lang === 'vi'
                  ? 'Thư Viện Hình Ảnh Trong Game'
                  : 'In-Game Media & Art Gallery'
                : activeTab === 'quickstart'
                  ? t.howItWorks.title
                  : lang === 'vi'
                    ? 'Câu Hỏi Thường Gặp'
                    : 'Frequently Asked Questions'}
            </h2>
          </div>

          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl self-start lg:self-auto"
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
                  className="relative inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer"
                  style={{
                    color: selected
                      ? 'var(--color-on-accent)'
                      : 'var(--color-text-secondary)',
                  }}
                >
                  {selected && (
                    <motion.span
                      layoutId="pk-media-hub-tab"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-lg"
                      style={{ backgroundColor: 'var(--color-accent)' }}
                    />
                  )}
                  <Icon className="relative z-10 w-3.5 h-3.5" />
                  <span className="relative z-10">{tab.label[lang]}</span>
                </button>
              );
            })}
          </div>
        </RevealBlock>

        <AnimatePresence mode="wait">
          {activeTab === 'gallery' && (
            <motion.div
              key="gallery"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24 }}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {HERO_SLIDES.map((slide, idx) => {
                const isLead = idx === 0;
                return (
                  <motion.button
                    key={slide.src}
                    type="button"
                    whileHover={{ y: -4 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                    onClick={() => onGalleryClick(idx)}
                    className={`group relative rounded-2xl overflow-hidden pk-card pk-glow-card text-left cursor-pointer ${
                      isLead ? 'sm:col-span-2 lg:col-span-2' : ''
                    }`}
                  >
                    <div
                      className={`relative bg-[#070A14] overflow-hidden ${
                        isLead ? 'aspect-[16/9] lg:h-full lg:min-h-[260px]' : 'aspect-[16/10]'
                      }`}
                    >
                      <img
                        src={slide.src}
                        alt={slide.caption[lang]}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#070A14]/85 via-transparent to-transparent" />
                      <div className="absolute top-3 left-3">
                        <Badge variant="yellow" label={slide.tag} />
                      </div>
                      <span className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-black/65 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Expand className="w-4 h-4" />
                      </span>
                      <p className="absolute bottom-3 inset-x-4 text-sm font-bold text-white truncate">
                        {slide.caption[lang]}
                      </p>
                    </div>
                  </motion.button>
                );
              })}
            </motion.div>
          )}

          {activeTab === 'quickstart' && (
            <motion.div
              key="quickstart"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24 }}
              className="space-y-6"
            >
              <div className="grid md:grid-cols-3 gap-5 items-stretch">
                {t.howItWorks.steps.map((step, i) => {
                  const Icon = stepIcons[i];
                  return (
                    <Card key={step.num} variant="default" padding={5} width="100%">
                      <div className="h-full flex flex-col">
                        <div className="flex items-center justify-between mb-4">
                          <div
                            className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                            style={{
                              backgroundColor: 'var(--color-accent-muted)',
                              border: '1px solid var(--color-border-emphasized)',
                              color: 'var(--color-icon-accent)',
                            }}
                          >
                            <Icon className="w-5 h-5" />
                          </div>
                          <span
                            className="font-mono font-black text-3xl opacity-25"
                            style={{ color: 'var(--color-text-accent)' }}
                          >
                            {step.num}
                          </span>
                        </div>
                        <h3
                          className="font-display font-bold text-lg mb-2"
                          style={{ color: 'var(--color-text-primary)' }}
                        >
                          {step.title}
                        </h3>
                        <p
                          className="text-sm leading-relaxed flex-1"
                          style={{ color: 'var(--color-text-secondary)' }}
                        >
                          {step.desc}
                        </p>
                      </div>
                    </Card>
                  );
                })}
              </div>

              <Card variant="default" padding={6} width="100%">
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{
                      backgroundColor: 'var(--color-accent-muted)',
                      color: 'var(--color-icon-accent)',
                    }}
                  >
                    <Monitor className="w-5 h-5" />
                  </div>
                  <h3
                    className="font-display font-bold text-xl"
                    style={{ color: 'var(--color-text-primary)' }}
                  >
                    {t.faq.specsTitle}
                  </h3>
                </div>
                <dl className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch">
                  {t.faq.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="rounded-xl p-4 h-full flex flex-col justify-between"
                      style={{
                        backgroundColor: 'var(--color-background-surface)',
                        border: '1px solid var(--color-border)',
                      }}
                    >
                      <dt
                        className="text-[11px] font-mono uppercase tracking-wider"
                        style={{ color: 'var(--color-text-secondary)' }}
                      >
                        {spec.label}
                      </dt>
                      <dd
                        className="text-sm font-semibold mt-1.5 leading-snug"
                        style={{ color: 'var(--color-text-primary)' }}
                      >
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Card>
            </motion.div>
          )}

          {activeTab === 'faq' && (
            <LayoutGroup id="pk-faq-spotlight">
              <motion.div
                key="faq"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24 }}
                className="relative"
              >
                {/* Fixed 2-Column Grid — Layout Never Shifts */}
                <div className="grid md:grid-cols-2 gap-4">
                  {t.faq.items.map((item, idx) => {
                    const isSelected = openFaq === idx;
                    const isDimmed = openFaq !== null && !isSelected;
                    return (
                      <div
                        key={item.q}
                        className={`relative transition-all duration-200 ${
                          isDimmed ? 'opacity-30 blur-[1px]' : 'opacity-100'
                        }`}
                      >
                        {isSelected ? (
                          /* Invisible height-preserving placeholder while card morphs to overlay */
                          <div className="invisible pointer-events-none" aria-hidden="true">
                            <Card variant="default" padding={5} width="100%">
                              <div className="w-full flex items-center justify-between gap-4">
                                <span className="font-display font-bold text-base leading-snug">
                                  {item.q}
                                </span>
                                <span className="w-8 h-8 shrink-0" />
                              </div>
                            </Card>
                          </div>
                        ) : (
                          <motion.div
                            layoutId={`pk-faq-card-${idx}`}
                            transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                            style={{ borderRadius: 16 }}
                          >
                            <Card variant="default" padding={5} width="100%">
                              <button
                                type="button"
                                onClick={() => setOpenFaq(idx)}
                                className="w-full text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                              >
                                <span
                                  className="font-display font-bold text-base leading-snug"
                                  style={{ color: 'var(--color-text-primary)' }}
                                >
                                  {item.q}
                                </span>
                                <motion.span
                                  layoutId={`pk-faq-icon-${idx}`}
                                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                                  className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                                  style={{
                                    backgroundColor: 'var(--color-background-surface)',
                                    color: 'var(--color-icon-accent)',
                                  }}
                                >
                                  <Plus className="w-4 h-4" />
                                </motion.span>
                              </button>
                            </Card>
                          </motion.div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Focused Answer Overlay — Morphs From & Back To Clicked Question Card */}
                <AnimatePresence>
                  {openFaq !== null && t.faq.items[openFaq] && (
                    <motion.div
                      key="faq-backdrop"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.18 }}
                      onClick={() => setOpenFaq(null)}
                      className="absolute inset-0 z-20 flex items-center justify-center p-2 sm:p-4"
                    >
                      <motion.div
                        layoutId={`pk-faq-card-${openFaq}`}
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                        onClick={(e) => e.stopPropagation()}
                        className="w-full max-w-2xl rounded-2xl p-6 shadow-2xl overflow-hidden"
                        style={{
                          backgroundColor: 'var(--color-background-card)',
                          border: '1px solid var(--color-accent)',
                          borderRadius: 16,
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => setOpenFaq(null)}
                          className="w-full text-left flex items-start justify-between gap-4 cursor-pointer focus:outline-none"
                        >
                          <div className="space-y-1">
                            <span
                              className="font-mono text-[11px] font-bold uppercase tracking-wider block"
                              style={{ color: 'var(--color-text-accent)' }}
                            >
                              FAQ · 0{openFaq + 1} / 0{t.faq.items.length}
                            </span>
                            <h3
                              className="font-display font-bold text-lg sm:text-xl leading-snug"
                              style={{ color: 'var(--color-text-primary)' }}
                            >
                              {t.faq.items[openFaq].q}
                            </h3>
                          </div>
                          <motion.span
                            layoutId={`pk-faq-icon-${openFaq}`}
                            initial={{ rotate: -90 }}
                            animate={{ rotate: 0 }}
                            exit={{ rotate: 90 }}
                            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                            aria-label={lang === 'vi' ? 'Thu gọn' : 'Collapse'}
                            className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                            style={{
                              backgroundColor: 'var(--color-accent)',
                              color: 'var(--color-on-accent)',
                            }}
                          >
                            <Minus className="w-4 h-4" />
                          </motion.span>
                        </button>
                        <motion.p
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 4 }}
                          transition={{ duration: 0.18, delay: 0.06 }}
                          className="mt-4 pt-4 text-sm sm:text-base leading-relaxed"
                          style={{
                            borderTop: '1px solid var(--color-border)',
                            color: 'var(--color-text-secondary)',
                          }}
                        >
                          {t.faq.items[openFaq].a}
                        </motion.p>
                        <div className="mt-4 pt-3 flex items-center justify-between gap-2 text-[11px] font-mono" style={{ borderTop: '1px solid var(--color-border)', color: 'var(--color-text-secondary)' }}>
                          <span>{lang === 'vi' ? 'ESC để đóng · ← / → đổi câu' : 'ESC to close · ← / → switch'}</span>
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              aria-label={lang === 'vi' ? 'Câu trước' : 'Previous question'}
                              onClick={() => setOpenFaq((openFaq - 1 + faqCount) % faqCount)}
                              className="w-7 h-7 rounded-md flex items-center justify-center cursor-pointer focus:outline-none"
                              style={{
                                backgroundColor: 'var(--color-background-surface)',
                                border: '1px solid var(--color-border)',
                                color: 'var(--color-text-primary)',
                              }}
                            >
                              <ChevronLeft className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              aria-label={lang === 'vi' ? 'Câu tiếp theo' : 'Next question'}
                              onClick={() => setOpenFaq((openFaq + 1) % faqCount)}
                              className="w-7 h-7 rounded-md flex items-center justify-center cursor-pointer focus:outline-none"
                              style={{
                                backgroundColor: 'var(--color-background-surface)',
                                border: '1px solid var(--color-border)',
                                color: 'var(--color-text-primary)',
                              }}
                            >
                              <ChevronRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </LayoutGroup>
          )}
        </AnimatePresence>

        {/* Final Royal Crest CTA Banner */}
        <div className="mt-20 relative rounded-3xl overflow-hidden pk-crest-frame">
          <img
            src="/assets/story/bg_c0_heavenly_eye.png"
            alt=""
            className="absolute inset-0 w-full h-full object-cover opacity-18"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(135deg, color-mix(in srgb, var(--color-background-card) 92%, transparent), color-mix(in srgb, var(--color-background-surface) 84%, transparent))',
            }}
          />
          <div className="relative z-10 px-6 py-12 sm:py-16 text-center max-w-2xl mx-auto">
            <img
              src="/assets/ui/pactkeeper_logo.png"
              alt="Pactkeeper Royal Crest"
              className="w-20 h-20 mx-auto mb-5 object-contain pixel-art pk-logo-glow"
            />
            <h2 className="font-display font-black text-3xl sm:text-4xl pk-gold-text">
              {t.finalCta.title}
            </h2>
            <p
              className="mt-3 text-base sm:text-lg max-w-xl mx-auto leading-relaxed"
              style={{ color: 'var(--color-text-secondary)' }}
            >
              {t.finalCta.subtitle}
            </p>
            <div className="mt-7 flex justify-center">
              <MagneticWrap>
                <div className="pk-primary-cta pk-cta-sweep">
                  <Button
                    variant="primary"
                    size="lg"
                    onClick={onDownloadClick}
                    icon={<Download className="w-5 h-5" />}
                    label={
                      latestVersion
                        ? lang === 'vi'
                          ? `Tải Pactkeeper v${latestVersion} Ngay`
                          : `Download Pactkeeper v${latestVersion}`
                        : t.finalCta.btn
                    }
                  />
                </div>
              </MagneticWrap>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

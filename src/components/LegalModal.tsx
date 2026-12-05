import { useEffect, useMemo, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  FileText,
  Lock,
  ShieldAlert,
  ShieldCheck,
  X,
} from 'lucide-react';
import { Badge } from '@astryxdesign/core/Badge';
import { Button } from '@astryxdesign/core/Button';
import { IconButton } from '@astryxdesign/core/IconButton';
import {
  getLegalDocuments,
  LEGAL_DOC_ORDER,
  type EnforcementSeverity,
  type LegalDocId,
} from '../data/legalPolicies';
import { useLanguage } from '../i18n/LanguageContext';

interface LegalModalProps {
  activeDoc: LegalDocId | null;
  onSelectDoc: (doc: LegalDocId) => void;
  onClose: () => void;
}

const DOC_ICONS: Record<LegalDocId, typeof FileText> = {
  terms: FileText,
  privacy: Lock,
  'fair-play': ShieldCheck,
};

function getSeverityStyle(severity: EnforcementSeverity): {
  bg: string;
  border: string;
  color: string;
} {
  switch (severity) {
    case 'warning':
      return {
        bg: 'var(--color-warning-muted)',
        border: 'var(--color-border-warning)',
        color: 'var(--color-on-warning-muted)',
      };
    case 'suspension':
      return {
        bg: 'rgba(245, 158, 11, 0.14)',
        border: 'rgba(245, 158, 11, 0.42)',
        color: '#FBBF24',
      };
    case 'ban':
      return {
        bg: 'rgba(239, 68, 68, 0.14)',
        border: 'rgba(239, 68, 68, 0.45)',
        color: '#F87171',
      };
    case 'competitive':
      return {
        bg: 'rgba(168, 85, 247, 0.14)',
        border: 'rgba(168, 85, 247, 0.42)',
        color: '#C084FC',
      };
  }
}

export function LegalModal({ activeDoc, onSelectDoc, onClose }: LegalModalProps) {
  const { lang } = useLanguage();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const documents = useMemo(() => getLegalDocuments(), []);

  useEffect(() => {
    if (!activeDoc) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeDoc, onClose]);

  useEffect(() => {
    if (activeDoc && scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [activeDoc, lang]);

  if (!activeDoc) return null;

  const doc = documents[activeDoc][lang];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pk-legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 backdrop-blur-md"
      style={{ backgroundColor: 'var(--color-overlay)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 8 }}
        transition={{ duration: 0.2 }}
        className="relative w-full max-w-4xl max-h-[90dvh] rounded-2xl overflow-hidden flex flex-col pk-card-elevated"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header + 3-Tab Switcher */}
        <div
          className="px-5 sm:px-7 pt-5 pb-4 shrink-0 space-y-4"
          style={{
            backgroundColor: 'var(--color-background-surface)',
            borderBottom: '1px solid var(--color-border)',
          }}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span className="pk-eyebrow">
                  {lang === 'vi' ? 'PHÁP LÝ & QUY TẮC' : 'LEGAL & POLICIES'}
                </span>
                <Badge variant="neutral" label="12+" />
              </div>
              <h2
                id="pk-legal-modal-title"
                className="font-display font-bold text-xl sm:text-2xl leading-tight"
                style={{ color: 'var(--color-text-primary)' }}
              >
                {doc.title}
              </h2>
              <p
                className="text-xs sm:text-sm mt-1 leading-relaxed"
                style={{ color: 'var(--color-text-secondary)' }}
              >
                {doc.subtitle}
              </p>
            </div>
            <div className="shrink-0">
              <IconButton
                variant="ghost"
                size="sm"
                label={lang === 'vi' ? 'Đóng' : 'Close'}
                icon={<X className="w-4 h-4" />}
                onClick={onClose}
              />
            </div>
          </div>

          <div
            role="tablist"
            aria-label={lang === 'vi' ? 'Danh mục chính sách' : 'Policy documents'}
            className="inline-flex flex-nowrap items-center gap-1 p-1 rounded-xl overflow-x-auto max-w-full"
            style={{
              backgroundColor: 'var(--color-background-card)',
              border: '1px solid var(--color-border)',
            }}
          >
            {LEGAL_DOC_ORDER.map((docId) => {
              const selected = activeDoc === docId;
              const Icon = DOC_ICONS[docId];
              const label = documents[docId][lang].shortTitle;
              return (
                <button
                  key={docId}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => onSelectDoc(docId)}
                  className="relative inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                  style={{
                    color: selected
                      ? 'var(--color-on-accent)'
                      : 'var(--color-text-secondary)',
                  }}
                >
                  {selected && (
                    <motion.span
                      layoutId="pk-legal-modal-tab"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-lg"
                      style={{ backgroundColor: 'var(--color-accent)' }}
                    />
                  )}
                  <Icon className="relative z-10 w-3.5 h-3.5 shrink-0" />
                  <span className="relative z-10">{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Scrollable Document Body */}
        <div
          ref={scrollContainerRef}
          className="flex-1 overflow-y-auto px-5 sm:px-7 py-5 sm:py-6 space-y-5"
          style={{ backgroundColor: 'var(--color-background-body)' }}
        >
          {/* Metadata strip */}
          <div
            className="rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5 text-xs"
            style={{
              backgroundColor: 'var(--color-background-card)',
              border: '1px solid var(--color-border)',
              color: 'var(--color-text-secondary)',
            }}
          >
            <span>
              <strong style={{ color: 'var(--color-text-primary)' }}>
                {lang === 'vi' ? 'Đơn vị vận hành:' : 'Operator:'}
              </strong>{' '}
              {doc.operator}
            </span>
            <span>
              <strong style={{ color: 'var(--color-text-primary)' }}>
                {lang === 'vi' ? 'Hiệu lực:' : 'Effective:'}
              </strong>{' '}
              {doc.effectiveDate}
            </span>
            <span className="w-full sm:w-auto">
              <strong style={{ color: 'var(--color-text-primary)' }}>
                {lang === 'vi' ? 'Phạm vi:' : 'Applies to:'}
              </strong>{' '}
              {doc.scope}
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeDoc}-${lang}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="space-y-5"
            >
              {doc.sections.map((section) => (
                <section
                  key={section.id}
                  className="rounded-xl p-4 sm:p-5 space-y-3"
                  style={{
                    backgroundColor: section.highlight
                      ? 'var(--color-background-surface)'
                      : 'var(--color-background-card)',
                    border: section.highlight
                      ? '1px solid var(--color-border-emphasized)'
                      : '1px solid var(--color-border)',
                  }}
                >
                  <div className="flex items-center justify-between gap-3">
                    <h3
                      className="font-display font-bold text-base sm:text-lg"
                      style={{
                        color: section.highlight
                          ? 'var(--color-text-accent)'
                          : 'var(--color-text-primary)',
                      }}
                    >
                      {section.title}
                    </h3>
                    {section.highlight && (
                      <Badge
                        variant="yellow"
                        label={lang === 'vi' ? 'Cốt lõi' : 'Core Summary'}
                      />
                    )}
                  </div>

                  {section.lead && (
                    <p
                      className="text-sm font-medium leading-relaxed"
                      style={{ color: 'var(--color-text-primary)' }}
                    >
                      {section.lead}
                    </p>
                  )}

                  {section.paragraphs?.map((para) => (
                    <p
                      key={para}
                      className="text-sm leading-relaxed"
                      style={{ color: 'var(--color-text-secondary)' }}
                    >
                      {para}
                    </p>
                  ))}

                  {section.bullets && (
                    <ul className="space-y-2">
                      {section.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-sm leading-relaxed"
                          style={{ color: 'var(--color-text-secondary)' }}
                        >
                          <span
                            className="w-1.5 h-1.5 rounded-full shrink-0 mt-2"
                            style={{ backgroundColor: 'var(--color-accent)' }}
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.dataGroups && (
                    <div className="grid sm:grid-cols-2 gap-3 pt-1">
                      {section.dataGroups.map((group) => (
                        <div
                          key={group.heading}
                          className={`rounded-lg p-3.5 space-y-2 ${
                            group.note ? 'sm:col-span-2' : ''
                          }`}
                          style={{
                            backgroundColor: 'var(--color-background-card)',
                            border: '1px solid var(--color-border)',
                          }}
                        >
                          <h4
                            className="font-bold text-xs sm:text-sm uppercase tracking-wide"
                            style={{ color: 'var(--color-text-primary)' }}
                          >
                            {group.heading}
                          </h4>
                          <ul className="space-y-1.5">
                            {group.bullets.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2 text-xs sm:text-sm leading-relaxed"
                                style={{ color: 'var(--color-text-secondary)' }}
                              >
                                <span
                                  className="w-1.5 h-1.5 rounded-full shrink-0 mt-2"
                                  style={{ backgroundColor: 'var(--color-accent)' }}
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                          {group.note && (
                            <p
                              className="text-xs leading-relaxed pt-1.5 mt-1"
                              style={{
                                color: 'var(--color-text-accent)',
                                borderTop: '1px solid var(--color-border)',
                              }}
                            >
                              {group.note}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {section.namedItems && (
                    <div className="grid sm:grid-cols-2 gap-3 pt-1">
                      {section.namedItems.map((item) => (
                        <div
                          key={item.name}
                          className="rounded-lg p-3.5 space-y-1"
                          style={{
                            backgroundColor: 'var(--color-background-card)',
                            border: '1px solid var(--color-border)',
                          }}
                        >
                          <div className="flex items-center gap-2">
                            <ShieldAlert
                              className="w-3.5 h-3.5 shrink-0"
                              style={{ color: 'var(--color-text-accent)' }}
                            />
                            <h4
                              className="font-bold text-sm"
                              style={{ color: 'var(--color-text-primary)' }}
                            >
                              {item.name}
                            </h4>
                          </div>
                          <p
                            className="text-xs sm:text-sm leading-relaxed"
                            style={{ color: 'var(--color-text-secondary)' }}
                          >
                            {item.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  {section.enforcementRows && (
                    <div className="space-y-2.5 pt-1">
                      {section.enforcementRows.map((row) => {
                        const style = getSeverityStyle(row.severity);
                        return (
                          <div
                            key={row.violation}
                            className="rounded-lg px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4"
                            style={{
                              backgroundColor: style.bg,
                              border: `1px solid ${style.border}`,
                            }}
                          >
                            <span
                              className="font-bold text-xs sm:text-sm shrink-0"
                              style={{ color: style.color }}
                            >
                              {row.violation}
                            </span>
                            <div className="flex items-center gap-2 text-xs sm:text-sm sm:text-right">
                              <ArrowRight
                                className="w-3.5 h-3.5 shrink-0 hidden sm:inline"
                                style={{ color: style.color }}
                              />
                              <span
                                className="font-medium"
                                style={{ color: 'var(--color-text-primary)' }}
                              >
                                {row.action}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {section.closing && (
                    <p
                      className="text-xs sm:text-sm leading-relaxed pt-2.5 font-medium"
                      style={{
                        color: 'var(--color-text-primary)',
                        borderTop: '1px solid var(--color-border)',
                      }}
                    >
                      {section.closing}
                    </p>
                  )}
                </section>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Footer Strip */}
        <div
          className="px-5 sm:px-7 py-3.5 shrink-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          style={{
            backgroundColor: 'var(--color-background-surface)',
            borderTop: '1px solid var(--color-border)',
          }}
        >
          <p className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>
            {lang === 'vi'
              ? 'Dành cho người chơi từ 12 tuổi trở lên. Chơi quá 180 phút một ngày sẽ ảnh hưởng xấu đến sức khỏe.'
              : 'Rated 12+. Playing for more than 180 minutes per day may negatively affect your health.'}
          </p>
          <div className="shrink-0 self-end sm:self-auto">
            <Button
              variant="secondary"
              size="sm"
              onClick={onClose}
              label={lang === 'vi' ? 'Đóng' : 'Close'}
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

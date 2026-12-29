import { Badge } from '@astryxdesign/core/Badge';
import { Divider } from '@astryxdesign/core/Divider';
import type { LegalDocId } from '../data/legalPolicies';
import { useLanguage } from '../i18n/LanguageContext';
import { SECTION_NODES } from './SectionRail';

interface FooterProps {
  onOpenLegal: (doc: LegalDocId) => void;
  onNavigate: (id: string) => void;
}

export function Footer({ onOpenLegal, onNavigate }: FooterProps) {
  const { lang, t } = useLanguage();

  const legalLinks: { id: LegalDocId; href: string; label: string }[] = [
    { id: 'terms', href: '#legal/terms', label: t.footer.legalTerms },
    { id: 'privacy', href: '#legal/privacy', label: t.footer.legalPrivacy },
    { id: 'fair-play', href: '#legal/fair-play', label: t.footer.legalFairPlay },
  ];

  return (
    <footer
      className="py-12"
      style={{
        backgroundColor: 'var(--color-background-body)',
        borderTop: '1px solid var(--color-border-emphasized)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-12 gap-8 pb-8 items-start">
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <img
                src="/assets/ui/pactkeeper_logo.png"
                alt="Pactkeeper Crest"
                className="w-11 h-11 object-contain pixel-art pk-logo-glow"
              />
              <div>
                <span className="pk-brand-title font-extrabold text-lg pk-gold-text block">
                  PACTKEEPER
                </span>
                <Badge variant="neutral" label="12+ · Windows PC" />
              </div>
            </div>
            <p
              className="text-sm max-w-md leading-relaxed"
              style={{ color: 'var(--color-text-secondary)' }}
            >
              {t.footer.tagline}
            </p>
            <p
              className="text-xs max-w-md leading-relaxed opacity-80"
              style={{ color: 'var(--color-text-secondary)' }}
            >
              {t.footer.healthNotice}
            </p>
          </div>

          <div
            className="md:col-span-7 space-y-2 text-xs sm:text-sm md:text-right md:pt-1"
            style={{ color: 'var(--color-text-secondary)' }}
          >
            <p className="font-semibold" style={{ color: 'var(--color-text-primary)' }}>
              {t.footer.capstone}
            </p>
            <p className="leading-relaxed">{t.footer.team}</p>
            <p className="opacity-80">{t.footer.supervisor}</p>
          </div>
        </div>

        <Divider />

        <div
          className="pt-6 flex flex-col gap-4 text-xs"
          style={{ color: 'var(--color-text-secondary)' }}
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p>{t.footer.rights}</p>
            <div className="flex flex-wrap items-center justify-center gap-5 font-medium">
              {SECTION_NODES.map((node) => (
                <a
                  key={node.id}
                  href={`#${node.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(node.id);
                  }}
                  className="hover:underline"
                >
                  {node.label[lang]}
                </a>
              ))}
            </div>
          </div>

          <div
            className="pt-3 flex flex-wrap items-center justify-center sm:justify-start gap-x-5 gap-y-2 font-medium"
            style={{ borderTop: '1px solid var(--color-border)' }}
          >
            {legalLinks.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenLegal(item.id);
                }}
                className="hover:underline transition-colors"
                style={{ color: 'var(--color-text-accent)' }}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

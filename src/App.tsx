import { useCallback, useEffect, useState } from 'react';
import { LanguageProvider } from './i18n/LanguageContext';
import { Navbar } from './components/Navbar';
import { SectionRail, useActiveSection } from './components/SectionRail';
import { HeroSection } from './components/HeroSection';
import { CombatArenaDeck } from './components/CombatArenaDeck';
import { ClassesRosterSection } from './components/ClassesRosterSection';
import { WorldLoreSection } from './components/WorldLoreSection';
import { ChroniclesSection } from './components/ChroniclesSection';
import { MediaFaqSection } from './components/MediaFaqSection';
import { Footer } from './components/Footer';
import { DownloadModal, GalleryModal } from './components/Modals';
import { LegalModal } from './components/LegalModal';
import { ROSTER_UNITS } from './data/gameData';
import { parseLegalHash, type LegalDocId } from './data/legalPolicies';
import { useGameVersion } from './hooks/useGameVersion';
import { useActiveBanners } from './hooks/useActiveBanners';

function LandingShell() {
  const activeId = useActiveSection();
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [downloadOpen, setDownloadOpen] = useState(false);
  const [selectedUnitId, setSelectedUnitId] = useState('assassin');
  const [legalDoc, setLegalDoc] = useState<LegalDocId | null>(() =>
    typeof window !== 'undefined' ? parseLegalHash(window.location.hash) : null,
  );

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseLegalHash(window.location.hash);
      setLegalDoc(parsed);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const openLegal = useCallback((doc: LegalDocId) => {
    setLegalDoc(doc);
    const targetHash = `#legal/${doc}`;
    if (window.location.hash !== targetHash) {
      window.history.replaceState(null, '', targetHash);
    }
  }, []);

  const closeLegal = useCallback(() => {
    setLegalDoc(null);
    if (parseLegalHash(window.location.hash)) {
      window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
    }
  }, []);

  const {
    versionInfo,
    loading: versionLoading,
    effectiveDownloadUrl,
    refresh: refreshGameVersion,
  } = useGameVersion();

  const {
    banners,
    featuredBanner,
    isLive: isLiveBanners,
  } = useActiveBanners();

  const latestVersion = versionInfo?.latestVersion || undefined;

  const rateUpUnitIds = Array.from(
    new Set(
      banners.flatMap((b) =>
        b.featuredItems
          .map((item) => item.unitId)
          .filter((id): id is string => Boolean(id)),
      ),
    ),
  );

  const openGallery = (idx: number) => {
    setGalleryIndex(idx);
    setGalleryOpen(true);
  };

  const inspectUnit = useCallback((unitId: string) => {
    setSelectedUnitId(unitId);
    const el = document.getElementById('classes');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="min-h-screen pk-canvas-bg">
      <SectionRail activeId={activeId} />
      <Navbar activeId={activeId} onDownloadClick={() => setDownloadOpen(true)} />
      <main>
        {/* 01: Hero Hook, Live Rate-Up Event Pill & Visual Showcase */}
        <HeroSection
          onDownloadClick={() => setDownloadOpen(true)}
          onGalleryClick={openGallery}
          latestVersion={latestVersion}
          featuredBanner={featuredBanner}
        />
        {/* 02: Core Gameplay — Time Sight & Instant Timeline, 4 Modes & 7 Ranks, Fair Play */}
        <CombatArenaDeck onOpenLegal={openLegal} />
        {/* 03: The 7 Playable Units (Concise Introduction Showcase + Slayer Dual-Class) */}
        <ClassesRosterSection
          units={ROSTER_UNITS}
          selectedUnitId={selectedUnitId}
          onSelectUnitId={setSelectedUnitId}
          rateUpUnitIds={rateUpUnitIds}
        />
        {/* 04: World & Story — Divine Eye Realm (Ch.0 – Ch.4) & Lore Codex */}
        <WorldLoreSection />
        {/* 05: Active Gacha Banners (Slayer Rate-Up) & Latest News / Dev Dispatches */}
        <ChroniclesSection
          banners={banners}
          isLiveBanners={isLiveBanners}
          onInspectUnit={inspectUnit}
          onDownloadClick={() => setDownloadOpen(true)}
        />
        {/* 06: Quick Start, PC Specs, Media Gallery, FAQ & Final Download CTA */}
        <MediaFaqSection
          onDownloadClick={() => setDownloadOpen(true)}
          onGalleryClick={openGallery}
          latestVersion={latestVersion}
        />
      </main>
      <Footer onOpenLegal={openLegal} />
      <GalleryModal
        open={galleryOpen}
        initialIndex={galleryIndex}
        onClose={() => setGalleryOpen(false)}
      />
      <DownloadModal
        open={downloadOpen}
        onClose={() => setDownloadOpen(false)}
        versionInfo={versionInfo}
        loading={versionLoading}
        downloadUrl={effectiveDownloadUrl}
        onRefresh={refreshGameVersion}
        onOpenLegal={openLegal}
      />
      <LegalModal
        activeDoc={legalDoc}
        onSelectDoc={openLegal}
        onClose={closeLegal}
      />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <LandingShell />
    </LanguageProvider>
  );
}

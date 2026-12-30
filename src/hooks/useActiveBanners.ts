import { useCallback, useEffect, useState } from 'react';
import { CLASS_META, UNIT_VISUAL_META } from '../data/gameData';

export interface BannerFeaturedEntry {
  type: string;
  definitionId: number;
  classId: number;
  label: string;
  classLabel: string;
  dropRatePercent: number;
  unitId?: string;
}

export interface ActiveGachaBanner {
  id: string;
  name: string;
  description: string;
  image: string;
  isLimited: boolean;
  startDate?: string;
  expiryDate?: string;
  pityThreshold?: number;
  singlePrice?: number;
  tenPrice?: number;
  featuredItems: BannerFeaturedEntry[];
  totalFeaturedRatePercent: number;
  featuredUnitId?: string;
}

export interface UseActiveBannersResult {
  banners: ActiveGachaBanner[];
  featuredBanner: ActiveGachaBanner | null;
  loading: boolean;
  isLive: boolean;
  refresh: () => Promise<void>;
}

const FETCH_TIMEOUT_MS = 5000;

interface RawBannerItem {
  reward?: {
    type?: string;
    Type?: string;
    definitionId?: number;
    DefinitionId?: number;
    classId?: number;
    ClassId?: number;
    amount?: number;
    Amount?: number;
  };
  Reward?: {
    type?: string;
    Type?: string;
    definitionId?: number;
    DefinitionId?: number;
    classId?: number;
    ClassId?: number;
    amount?: number;
    Amount?: number;
  };
  weight?: number;
  Weight?: number;
  isFeatured?: boolean;
  IsFeatured?: boolean;
  rewardTier?: number;
  RewardTier?: number;
}

interface RawPullOption {
  pullType?: string;
  PullType?: string;
  price?: number;
  Price?: number;
}

interface RawGachaBanner {
  id?: string;
  Id?: string;
  name?: string;
  Name?: string;
  description?: string;
  Description?: string;
  bannerImageUrl?: string | null;
  BannerImageUrl?: string | null;
  items?: RawBannerItem[];
  Items?: RawBannerItem[];
  pullOptions?: RawPullOption[];
  PullOptions?: RawPullOption[];
  isActive?: boolean;
  IsActive?: boolean;
  startDate?: string | null;
  StartDate?: string | null;
  expiryDate?: string | null;
  ExpiryDate?: string | null;
  pityThreshold?: number | null;
  PityThreshold?: number | null;
}

/** Fallback mirror matching Unity GachaBannerRegistry & live Slayer Rate-Up banner */
const FALLBACK_BANNERS: ActiveGachaBanner[] = [
  {
    id: 'slayer-rateup-fallback',
    name: 'Slay em all!',
    description: 'Limited time rate up summon unit: ROOK (SLAYER)',
    image: '/assets/banners/slayer_promo.png',
    isLimited: true,
    pityThreshold: 80,
    singlePrice: 160,
    tenPrice: 1500,
    featuredItems: [
      {
        type: 'Unit',
        definitionId: 7,
        classId: 3,
        label: 'Rook (Slayer)',
        classLabel: 'Warrior',
        dropRatePercent: 1.96,
        unitId: 'slayer',
      },
      {
        type: 'Unit',
        definitionId: 7,
        classId: 2,
        label: 'Rook (Slayer)',
        classLabel: 'Tank',
        dropRatePercent: 1.96,
        unitId: 'slayer',
      },
    ],
    totalFeaturedRatePercent: 3.92,
    featuredUnitId: 'slayer',
  },
  {
    id: 'standard-summon-fallback',
    name: 'Standard Summon',
    description: 'A permanent banner with all available units and equipment.',
    image: '/assets/banners/gacha_bg.png',
    isLimited: false,
    pityThreshold: 80,
    singlePrice: 160,
    tenPrice: 1500,
    featuredItems: [],
    totalFeaturedRatePercent: 0,
  },
];

function getActiveBannersEndpoint(): string {
  const rawBase = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.trim();
  const base = rawBase ? rawBase.replace(/\/+$/, '') : '/api';
  return `${base}/gachabanner/active`;
}

function resolveBannerImage(name: string, serverUrl?: string | null): string {
  if (serverUrl && (serverUrl.startsWith('http://') || serverUrl.startsWith('https://'))) {
    return serverUrl;
  }
  const lower = name.toLowerCase();
  if (lower.includes('slay')) return '/assets/banners/slayer_promo.png';
  if (lower.includes('standard')) return '/assets/banners/gacha_bg.png';
  return '/assets/banners/gacha_bg.png';
}

function normalizeBanners(raw: unknown): ActiveGachaBanner[] | null {
  if (!Array.isArray(raw) || raw.length === 0) return null;

  const list: ActiveGachaBanner[] = raw
    .filter((entry): entry is RawGachaBanner => Boolean(entry && typeof entry === 'object'))
    .map((b) => {
      const id = (b.id ?? b.Id ?? '').trim() || `banner-${Math.random()}`;
      const name = (b.name ?? b.Name ?? 'Summon Banner').trim();
      const description = (b.description ?? b.Description ?? '').trim();
      const items = b.items ?? b.Items ?? [];
      const pullOptions = b.pullOptions ?? b.PullOptions ?? [];
      const startDate = (b.startDate ?? b.StartDate) || undefined;
      const expiryDate = (b.expiryDate ?? b.ExpiryDate) || undefined;
      const pityThreshold = b.pityThreshold ?? b.PityThreshold ?? undefined;

      const totalWeight = items.reduce((sum, it) => sum + Math.max(0, it.weight ?? it.Weight ?? 0), 0);

      const featuredItems: BannerFeaturedEntry[] = items
        .filter((it) => Boolean(it.isFeatured ?? it.IsFeatured))
        .map((it) => {
          const reward = it.reward ?? it.Reward;
          const type = reward?.type ?? reward?.Type ?? 'Unit';
          const definitionId = reward?.definitionId ?? reward?.DefinitionId ?? 0;
          const classId = reward?.classId ?? reward?.ClassId ?? 0;
          const weight = Math.max(0, it.weight ?? it.Weight ?? 0);
          const dropRatePercent =
            totalWeight > 0 ? Number(((weight / totalWeight) * 100).toFixed(2)) : 0;

          const unitMeta = type === 'Unit' ? UNIT_VISUAL_META[definitionId] : undefined;
          const classMeta = CLASS_META[classId];

          return {
            type,
            definitionId,
            classId,
            label: unitMeta ? unitMeta.name.en.split(' ')[0] : `${type} #${definitionId}`,
            classLabel: classMeta ? classMeta.name.en.split(' ')[0] : '',
            dropRatePercent,
            unitId: unitMeta?.id,
          };
        });

      const totalFeaturedRatePercent = Number(
        featuredItems.reduce((acc, item) => acc + item.dropRatePercent, 0).toFixed(2),
      );

      const singleOpt = pullOptions.find(
        (o) => (o.pullType ?? o.PullType ?? '').toLowerCase() === 'single',
      );
      const tenOpt = pullOptions.find(
        (o) => (o.pullType ?? o.PullType ?? '').toLowerCase() === 'ten',
      );

      const isLimited = Boolean(expiryDate || featuredItems.length > 0);
      const featuredUnitId = featuredItems.find((f) => f.unitId)?.unitId;

      return {
        id,
        name,
        description,
        image: resolveBannerImage(name, b.bannerImageUrl ?? b.BannerImageUrl),
        isLimited,
        startDate,
        expiryDate,
        pityThreshold: typeof pityThreshold === 'number' ? pityThreshold : undefined,
        singlePrice: singleOpt?.price ?? singleOpt?.Price,
        tenPrice: tenOpt?.price ?? tenOpt?.Price,
        featuredItems,
        totalFeaturedRatePercent,
        featuredUnitId,
      };
    });

  if (list.length === 0) return null;

  // Show limited / rate-up banners first
  list.sort((a, b) => Number(b.isLimited) - Number(a.isLimited));
  return list;
}

export function useActiveBanners(): UseActiveBannersResult {
  const [banners, setBanners] = useState<ActiveGachaBanner[]>(FALLBACK_BANNERS);
  const [loading, setLoading] = useState<boolean>(true);
  const [isLive, setIsLive] = useState<boolean>(false);

  const refresh = useCallback(async () => {
    setLoading(true);
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

    try {
      const response = await fetch(getActiveBannersEndpoint(), {
        method: 'GET',
        headers: {
          Accept: 'application/json',
          'ngrok-skip-browser-warning': 'true',
        },
        signal: controller.signal,
      });

      if (!response.ok) return;

      const payload: unknown = await response.json();
      const parsed = normalizeBanners(payload);
      if (parsed) {
        setBanners(parsed);
        setIsLive(true);
      }
    } catch {
      // Keep fallback banner when backend is unavailable
    } finally {
      window.clearTimeout(timer);
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const id = window.setTimeout(() => {
      void refresh();
    }, 0);
    return () => window.clearTimeout(id);
  }, [refresh]);

  const featuredBanner =
    banners.find((b) => b.isLimited || b.featuredItems.length > 0) ?? banners[0] ?? null;

  return {
    banners,
    featuredBanner,
    loading,
    isLive,
    refresh,
  };
}

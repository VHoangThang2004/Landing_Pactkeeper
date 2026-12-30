import { useCallback, useEffect, useState } from 'react';

export interface GameVersionReleaseEntry {
  version: string;
  fileName?: string;
  downloadUrl?: string;
  releasedAtUtc?: string;
  endedAtUtc?: string | null;
  patchNotes?: string;
}

export interface GameVersionInfo {
  latestVersion: string;
  minSupportedVersion: string;
  downloadUrl: string;
  patchNotes: string;
  updatedAt?: string;
  releaseHistory: GameVersionReleaseEntry[];
}

export interface UseGameVersionResult {
  versionInfo: GameVersionInfo | null;
  loading: boolean;
  effectiveDownloadUrl: string;
  isLiveVersion: boolean;
  refresh: () => Promise<void>;
}

const FETCH_TIMEOUT_MS = 5000;

function pickString(obj: Record<string, unknown>, keys: string[]): string {
  for (const key of keys) {
    const value = obj[key];
    if (typeof value === 'string' && value.trim().length > 0) {
      return value.trim();
    }
  }
  return '';
}

function isValidHttpUrl(value: string): boolean {
  if (!value) return false;
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function normalizeReleaseHistory(raw: unknown): GameVersionReleaseEntry[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((entry): entry is Record<string, unknown> => Boolean(entry && typeof entry === 'object'))
    .map((entry) => {
      const version = pickString(entry, ['version', 'Version']);
      const rawUrl = pickString(entry, ['downloadUrl', 'DownloadUrl']);
      return {
        version,
        fileName: pickString(entry, ['fileName', 'FileName']) || undefined,
        downloadUrl: isValidHttpUrl(rawUrl) ? rawUrl : undefined,
        releasedAtUtc: pickString(entry, ['releasedAtUtc', 'ReleasedAtUtc']) || undefined,
        endedAtUtc: pickString(entry, ['endedAtUtc', 'EndedAtUtc']) || null,
        patchNotes: pickString(entry, ['patchNotes', 'PatchNotes']) || undefined,
      };
    })
    .filter((entry) => Boolean(entry.version));
}

function normalizeGameVersion(raw: unknown): GameVersionInfo | null {
  if (!raw || typeof raw !== 'object') return null;
  const root = raw as Record<string, unknown>;
  const latestVersion = pickString(root, ['latestVersion', 'LatestVersion', 'version', 'Version']);
  const minSupportedVersion = pickString(root, [
    'minSupportedVersion',
    'MinSupportedVersion',
    'minVersion',
    'MinVersion',
  ]);
  const rawDownloadUrl = pickString(root, ['downloadUrl', 'DownloadUrl', 'updateUrl', 'UpdateUrl']);
  const downloadUrl = isValidHttpUrl(rawDownloadUrl) ? rawDownloadUrl : '';
  const releaseHistory = normalizeReleaseHistory(root.releaseHistory ?? root.ReleaseHistory);
  const latestReleaseEntry =
    releaseHistory.find((entry) => entry.version === latestVersion) ?? releaseHistory[0];
  const patchNotes =
    pickString(root, ['patchNotes', 'PatchNotes', 'releaseNotes', 'ReleaseNotes']) ||
    latestReleaseEntry?.patchNotes ||
    '';
  const updatedAt =
    pickString(root, ['updatedAt', 'UpdatedAt', 'lastUpdatedAt', 'LastUpdatedAt']) || undefined;

  if (!latestVersion && !downloadUrl && !patchNotes) {
    return null;
  }

  return {
    latestVersion,
    minSupportedVersion,
    downloadUrl,
    patchNotes,
    updatedAt,
    releaseHistory,
  };
}

function getVersionEndpoint(): string {
  const rawBase = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.trim();
  const base = rawBase ? rawBase.replace(/\/+$/, '') : '/api';
  return `${base}/system/version`;
}

export function useGameVersion(): UseGameVersionResult {
  const fallbackDownloadUrl = ((import.meta.env.VITE_DOWNLOAD_URL as string | undefined)?.trim() || '');
  const [versionInfo, setVersionInfo] = useState<GameVersionInfo | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const refresh = useCallback(async () => {
    setLoading(true);
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

    try {
      const response = await fetch(getVersionEndpoint(), {
        method: 'GET',
        headers: {
          Accept: 'application/json',
          'ngrok-skip-browser-warning': 'true',
        },
        signal: controller.signal,
      });

      if (!response.ok) {
        return;
      }

      const data: unknown = await response.json();
      const normalized = normalizeGameVersion(data);
      if (normalized) {
        setVersionInfo(normalized);
      }
    } catch {
      // Keep fallback state when backend is unavailable or times out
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

  const effectiveDownloadUrl =
    versionInfo?.downloadUrl || (isValidHttpUrl(fallbackDownloadUrl) ? fallbackDownloadUrl : '');

  return {
    versionInfo,
    loading,
    effectiveDownloadUrl,
    isLiveVersion: Boolean(versionInfo?.latestVersion),
    refresh,
  };
}

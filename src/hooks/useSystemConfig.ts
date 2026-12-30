import { useCallback, useEffect, useState } from 'react';

export interface PublicSystemConfig {
  maintenanceMode: boolean;
  maintenanceTitle: string;
  maintenanceMessage: string;
  maintenanceEstimatedEndUtc?: string | null;
  enableRankedQueue: boolean;
  enableFriendlyMatches: boolean;
  enableGachaSummons: boolean;
  enableTopUpStore: boolean;
  updatedAt?: string;
}

export interface UseSystemConfigResult {
  config: PublicSystemConfig | null;
  loading: boolean;
  refresh: () => Promise<void>;
}

const FETCH_TIMEOUT_MS = 5000;

function pickBool(obj: Record<string, unknown>, keys: string[], fallback: boolean): boolean {
  for (const key of keys) {
    const value = obj[key];
    if (typeof value === 'boolean') return value;
  }
  return fallback;
}

function pickString(obj: Record<string, unknown>, keys: string[]): string {
  for (const key of keys) {
    const value = obj[key];
    if (typeof value === 'string' && value.trim().length > 0) {
      return value.trim();
    }
  }
  return '';
}

function normalizeSystemConfig(raw: unknown): PublicSystemConfig | null {
  if (!raw || typeof raw !== 'object') return null;
  const root = raw as Record<string, unknown>;

  return {
    maintenanceMode: pickBool(root, ['maintenanceMode', 'MaintenanceMode'], false),
    maintenanceTitle: pickString(root, ['maintenanceTitle', 'MaintenanceTitle']),
    maintenanceMessage: pickString(root, ['maintenanceMessage', 'MaintenanceMessage']),
    maintenanceEstimatedEndUtc:
      pickString(root, ['maintenanceEstimatedEndUtc', 'MaintenanceEstimatedEndUtc']) || null,
    enableRankedQueue: pickBool(root, ['enableRankedQueue', 'EnableRankedQueue'], true),
    enableFriendlyMatches: pickBool(root, ['enableFriendlyMatches', 'EnableFriendlyMatches'], true),
    enableGachaSummons: pickBool(root, ['enableGachaSummons', 'EnableGachaSummons'], true),
    enableTopUpStore: pickBool(root, ['enableTopUpStore', 'EnableTopUpStore'], true),
    updatedAt: pickString(root, ['updatedAt', 'UpdatedAt']) || undefined,
  };
}

function getSystemConfigEndpoint(): string {
  const rawBase = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.trim();
  const base = rawBase ? rawBase.replace(/\/+$/, '') : '/api';
  return `${base}/system/config`;
}

export function useSystemConfig(): UseSystemConfigResult {
  const [config, setConfig] = useState<PublicSystemConfig | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const refresh = useCallback(async () => {
    setLoading(true);
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

    try {
      const response = await fetch(getSystemConfigEndpoint(), {
        method: 'GET',
        headers: {
          Accept: 'application/json',
          'ngrok-skip-browser-warning': 'true',
        },
        signal: controller.signal,
      });

      if (!response.ok) return;

      const data: unknown = await response.json();
      const normalized = normalizeSystemConfig(data);
      if (normalized) {
        setConfig(normalized);
      }
    } catch {
      // Gracefully ignore when backend is unreachable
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

  return {
    config,
    loading,
    refresh,
  };
}

import { useState } from 'react';
import { AlertTriangle, Clock, X } from 'lucide-react';
import type { PublicSystemConfig } from '../hooks/useSystemConfig';
import { useLanguage } from '../i18n/LanguageContext';

interface MaintenanceBannerProps {
  config: PublicSystemConfig | null;
}

function formatEstimatedEnd(iso: string | null | undefined, lang: 'en' | 'vi'): string {
  if (!iso) return '';
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return '';
  return parsed.toLocaleString(lang === 'vi' ? 'vi-VN' : 'en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function MaintenanceBanner({ config }: MaintenanceBannerProps) {
  const { lang } = useLanguage();
  const [dismissed, setDismissed] = useState(false);

  if (!config?.maintenanceMode || dismissed) return null;

  const title =
    config.maintenanceTitle ||
    (lang === 'vi' ? 'Hệ Thống Đang Bảo Trì' : 'Scheduled Server Maintenance');
  const message =
    config.maintenanceMessage ||
    (lang === 'vi'
      ? 'Máy chủ Pactkeeper đang được bảo trì và cập nhật. Bạn vẫn có thể tải bản mới nhất trong thời gian chờ.'
      : 'Pactkeeper game servers are currently undergoing maintenance. You can still download the latest client while we finish.');
  const estimatedEnd = formatEstimatedEnd(config.maintenanceEstimatedEndUtc, lang);

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-16 md:top-20 inset-x-0 z-40 px-4 py-2.5 backdrop-blur-md"
      style={{
        backgroundColor:
          'color-mix(in srgb, var(--color-warning-muted) 92%, var(--color-background-surface))',
        borderBottom: '1px solid var(--color-border-warning)',
        color: 'var(--color-on-warning-muted)',
      }}
    >
      <div className="max-w-7xl mx-auto flex items-start sm:items-center justify-between gap-3 text-xs sm:text-sm">
        <div className="flex items-start sm:items-center gap-2.5 min-w-0">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 sm:mt-0" />
          <div className="min-w-0">
            <span className="font-bold mr-1.5">{title}:</span>
            <span className="opacity-95">{message}</span>
            {estimatedEnd && (
              <span className="inline-flex items-center gap-1 ml-2 font-mono text-[11px] font-semibold px-2 py-0.5 rounded-md bg-black/15">
                <Clock className="w-3 h-3" />
                {lang === 'vi' ? 'Dự kiến xong:' : 'ETA:'} {estimatedEnd}
              </span>
            )}
          </div>
        </div>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label={lang === 'vi' ? 'Đóng thông báo bảo trì' : 'Dismiss maintenance notice'}
          className="p-1 rounded-md hover:bg-black/10 transition-colors shrink-0 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

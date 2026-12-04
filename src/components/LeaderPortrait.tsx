import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Maximize2, RotateCcw, X, ZoomIn, ZoomOut } from 'lucide-react';
import { Leader } from '../types';
import { LEADER_PORTRAITS } from '../data/leaderPortraits';
import { FlagIcon } from './FlagIcon';

export type PortraitSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

interface LeaderPortraitProps {
  leader: Leader;
  size?: PortraitSize;
  className?: string;
  zoomable?: boolean;
}

const SIZE_CLASSES: Record<PortraitSize, string> = {
  xs: 'w-7 h-7 rounded-md text-[10px]',
  sm: 'w-9 h-9 rounded-lg text-xs',
  md: 'w-12 h-12 rounded-xl text-sm',
  lg: 'w-14 h-14 rounded-xl text-base',
  xl: 'w-20 h-20 sm:w-24 sm:h-24 rounded-2xl text-xl',
};

const PORTRAIT_IMG_CLASSES: Record<string, string> = {
  ataturk: 'object-[48%_18%]',
};

// Client-side cache for live /api/leader-portrait lookups (custom figures or uncached IDs)
const livePortraitCache = new Map<string, string | null>();
const inflightRequests = new Map<string, Promise<string | null>>();

function getInitials(name: string): string {
  const cleaned = name.replace(/\([^)]*\)/g, '').trim();
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

async function fetchLivePortrait(leader: Leader): Promise<string | null> {
  const cacheKey = `${leader.id}::${leader.name}`;
  if (livePortraitCache.has(cacheKey)) {
    return livePortraitCache.get(cacheKey) ?? null;
  }
  const existing = inflightRequests.get(cacheKey);
  if (existing) return existing;

  const promise = (async () => {
    try {
      const params = new URLSearchParams({
        name: leader.originalName || leader.name,
        country: leader.country,
      });
      const res = await fetch(`/api/leader-portrait?${params.toString()}`);
      if (!res.ok) {
        livePortraitCache.set(cacheKey, null);
        return null;
      }
      const data = (await res.json()) as { imageUrl?: string | null };
      const url = typeof data.imageUrl === 'string' && data.imageUrl.startsWith('https://')
        ? data.imageUrl
        : null;
      livePortraitCache.set(cacheKey, url);
      return url;
    } catch {
      livePortraitCache.set(cacheKey, null);
      return null;
    } finally {
      inflightRequests.delete(cacheKey);
    }
  })();

  inflightRequests.set(cacheKey, promise);
  return promise;
}

export const LeaderPortrait: React.FC<LeaderPortraitProps> = ({
  leader,
  size = 'md',
  className = '',
  zoomable,
}) => {
  const staticUrl = LEADER_PORTRAITS[leader.id] || null;
  const cacheKey = `${leader.id}::${leader.name}`;
  const [liveUrl, setLiveUrl] = useState<string | null>(() =>
    staticUrl ? staticUrl : livePortraitCache.get(cacheKey) ?? null
  );
  const [imgError, setImgError] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [zoomScale, setZoomScale] = useState<number>(1);

  useEffect(() => {
    setImgError(false);
    if (staticUrl) {
      setLiveUrl(staticUrl);
      return;
    }
    if (!leader.isCustom) {
      setLiveUrl(null);
      return;
    }
    const cached = livePortraitCache.get(cacheKey);
    if (cached !== undefined) {
      setLiveUrl(cached);
      return;
    }
    setLiveUrl(null);
    let cancelled = false;
    fetchLivePortrait(leader).then((url) => {
      if (!cancelled) {
        setLiveUrl(url);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [leader.id, leader.name, leader.originalName, leader.country, leader.isCustom, staticUrl, cacheKey]);

  useEffect(() => {
    if (!isLightboxOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setIsLightboxOpen(false);
      } else if (e.key === '+' || e.key === '=') {
        setZoomScale((prev) => Math.min(3, Number((prev + 0.5).toFixed(2))));
      } else if (e.key === '-') {
        setZoomScale((prev) => Math.max(1, Number((prev - 0.5).toFixed(2))));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isLightboxOpen]);

  const activeUrl = staticUrl || liveUrl;
  const showImage = Boolean(activeUrl) && !imgError;
  const canZoom = (zoomable ?? size !== 'xs') && showImage;

  const handleOpenZoom = (e: React.MouseEvent) => {
    if (!canZoom) return;
    e.stopPropagation();
    setZoomScale(1);
    setIsLightboxOpen(true);
  };

  return (
    <>
      <div
        onClick={canZoom ? handleOpenZoom : undefined}
        role={canZoom ? 'button' : undefined}
        tabIndex={canZoom ? 0 : undefined}
        onKeyDown={
          canZoom
            ? (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  e.stopPropagation();
                  setZoomScale(1);
                  setIsLightboxOpen(true);
                }
              }
            : undefined
        }
        className={`group/portrait relative shrink-0 overflow-hidden bg-stone-950 border border-stone-800/90 flex items-center justify-center select-none ${
          canZoom ? 'cursor-zoom-in hover:ring-2 hover:ring-amber-400/70 transition-shadow' : ''
        } ${SIZE_CLASSES[size]} ${className}`}
        title={canZoom ? `${leader.name} — Click to zoom` : leader.name}
      >
        {showImage ? (
          <>
            <img
              src={activeUrl!}
              alt={leader.name}
              loading="lazy"
              decoding="async"
              fetchPriority="low"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className={`w-full h-full object-cover ${PORTRAIT_IMG_CLASSES[leader.id] || 'object-top'} ${
                canZoom ? 'transition-transform duration-200 group-hover/portrait:scale-105' : ''
              }`}
            />
            {canZoom && (size === 'md' || size === 'lg' || size === 'xl') && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-1 right-1 p-0.5 rounded bg-stone-950/80 text-amber-300 border border-stone-700/80 opacity-0 group-hover/portrait:opacity-100 transition-opacity"
              >
                <Maximize2 className="w-2.5 h-2.5" />
              </span>
            )}
          </>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-stone-900 to-stone-950 text-stone-400">
            {size === 'xs' ? (
              <FlagIcon
                flag={leader.flag}
                countryCode={leader.countryCode}
                category={leader.category}
                size="xs"
                title={leader.country}
              />
            ) : (
              <span className="font-serif font-bold tracking-wide text-amber-400/80">
                {getInitials(leader.name)}
              </span>
            )}
          </div>
        )}
      </div>

      {isLightboxOpen &&
        showImage &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            onClick={(e) => {
              e.stopPropagation();
              setIsLightboxOpen(false);
            }}
            className="fixed inset-0 z-[120] bg-black/90 backdrop-blur-md flex flex-col items-center justify-between p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={`${leader.name} portrait`}
          >
            {/* Top Bar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl flex items-center justify-between gap-3 px-4 py-2.5 rounded-2xl bg-stone-900/90 border border-stone-800 shadow-xl"
            >
              <div className="min-w-0">
                <div className="text-sm sm:text-base font-serif font-bold text-stone-100 truncate">
                  {leader.name}
                </div>
                <div className="text-[11px] text-stone-400 truncate">
                  {leader.title} · {leader.yearsActive}
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setZoomScale((prev) => Math.max(1, Number((prev - 0.5).toFixed(2))))}
                  disabled={zoomScale <= 1}
                  className="p-1.5 rounded-lg bg-stone-950 border border-stone-800 text-stone-200 hover:bg-stone-800 disabled:opacity-35 transition-colors"
                  title="Zoom out (-)"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <span className="px-2 text-xs font-mono font-bold text-amber-300 tabular-nums min-w-[46px] text-center">
                  {Math.round(zoomScale * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => setZoomScale((prev) => Math.min(3, Number((prev + 0.5).toFixed(2))))}
                  disabled={zoomScale >= 3}
                  className="p-1.5 rounded-lg bg-stone-950 border border-stone-800 text-stone-200 hover:bg-stone-800 disabled:opacity-35 transition-colors"
                  title="Zoom in (+)"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                {zoomScale > 1 && (
                  <button
                    type="button"
                    onClick={() => setZoomScale(1)}
                    className="p-1.5 rounded-lg bg-stone-950 border border-stone-800 text-stone-300 hover:text-white hover:bg-stone-800 transition-colors"
                    title="Reset zoom"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsLightboxOpen(false)}
                  className="ml-1 p-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 transition-colors"
                  title="Close (Esc)"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Zoomable Photo Stage */}
            <div
              onClick={(e) => {
                if (e.target === e.currentTarget) {
                  e.stopPropagation();
                  setIsLightboxOpen(false);
                }
              }}
              className="flex-1 w-full max-w-5xl my-4 overflow-auto flex p-2 rounded-2xl"
            >
              <img
                src={activeUrl!}
                alt={leader.name}
                referrerPolicy="no-referrer"
                onClick={(e) => {
                  e.stopPropagation();
                  setZoomScale((prev) => (prev >= 2.5 ? 1 : Number((prev + 0.5).toFixed(2))));
                }}
                style={
                  zoomScale === 1
                    ? undefined
                    : {
                        height: `${Math.round(64 * zoomScale)}vh`,
                        width: 'auto',
                        maxWidth: 'none',
                        maxHeight: 'none',
                      }
                }
                className={`m-auto object-contain rounded-2xl border border-stone-700/80 bg-stone-950 shadow-2xl transition-all duration-200 ${
                  zoomScale === 1 ? 'min-h-[320px] sm:min-h-[460px] max-h-[74vh] max-w-[88vw] w-auto' : ''
                } ${zoomScale >= 2.5 ? 'cursor-zoom-out' : 'cursor-zoom-in'}`}
                title={zoomScale >= 2.5 ? 'Click to reset zoom' : 'Click image to zoom closer'}
              />
            </div>

            {/* Bottom Hint */}
            <div className="text-[11px] text-stone-400">
              Click image to zoom closer · Click outside or press Esc to close
            </div>
          </div>,
          document.body
        )}
    </>
  );
};

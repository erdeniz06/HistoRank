import React, { useEffect, useState } from 'react';
import { Leader } from '../types';
import { LEADER_PORTRAITS } from '../data/leaderPortraits';
import { FlagIcon } from './FlagIcon';

export type PortraitSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

interface LeaderPortraitProps {
  leader: Leader;
  size?: PortraitSize;
  className?: string;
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
}) => {
  const staticUrl = LEADER_PORTRAITS[leader.id] || null;
  const cacheKey = `${leader.id}::${leader.name}`;
  const [liveUrl, setLiveUrl] = useState<string | null>(() =>
    staticUrl ? staticUrl : livePortraitCache.get(cacheKey) ?? null
  );
  const [imgError, setImgError] = useState(false);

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

  const activeUrl = staticUrl || liveUrl;
  const showImage = Boolean(activeUrl) && !imgError;

  return (
    <div
      className={`relative shrink-0 overflow-hidden bg-stone-950 border border-stone-800/90 flex items-center justify-center select-none ${SIZE_CLASSES[size]} ${className}`}
      title={leader.name}
    >
      {showImage ? (
        <img
          src={activeUrl!}
          alt={leader.name}
          loading="lazy"
          decoding="async"
          fetchPriority="low"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className={`w-full h-full object-cover ${PORTRAIT_IMG_CLASSES[leader.id] || 'object-top'}`}
        />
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
  );
};

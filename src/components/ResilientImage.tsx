import { useEffect, useRef, useState } from 'react';
import { ImageOff } from 'lucide-react';
import type { ImageAsset } from '../lib/imageAssets';

type LoadingPriority = 'high' | 'eager' | 'lazy';

interface ResilientImageProps {
  asset: ImageAsset;
  alt?: string;
  className?: string;
  pictureClassName?: string;
  priority?: LoadingPriority;
  fallbackTone?: 'light' | 'dark';
}

interface ResilientResponsivePictureProps {
  desktopAsset: ImageAsset;
  mobileAsset: ImageAsset;
  desktopMedia?: string;
  alt?: string;
  className?: string;
  pictureClassName?: string;
  priority?: LoadingPriority;
  fallbackTone?: 'light' | 'dark';
}

// Controlled retry delays (ms) — bounded so infinite retry loops can never happen
const RETRY_DELAYS_MS = [350, 900, 1400] as const;
const MAX_STAGE = 4; // 0: webp+fallback, 1: retry webp+fallback, 2: local fallback only, 3: remote fallback, 4: clean UI fallback

function appendRetryParam(url: string, retryNum: number): string {
  const sep = url.includes('?') ? '&' : '?';
  return `${url}${sep}retry=${retryNum}`;
}

function ImageFallbackBox({
  alt,
  className,
  tone = 'light',
}: {
  alt: string;
  className?: string;
  tone?: 'light' | 'dark';
}) {
  const toneClasses =
    tone === 'dark'
      ? 'bg-slate-800/80 border border-slate-700/60 text-slate-300'
      : 'bg-slate-100 border border-slate-200 text-slate-500';

  return (
    <div
      role="img"
      aria-label={alt}
      className={`flex flex-col items-center justify-center gap-2 p-4 text-center select-none ${toneClasses} ${className ?? ''}`}
    >
      <ImageOff className="w-6 h-6 opacity-60 shrink-0" aria-hidden="true" />
      <span className="text-[11px] font-medium leading-tight opacity-80 line-clamp-2 max-w-[180px]">
        {alt}
      </span>
    </div>
  );
}

export function ResilientImage({
  asset,
  alt,
  className = '',
  pictureClassName = 'block',
  priority = 'lazy',
  fallbackTone = 'light',
}: ResilientImageProps) {
  const [stage, setStage] = useState(0);
  const [hasOnlineRecovered, setHasOnlineRecovered] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const retryTimerRef = useRef<number | null>(null);

  const label = alt ?? asset.alt;
  const loadingAttr = priority === 'lazy' ? 'lazy' : 'eager';
  const decodingAttr = priority === 'high' ? 'sync' : 'async';
  const fetchPriorityAttr = priority === 'high' ? 'high' : undefined;

  const scheduleNextStage = (currentStage: number) => {
    if (retryTimerRef.current !== null) {
      window.clearTimeout(retryTimerRef.current);
      retryTimerRef.current = null;
    }
    const next = currentStage + 1;
    if (next >= MAX_STAGE) {
      setStage(MAX_STAGE);
      return;
    }
    const delay = RETRY_DELAYS_MS[currentStage] ?? 1000;
    retryTimerRef.current = window.setTimeout(() => {
      setStage(next);
    }, delay);
  };

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (retryTimerRef.current !== null) {
        window.clearTimeout(retryTimerRef.current);
      }
    };
  }, []);

  // Catch images that already failed before React hydrated/attached onError
  useEffect(() => {
    const img = imgRef.current;
    if (!img || stage >= MAX_STAGE) return;
    if (img.complete && img.naturalWidth === 0) {
      scheduleNextStage(stage);
    }
  }, [stage]);

  // Recover once if the user was offline and reconnects
  useEffect(() => {
    if (stage < MAX_STAGE || hasOnlineRecovered) return;
    const handleOnline = () => {
      setHasOnlineRecovered(true);
      setStage(0);
    };
    window.addEventListener('online', handleOnline);
    return () => window.removeEventListener('online', handleOnline);
  }, [stage, hasOnlineRecovered]);

  if (stage >= MAX_STAGE) {
    return <ImageFallbackBox alt={label} className={className} tone={fallbackTone} />;
  }

  const useWebpSource = stage === 0 || stage === 1;
  const webpSrc = stage === 1 ? appendRetryParam(asset.webp, 1) : asset.webp;
  const imgSrc =
    stage === 0
      ? asset.fallback
      : stage === 1
        ? appendRetryParam(asset.fallback, 1)
        : stage === 2
          ? appendRetryParam(asset.fallback, 2)
          : asset.remoteFallback;

  const handleError = () => {
    scheduleNextStage(stage);
  };

  return (
    <picture className={pictureClassName}>
      {useWebpSource && <source srcSet={webpSrc} type="image/webp" />}
      <img
        ref={imgRef}
        src={imgSrc}
        alt={label}
        width={asset.width}
        height={asset.height}
        loading={loadingAttr}
        decoding={decodingAttr}
        fetchPriority={fetchPriorityAttr}
        referrerPolicy="no-referrer"
        onError={handleError}
        className={className}
      />
    </picture>
  );
}

export function ResilientResponsivePicture({
  desktopAsset,
  mobileAsset,
  desktopMedia = '(min-width: 768px)',
  alt,
  className = '',
  pictureClassName = 'w-full flex justify-center',
  priority = 'high',
  fallbackTone = 'dark',
}: ResilientResponsivePictureProps) {
  const [stage, setStage] = useState(0);
  const [hasOnlineRecovered, setHasOnlineRecovered] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const retryTimerRef = useRef<number | null>(null);

  const label = alt ?? mobileAsset.alt;
  const loadingAttr = priority === 'lazy' ? 'lazy' : 'eager';
  const decodingAttr = priority === 'high' ? 'sync' : 'async';
  const fetchPriorityAttr = priority === 'high' ? 'high' : undefined;

  const scheduleNextStage = (currentStage: number) => {
    if (retryTimerRef.current !== null) {
      window.clearTimeout(retryTimerRef.current);
      retryTimerRef.current = null;
    }
    const next = currentStage + 1;
    if (next >= MAX_STAGE) {
      setStage(MAX_STAGE);
      return;
    }
    const delay = RETRY_DELAYS_MS[currentStage] ?? 1000;
    retryTimerRef.current = window.setTimeout(() => {
      setStage(next);
    }, delay);
  };

  useEffect(() => {
    return () => {
      if (retryTimerRef.current !== null) {
        window.clearTimeout(retryTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const img = imgRef.current;
    if (!img || stage >= MAX_STAGE) return;
    if (img.complete && img.naturalWidth === 0) {
      scheduleNextStage(stage);
    }
  }, [stage]);

  useEffect(() => {
    if (stage < MAX_STAGE || hasOnlineRecovered) return;
    const handleOnline = () => {
      setHasOnlineRecovered(true);
      setStage(0);
    };
    window.addEventListener('online', handleOnline);
    return () => window.removeEventListener('online', handleOnline);
  }, [stage, hasOnlineRecovered]);

  if (stage >= MAX_STAGE) {
    return (
      <ImageFallbackBox
        alt={label}
        className={`w-full min-h-[280px] rounded-2xl ${className}`}
        tone={fallbackTone}
      />
    );
  }

  const useWebp = stage === 0 || stage === 1;
  const desktopWebp = stage === 1 ? appendRetryParam(desktopAsset.webp, 1) : desktopAsset.webp;
  const mobileWebp = stage === 1 ? appendRetryParam(mobileAsset.webp, 1) : mobileAsset.webp;

  const desktopFallback =
    stage === 0
      ? desktopAsset.fallback
      : stage === 1
        ? appendRetryParam(desktopAsset.fallback, 1)
        : stage === 2
          ? appendRetryParam(desktopAsset.fallback, 2)
          : desktopAsset.remoteFallback;

  const mobileFallback =
    stage === 0
      ? mobileAsset.fallback
      : stage === 1
        ? appendRetryParam(mobileAsset.fallback, 1)
        : stage === 2
          ? appendRetryParam(mobileAsset.fallback, 2)
          : mobileAsset.remoteFallback;

  const handleError = () => {
    scheduleNextStage(stage);
  };

  return (
    <picture className={pictureClassName}>
      {useWebp && (
        <source
          media={desktopMedia}
          srcSet={desktopWebp}
          type="image/webp"
          width={desktopAsset.width}
          height={desktopAsset.height}
        />
      )}
      <source
        media={desktopMedia}
        srcSet={desktopFallback}
        width={desktopAsset.width}
        height={desktopAsset.height}
      />
      {useWebp && <source srcSet={mobileWebp} type="image/webp" />}
      <img
        ref={imgRef}
        src={mobileFallback}
        alt={label}
        width={mobileAsset.width}
        height={mobileAsset.height}
        loading={loadingAttr}
        decoding={decodingAttr}
        fetchPriority={fetchPriorityAttr}
        referrerPolicy="no-referrer"
        onError={handleError}
        className={className}
      />
    </picture>
  );
}

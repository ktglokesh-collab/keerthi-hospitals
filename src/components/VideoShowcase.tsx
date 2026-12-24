'use client';

import { Pause, Play, Gauge } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface VideoShowcaseProps {
  mp4Src: string;
  mobileMp4Src?: string;
  webmSrc?: string;
  posterSrc: string;
  title: string;
  allowSpeedControl?: boolean;
  isBackground?: boolean;
  className?: string;
  overlayClassName?: string;
  controlsPlacement?: 'bottom-right' | 'bottom-left';
}

const SPEED_OPTIONS = [0.75, 1, 1.25] as const;

export function VideoShowcase({
  mp4Src,
  mobileMp4Src,
  webmSrc,
  posterSrc,
  title,
  allowSpeedControl = false,
  isBackground = false,
  className = '',
  overlayClassName = '',
  controlsPlacement = 'bottom-right',
}: VideoShowcaseProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [useMobileSrc, setUseMobileSrc] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mqMobile = window.matchMedia('(max-width: 767px)');

    const syncMotion = () => {
      const reduce = mqMotion.matches;
      setReducedMotion(reduce);
      const v = videoRef.current;
      if (!v) return;
      if (reduce) {
        v.pause();
        setIsPlaying(false);
      } else {
        v.play()
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      }
    };

    const syncSize = () => {
      setUseMobileSrc(mqMobile.matches && Boolean(mobileMp4Src));
    };

    syncSize();
    syncMotion();

    mqMotion.addEventListener('change', syncMotion);
    mqMobile.addEventListener('change', syncSize);
    return () => {
      mqMotion.removeEventListener('change', syncMotion);
      mqMobile.removeEventListener('change', syncSize);
    };
  }, [mobileMp4Src]);

  useEffect(() => {
    const v = videoRef.current;
    if (v) {
      v.playbackRate = playbackRate;
    }
  }, [playbackRate]);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v || hasError) return;
    if (v.paused) {
      v.play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      v.pause();
      setIsPlaying(false);
    }
  };

  const cycleSpeed = () => {
    const idx = SPEED_OPTIONS.indexOf(playbackRate as (typeof SPEED_OPTIONS)[number]);
    const next = SPEED_OPTIONS[(idx + 1) % SPEED_OPTIONS.length];
    setPlaybackRate(next);
  };

  return (
    <div
      className={`${
        isBackground ? 'absolute inset-0 h-full w-full' : 'relative'
      } overflow-hidden bg-[#0c1b2c] ${className}`}
    >
      {!hasError ? (
        <video
          ref={videoRef}
          className="h-full w-full object-cover"
          autoPlay={!reducedMotion}
          muted
          loop
          playsInline
          preload="metadata"
          poster={posterSrc}
          aria-label={title}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onError={() => setHasError(true)}
        >
          {!useMobileSrc && webmSrc && <source src={webmSrc} type="video/webm" />}
          <source src={useMobileSrc && mobileMp4Src ? mobileMp4Src : mp4Src} type="video/mp4" />
        </video>
      ) : (
        <img
          src={posterSrc}
          alt={title}
          className="h-full w-full object-cover"
        />
      )}

      {overlayClassName && (
        <div className={`pointer-events-none absolute inset-0 ${overlayClassName}`} />
      )}

      {!hasError && (
        <div
          className={`absolute z-20 flex items-center gap-2 ${
            controlsPlacement === 'bottom-left' ? 'bottom-4 left-4' : 'bottom-4 right-4'
          }`}
        >
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? `Pause ${title}` : `Play ${title}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#0c1b2c]/85 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-sm transition-colors hover:bg-[#0c1b2c]"
          >
            {isPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                Pause
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                Play
              </>
            )}
          </button>

          {allowSpeedControl && (
            <button
              type="button"
              onClick={cycleSpeed}
              aria-label={`Change playback speed, currently ${playbackRate}x`}
              className="font-mono-spec inline-flex items-center gap-1 rounded-full border border-white/25 bg-[#0c1b2c]/85 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm transition-colors hover:bg-[#0c1b2c]"
            >
              <Gauge className="h-3.5 w-3.5 text-[#7cc8ff]" aria-hidden="true" />
              {playbackRate}x
            </button>
          )}
        </div>
      )}
    </div>
  );
}

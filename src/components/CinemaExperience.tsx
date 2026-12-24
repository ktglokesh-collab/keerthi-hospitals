'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Menu,
  Phone,
  RotateCcw,
  X,
} from 'lucide-react';
import Link from 'next/link';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { KineticButton, KineticLink } from '@/components/KineticButton';
import { HOSPITAL_INFO, SERVICES } from '@/data/hospital';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface ClipSegment {
  id: string;
  basePath: string;
  count: number;
  moveStart: number;
  moveEnd: number;
  holdEnd: number;
}

const CLIPS: ClipSegment[] = [
  {
    id: '01-aerial-horizon',
    basePath: '/media/film/01-aerial-horizon',
    count: 48,
    moveStart: 0.0,
    moveEnd: 0.024,
    holdEnd: 0.036,
  },
  {
    id: '02-roadside-approach',
    basePath: '/media/film/02-roadside-approach',
    count: 96,
    moveStart: 0.036,
    moveEnd: 0.1,
    holdEnd: 0.152, // Freeze 1
  },
  {
    id: '03-campus-orbit',
    basePath: '/media/film/03-campus-orbit',
    count: 144,
    moveStart: 0.152,
    moveEnd: 0.232,
    holdEnd: 0.282, // Freeze 2
  },
  {
    id: '05-gatehouse-welcome',
    basePath: '/media/film/05-gatehouse-welcome',
    count: 48,
    moveStart: 0.282,
    moveEnd: 0.324,
    holdEnd: 0.324,
  },
  {
    id: '04-gate-pillar-reveal',
    basePath: '/media/film/04-gate-pillar-reveal',
    count: 128,
    moveStart: 0.324,
    moveEnd: 0.404,
    holdEnd: 0.456, // Freeze 3
  },
  {
    id: '06-courtyard-axis',
    basePath: '/media/film/06-courtyard-axis',
    count: 96,
    moveStart: 0.456,
    moveEnd: 0.522,
    holdEnd: 0.58, // Freeze 4
  },
  {
    id: '07-portico-ascent',
    basePath: '/media/film/07-portico-ascent',
    count: 96,
    moveStart: 0.58,
    moveEnd: 0.642,
    holdEnd: 0.694, // Freeze 5
  },
  {
    id: '08-glass-door-entry',
    basePath: '/media/film/08-glass-door-entry',
    count: 96,
    moveStart: 0.694,
    moveEnd: 0.78,
    holdEnd: 0.78,
  },
  {
    id: '09-reception-emblem',
    basePath: '/media/film/09-reception-emblem',
    count: 84,
    moveStart: 0.78,
    moveEnd: 0.836,
    holdEnd: 0.886, // Freeze 6
  },
  {
    id: '10-oak-corridor',
    basePath: '/media/film/10-oak-corridor',
    count: 104,
    moveStart: 0.886,
    moveEnd: 0.936,
    holdEnd: 0.936,
  },
  {
    id: '11-atrium-sanctuary',
    basePath: '/media/film/11-atrium-sanctuary',
    count: 144,
    moveStart: 0.936,
    moveEnd: 0.968,
    holdEnd: 1.0, // Permanent Freeze 7
  },
];

interface HoldSpec {
  id: string;
  label: string;
  jumpPct: number;
  moveEnd: number;
  holdEnd: number;
  permanent?: boolean;
}

const HOLD_SPECS: HoldSpec[] = [
  { id: 'hold-1', label: 'Arrival', jumpPct: 0.126, moveEnd: 0.1, holdEnd: 0.152 },
  { id: 'hold-2', label: 'Location', jumpPct: 0.257, moveEnd: 0.232, holdEnd: 0.282 },
  { id: 'hold-3', label: 'Philosophy', jumpPct: 0.43, moveEnd: 0.404, holdEnd: 0.456 },
  { id: 'hold-4', label: 'Specialties', jumpPct: 0.551, moveEnd: 0.522, holdEnd: 0.58 },
  { id: 'hold-5', label: '24×7 Care', jumpPct: 0.668, moveEnd: 0.642, holdEnd: 0.694 },
  { id: 'hold-6', label: 'Facilities', jumpPct: 0.861, moveEnd: 0.836, holdEnd: 0.886 },
  { id: 'hold-7', label: 'Care Desk', jumpPct: 0.992, moveEnd: 0.968, holdEnd: 1.0, permanent: true },
];

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function easeInOutSine(t: number) {
  return -(Math.cos(Math.PI * t) - 1) / 2;
}

function frameFloatForClip(
  seg: ClipSegment,
  clipIndex: number,
  progress: number,
  videoSyncFrame: number
) {
  if (clipIndex === 0) {
    // Match exact opening aerial frame so transitioning from <video> to <canvas> never jumps backwards
    return Math.min(seg.count - 1, Math.max(0, videoSyncFrame));
  }
  if (progress <= seg.moveStart) return 0;
  if (progress >= seg.moveEnd) return seg.count - 1;
  const t = clamp01((progress - seg.moveStart) / (seg.moveEnd - seg.moveStart));
  return easeInOutSine(t) * (seg.count - 1);
}

function computeHoldOverlay(p: number, spec: HoldSpec) {
  const inStart = spec.moveEnd - 0.015;
  const inEnd = spec.moveEnd + 0.004;

  if (spec.permanent) {
    const a = smoothstep(inStart, spec.moveEnd + 0.006, p);
    return { alpha: a, y: (1 - a) * 14 };
  }

  const outStart = spec.holdEnd - 0.004;
  const outEnd = spec.holdEnd + 0.014;

  if (p <= inStart || p >= outEnd) return { alpha: 0, y: p <= inStart ? 12 : -10 };
  if (p < inEnd) {
    const a = smoothstep(inStart, inEnd, p);
    return { alpha: a, y: (1 - a) * 12 };
  }
  if (p > outStart) {
    const out = smoothstep(outStart, outEnd, p);
    return { alpha: 1 - out, y: -out * 10 };
  }
  return { alpha: 1, y: 0 };
}

function isPinnedAnchor(clipIdx: number, idx: number, count: number) {
  return idx === 0 || idx === Math.floor(count / 2) || idx === count - 1 || clipIdx <= 1;
}

function drawCoverBitmap(
  ctx: CanvasRenderingContext2D,
  bmp: ImageBitmap,
  w: number,
  h: number,
  sealBmp: ImageBitmap | null
) {
  const scale = Math.max(w / bmp.width, h / bmp.height);
  const dw = bmp.width * scale;
  const dh = bmp.height * scale;
  const dx = (w - dw) / 2;
  const dy = (h - dh) / 2;
  ctx.drawImage(bmp, dx, dy, dw, dh);

  // Only paint corner crest when Gemini watermark region [1132..1188] intersects visible crop (hides cleanly on 390px & 1024x768)
  const visibleSrcRight = (w - dx) / scale;
  if (sealBmp && visibleSrcRight > 1130) {
    const bw = dw * (198 / 1280);
    const bh = dh * (86 / 720);
    const sx = Math.min(w - bw - 8, dx + dw * 0.8711 - bw / 2);
    const sy = Math.min(h - bh - 8, dy + dh * 0.8333 - bh / 2);
    ctx.drawImage(sealBmp, sx, sy, bw, bh);
  }
}

export function CinemaExperience() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const stageScaleRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const openingVideoRef = useRef<HTMLVideoElement | null>(null);
  const sealBmpRef = useRef<ImageBitmap | null>(null);
  const menuWrapRef = useRef<HTMLDivElement | null>(null);
  const scrollCueRef = useRef<HTMLDivElement | null>(null);
  const doorLeftRef = useRef<HTMLDivElement | null>(null);
  const doorRightRef = useRef<HTMLDivElement | null>(null);
  const preludeContentRef = useRef<HTMLDivElement | null>(null);
  const preludeBorderRef = useRef<HTMLDivElement | null>(null);
  const holdOuterRefs = useRef<(HTMLElement | null)[]>([]);
  const holdCardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const lenisRef = useRef<Lenis | null>(null);

  const blobsRef = useRef<Record<string, (Blob | null)[]>>(
    Object.fromEntries(CLIPS.map((c) => [c.id, new Array(c.count).fill(null)]))
  );
  const bitmapsRef = useRef<Record<string, (ImageBitmap | null)[]>>(
    Object.fromEntries(CLIPS.map((c) => [c.id, new Array(c.count).fill(null)]))
  );
  const decodingKeysRef = useRef<Set<string>>(new Set());

  const targetProgressRef = useRef(0);
  const renderProgressRef = useRef(0);
  const lastDrawnProgressRef = useRef(-1);
  const dirtyRef = useRef(true);
  const prevActiveBeatRef = useRef(-1);
  const enteringRef = useRef(false);
  const canvasDprSizeRef = useRef({ w: 0, h: 0 });
  const lastRenderedBmpRef = useRef<ImageBitmap | null>(null);
  const activeClipIdxRef = useRef(0);
  const lastEvictClipRef = useRef(0);
  const vidSyncFrameRef = useRef(47);

  const [hasEntered, setHasEntered] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const getNearestBitmap = useCallback((clipId: string, idx: number, count: number) => {
    const arr = bitmapsRef.current[clipId];
    if (!arr) return null;
    const clamped = Math.max(0, Math.min(count - 1, idx));
    if (arr[clamped]) return arr[clamped];

    for (let offset = 1; offset < count; offset++) {
      if (arr[clamped - offset]) return arr[clamped - offset];
      if (arr[clamped + offset]) return arr[clamped + offset];
    }
    return null;
  }, []);

  const decodeBlobSlot = useCallback(async (clipIdx: number, idx: number) => {
    const clip = CLIPS[clipIdx];
    if (!clip) return;
    const key = `${clip.id}:${idx}`;
    if (bitmapsRef.current[clip.id][idx] || decodingKeysRef.current.has(key)) return;
    const blob = blobsRef.current[clip.id][idx];
    if (!blob) return;

    decodingKeysRef.current.add(key);
    try {
      const bmp = await createImageBitmap(blob);
      bitmapsRef.current[clip.id][idx] = bmp;
      if (Math.abs(clipIdx - activeClipIdxRef.current) <= 1) {
        dirtyRef.current = true;
      }
    } catch {
    } finally {
      decodingKeysRef.current.delete(key);
    }
  }, []);

  // Sliding VRAM window manager: tighter bounds on compact mobile screens to prevent memory spikes
  const syncBitmapWindow = useCallback(
    (centerClipIdx: number) => {
      if (Math.abs(centerClipIdx - lastEvictClipRef.current) < 1) return;
      lastEvictClipRef.current = centerClipIdx;
      const evictDist = window.innerWidth < 768 ? 1 : 2;

      for (let c = 0; c < CLIPS.length; c++) {
        const seg = CLIPS[c];
        const dist = Math.abs(c - centerClipIdx);
        if (dist > evictDist) {
          const arr = bitmapsRef.current[seg.id];
          for (let i = 0; i < seg.count; i++) {
            const bmp = arr[i];
            if (bmp && !isPinnedAnchor(c, i, seg.count)) {
              bmp.close();
              arr[i] = null;
            }
          }
        } else if (dist <= 1) {
          for (let i = 0; i < seg.count; i++) {
            if (!bitmapsRef.current[seg.id][i] && blobsRef.current[seg.id][i]) {
              void decodeBlobSlot(c, i);
            }
          }
        }
      }
    },
    [decodeBlobSlot]
  );

  const drawSubframe = useCallback(
    (
      ctx: CanvasRenderingContext2D,
      seg: ClipSegment,
      floatIdx: number,
      cw: number,
      ch: number,
      alpha = 1
    ) => {
      const idx0 = Math.max(0, Math.min(seg.count - 1, Math.floor(floatIdx)));
      const idx1 = Math.max(0, Math.min(seg.count - 1, Math.ceil(floatIdx)));
      const frac = floatIdx - idx0;

      const bmp0 = getNearestBitmap(seg.id, idx0, seg.count);
      if (!bmp0) return false;

      if (alpha >= 0.99) {
        lastRenderedBmpRef.current = bmp0;
      }

      ctx.globalAlpha = alpha;
      drawCoverBitmap(ctx, bmp0, cw, ch, sealBmpRef.current);

      if (idx1 !== idx0 && frac > 0.08 && frac < 0.92) {
        const bmp1 = getNearestBitmap(seg.id, idx1, seg.count);
        if (bmp1 && bmp1 !== bmp0) {
          ctx.globalAlpha = alpha * frac;
          drawCoverBitmap(ctx, bmp1, cw, ch, sealBmpRef.current);
        }
      }
      ctx.globalAlpha = 1;
      return true;
    },
    [getNearestBitmap]
  );

  // Bounded-concurrency fetch -> Blob + createImageBitmap pipeline (halved mobile stride saves phone RAM & cellular data)
  useEffect(() => {
    let cancelled = false;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncRm = () => setReducedMotion(mq.matches);
    syncRm();
    mq.addEventListener('change', syncRm);

    fetch('/images/brand/keerthi-seal.png')
      .then((r) => r.blob())
      .then((b) => createImageBitmap(b))
      .then((bmp) => {
        if (!cancelled) {
          sealBmpRef.current = bmp;
          dirtyRef.current = true;
        }
      })
      .catch(() => {});

    const compactPhone = window.innerWidth < 768;
    const frameStride = compactPhone ? 2 : 1;

    type QueueItem = { clipIdx: number; clipId: string; idx: number; url: string };
    const queue: QueueItem[] = [];
    const queuedSet = new Set<string>();
    const enqueue = (clipIdx: number, clip: ClipSegment, idx: number) => {
      const clampedIdx = Math.max(0, Math.min(clip.count - 1, idx));
      const key = `${clip.id}:${clampedIdx}`;
      if (queuedSet.has(key)) return;
      queuedSet.add(key);
      queue.push({
        clipIdx,
        clipId: clip.id,
        idx: clampedIdx,
        url: `${clip.basePath}/frame-${String(clampedIdx + 1).padStart(3, '0')}.webp`,
      });
    };

    // Wave 0 (~33 frames): anchors for ALL 11 clips FIRST
    CLIPS.forEach((c, ci) => {
      enqueue(ci, c, 0);
      enqueue(ci, c, Math.floor(c.count / 2));
      enqueue(ci, c, c.count - 1);
    });
    // Wave 1: step-8 frames across all clips
    CLIPS.forEach((c, ci) => {
      for (let i = 0; i < c.count; i += 8) enqueue(ci, c, i);
    });
    // Wave 2: full density on desktop, smart stride-2 on phones
    CLIPS.forEach((c, ci) => {
      const step = ci <= 1 ? 1 : frameStride;
      for (let i = 0; i < c.count; i += step) enqueue(ci, c, i);
    });

    const loadItem = async (item: QueueItem) => {
      if (cancelled || blobsRef.current[item.clipId][item.idx]) return;
      try {
        const res = await fetch(item.url);
        if (!res.ok || cancelled) return;
        const blob = await res.blob();
        if (cancelled) return;
        blobsRef.current[item.clipId][item.idx] = blob;

        const seg = CLIPS[item.clipIdx];
        const nearActive = Math.abs(item.clipIdx - activeClipIdxRef.current) <= 1;
        if (nearActive || isPinnedAnchor(item.clipIdx, item.idx, seg.count)) {
          await decodeBlobSlot(item.clipIdx, item.idx);
        }
      } catch {}
    };

    const runWorkers = async () => {
      const pending = [...queue];
      const workerCount = 6;
      const takeNext = (): QueueItem | undefined => {
        if (pending.length === 0) return undefined;
        const focus = activeClipIdxRef.current;
        if (pending.length > 33) {
          const hit = pending.findIndex((it) => it.clipIdx === focus || it.clipIdx === focus + 1);
          if (hit > 0) {
            return pending.splice(hit, 1)[0];
          }
        }
        return pending.shift();
      };

      const workers = Array.from({ length: workerCount }, async () => {
        while (!cancelled) {
          const item = takeNext();
          if (!item) break;
          await loadItem(item);
        }
      });
      await Promise.all(workers);
    };
    runWorkers();

    return () => {
      cancelled = true;
      mq.removeEventListener('change', syncRm);
    };
  }, [decodeBlobSlot]);

  const renderSceneAtProgress = useCallback(
    (p: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d', { alpha: false });
      if (!ctx) return;

      const isCompact = window.innerWidth < 768 || window.matchMedia('(pointer: coarse)').matches;
      const dpr = Math.min(window.devicePixelRatio || 1, isCompact ? 1.25 : 1.5);
      const cw = Math.max(1, Math.round(window.innerWidth * dpr));
      const ch = Math.max(1, Math.round(window.innerHeight * dpr));
      if (canvasDprSizeRef.current.w !== cw || canvasDprSizeRef.current.h !== ch) {
        canvasDprSizeRef.current = { w: cw, h: ch };
        canvas.width = cw;
        canvas.height = ch;
        ctx.fillStyle = '#d8e0e8';
        ctx.fillRect(0, 0, cw, ch);
      }

      let clipIdx = CLIPS.length - 1;
      for (let i = 0; i < CLIPS.length; i++) {
        if (p <= CLIPS[i].holdEnd) {
          clipIdx = i;
          break;
        }
      }
      activeClipIdxRef.current = clipIdx;
      syncBitmapWindow(clipIdx);

      const vid = openingVideoRef.current;
      if (vid && p < 0.002) {
        vidSyncFrameRef.current = vid.ended
          ? 47
          : Math.min(47, Math.max(0, Math.round((vid.currentTime || 0) * 16)));
      }

      const curr = CLIPS[clipIdx];
      const next = CLIPS[clipIdx + 1];
      const prev = clipIdx > 0 ? CLIPS[clipIdx - 1] : null;
      const bridgeHalf = 0.016;
      const syncF = vidSyncFrameRef.current;

      if (next && p >= curr.holdEnd - bridgeHalf) {
        const t = smoothstep(curr.holdEnd - bridgeHalf, curr.holdEnd + bridgeHalf, p);
        const drewCurr = drawSubframe(
          ctx,
          curr,
          frameFloatForClip(curr, clipIdx, p, syncF),
          cw,
          ch,
          1
        );
        if (!drewCurr && lastRenderedBmpRef.current) {
          drawCoverBitmap(ctx, lastRenderedBmpRef.current, cw, ch, sealBmpRef.current);
        }
        drawSubframe(ctx, next, frameFloatForClip(next, clipIdx + 1, p, syncF), cw, ch, t);
        return;
      }

      if (prev && p <= curr.moveStart + bridgeHalf) {
        const t = smoothstep(prev.holdEnd - bridgeHalf, prev.holdEnd + bridgeHalf, p);
        const drewPrev = drawSubframe(
          ctx,
          prev,
          frameFloatForClip(prev, clipIdx - 1, p, syncF),
          cw,
          ch,
          1
        );
        if (!drewPrev && lastRenderedBmpRef.current) {
          drawCoverBitmap(ctx, lastRenderedBmpRef.current, cw, ch, sealBmpRef.current);
        }
        drawSubframe(ctx, curr, frameFloatForClip(curr, clipIdx, p, syncF), cw, ch, t);
        return;
      }

      const drew = drawSubframe(
        ctx,
        curr,
        frameFloatForClip(curr, clipIdx, p, syncF),
        cw,
        ch,
        1
      );
      if (!drew && lastRenderedBmpRef.current) {
        ctx.globalAlpha = 1;
        drawCoverBitmap(ctx, lastRenderedBmpRef.current, cw, ch, sealBmpRef.current);
      }
    },
    [drawSubframe, syncBitmapWindow]
  );

  // Pure imperative DOM styling inside rAF — zero React reconciler conflicts or blur compositor flicker
  const applyScrollOverlays = useCallback((p: number) => {
    const vid = openingVideoRef.current;
    if (vid) {
      const vidOpacity = p <= 0.002 ? 1 : clamp01(1 - (p - 0.002) / 0.014);
      vid.style.opacity = vidOpacity.toFixed(3);
      vid.style.visibility = vidOpacity > 0.01 ? 'visible' : 'hidden';
      if (p > 0.025 && !vid.paused) vid.pause();
    }

    const scrollCueEl = scrollCueRef.current;
    if (scrollCueEl) {
      const cueAlpha = 1 - smoothstep(0.004, 0.022, p);
      scrollCueEl.style.opacity = cueAlpha.toFixed(3);
      scrollCueEl.style.visibility = cueAlpha > 0.01 ? 'visible' : 'hidden';
      const cueBtn = scrollCueEl.querySelector('button');
      if (cueBtn) {
        cueBtn.tabIndex = cueAlpha > 0.45 ? 0 : -1;
        cueBtn.style.pointerEvents = cueAlpha > 0.45 ? 'auto' : 'none';
      }
    }

    const menuEl = menuWrapRef.current;
    if (menuEl) {
      const menuAlpha = smoothstep(0.024, 0.052, p);
      menuEl.style.opacity = menuAlpha.toFixed(3);
      menuEl.style.pointerEvents = menuAlpha > 0.45 ? 'auto' : 'none';
      const menuBtn = menuEl.querySelector('button');
      if (menuBtn) menuBtn.tabIndex = menuAlpha > 0.45 ? 0 : -1;
    }

    let focusedBeat = -1;
    for (let i = 0; i < HOLD_SPECS.length; i++) {
      const spec = HOLD_SPECS[i];
      const { alpha, y } = computeHoldOverlay(p, spec);
      const outer = holdOuterRefs.current[i];
      const card = holdCardRefs.current[i];
      const visible = alpha > 0.01;
      const interactive = alpha > 0.55;

      if (outer) {
        outer.style.opacity = alpha.toFixed(3);
        outer.style.visibility = visible ? 'visible' : 'hidden';
        outer.style.pointerEvents = interactive ? 'auto' : 'none';
        outer.setAttribute('aria-hidden', interactive ? 'false' : 'true');
      }
      if (card) {
        card.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`;
      }
      if (interactive) {
        focusedBeat = i;
      }
    }

    if (focusedBeat !== prevActiveBeatRef.current) {
      const oldBeat = prevActiveBeatRef.current;
      prevActiveBeatRef.current = focusedBeat;

      if (oldBeat >= 0 && holdOuterRefs.current[oldBeat]) {
        holdOuterRefs.current[oldBeat]!
          .querySelectorAll<HTMLElement>('a, button')
          .forEach((el) => {
            el.tabIndex = -1;
          });
      }
      if (focusedBeat >= 0 && holdOuterRefs.current[focusedBeat]) {
        holdOuterRefs.current[focusedBeat]!
          .querySelectorAll<HTMLElement>('a, button')
          .forEach((el) => {
            el.tabIndex = 0;
          });
      }
    }
  }, []);

  useLayoutEffect(() => {
    if (menuWrapRef.current) {
      menuWrapRef.current.style.opacity = reducedMotion || menuOpen ? '1' : '0';
      menuWrapRef.current.style.pointerEvents = reducedMotion || menuOpen ? 'auto' : 'none';
    }
    for (let i = 0; i < holdOuterRefs.current.length; i++) {
      const outer = holdOuterRefs.current[i];
      if (!outer) continue;
      outer.style.opacity = '0';
      outer.style.visibility = 'hidden';
      outer.style.pointerEvents = 'none';
      outer.setAttribute('aria-hidden', 'true');
      outer.querySelectorAll<HTMLElement>('a, button').forEach((el) => {
        el.tabIndex = -1;
      });
    }
  }, [reducedMotion, menuOpen]);

  useGSAP(
    () => {
      const track = trackRef.current;
      if (!track) return;

      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const lenis = new Lenis({
          lerp: 0.06,
          smoothWheel: true,
          wheelMultiplier: 0.9,
          syncTouch: false, // Native OS touch momentum prevents JS touch lag on iOS/Android
          autoRaf: false,
        });
        lenisRef.current = lenis;
        if (!enteringRef.current) {
          lenis.stop();
        }

        lenis.on('scroll', () => {
          ScrollTrigger.update();
        });

        const st = ScrollTrigger.create({
          trigger: track,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.08,
          onUpdate: (self) => {
            targetProgressRef.current = self.progress;
          },
        });

        const onTick = (time: number) => {
          lenis.raf(time * 1000);
          const diff = targetProgressRef.current - renderProgressRef.current;
          if (Math.abs(diff) > 0.00004) {
            renderProgressRef.current += diff * 0.34;
          } else {
            renderProgressRef.current = targetProgressRef.current;
          }

          if (
            dirtyRef.current ||
            Math.abs(renderProgressRef.current - lastDrawnProgressRef.current) > 0.00001
          ) {
            dirtyRef.current = false;
            lastDrawnProgressRef.current = renderProgressRef.current;
            renderSceneAtProgress(renderProgressRef.current);
            applyScrollOverlays(renderProgressRef.current);
          }
        };

        const onResize = () => {
          dirtyRef.current = true;
          renderSceneAtProgress(renderProgressRef.current);
        };
        window.addEventListener('resize', onResize);

        gsap.ticker.add(onTick);
        gsap.ticker.lagSmoothing(0);
        renderSceneAtProgress(0);
        applyScrollOverlays(0);

        return () => {
          window.removeEventListener('resize', onResize);
          gsap.ticker.remove(onTick);
          st.kill();
          lenis.destroy();
          lenisRef.current = null;
        };
      });

      return () => mm.revert();
    },
    { scope: containerRef, dependencies: [applyScrollOverlays, renderSceneAtProgress] }
  );

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (menuOpen || !hasEntered) lenis.stop();
    else lenis.start();
  }, [menuOpen, hasEntered]);

  const enterWorld = useCallback(() => {
    if (enteringRef.current || hasEntered) return;
    enteringRef.current = true;

    const vid = openingVideoRef.current;
    if (vid) {
      vid.currentTime = 0;
      vid.play().catch(() => {});
    }

    if (reducedMotion) {
      setHasEntered(true);
      lenisRef.current?.start();
      return;
    }

    // Apply architectural parting edge shadow strictly on motion start (0 seam while closed)
    if (doorLeftRef.current) {
      doorLeftRef.current.style.boxShadow = '16px 0 48px rgba(0,0,0,0.18)';
    }
    if (doorRightRef.current) {
      doorRightRef.current.style.boxShadow = '-16px 0 48px rgba(0,0,0,0.18)';
    }

    const tl = gsap.timeline({
      onComplete: () => {
        setHasEntered(true);
        lenisRef.current?.start();
      },
    });

    tl.to([preludeContentRef.current, preludeBorderRef.current], {
      opacity: 0,
      scale: 0.985,
      y: -12,
      duration: 0.36,
      ease: 'power2.inOut',
    })
      .to(
        [doorLeftRef.current, doorRightRef.current],
        {
          xPercent: (idx: number) => (idx === 0 ? -100 : 100),
          duration: 1.0,
          ease: 'power4.inOut',
        },
        '-=0.22'
      )
      .fromTo(
        stageScaleRef.current,
        { scale: 1.05 },
        { scale: 1, duration: 1.1, ease: 'power3.out' },
        '<'
      );
  }, [hasEntered, reducedMotion]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const jumpToProgress = useCallback(
    (targetPct: number) => {
      setMenuOpen(false);
      if (!hasEntered) {
        enteringRef.current = true;
        setHasEntered(true);
      }
      const track = trackRef.current;
      if (!track) return;
      const maxScroll = track.offsetHeight - window.innerHeight;
      const targetY = Math.round(maxScroll * clamp01(targetPct));
      const lenis = lenisRef.current;
      if (lenis && !reducedMotion) {
        lenis.start();
        lenis.scrollTo(targetY, {
          duration: 1.8,
          easing: (t) => 1 - Math.pow(1 - t, 4),
        });
      } else {
        window.scrollTo({ top: targetY, behavior: 'auto' });
      }
    },
    [hasEntered, reducedMotion]
  );

  return (
    <div ref={containerRef}>
      {/* Keyboard skip link straight to final Care Console hold */}
      <button
        type="button"
        onClick={() => jumpToProgress(0.992)}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-[#1d1d1f] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
      >
        Skip cinema film to Hospital Care &amp; Appointments Desk
      </button>

      {/* Sole Minimal Top-Right Menu Trigger — pure solid ink */}
      <div ref={menuWrapRef} className="fixed right-5 top-5 z-50 sm:right-8 sm:top-7">
        <KineticButton
          onClick={() => setMenuOpen(true)}
          variant="ink"
          ariaLabel="Open hospital navigation and chapters"
          className="!px-5 !py-2.5 !text-xs shadow-[0_10px_28px_rgba(0,0,0,0.28)]"
          trailing={<Menu className="h-3.5 w-3.5" aria-hidden="true" />}
        >
          Menu
        </KineticButton>
      </div>

      {!reducedMotion ? (
        /* Responsive runway: natural thumb distance on mobile, deep luxury runway on desktop */
        <div ref={trackRef} className="relative h-[1400vh] w-full touch-pan-y sm:h-[1850vh] lg:h-[2400vh]">
          {/* PERMANENT FIXED VIEWPORT STAGE */}
          <div
            ref={stageScaleRef}
            className="fixed inset-0 z-0 h-[100dvh] w-full overflow-hidden bg-[#d8e0e8]"
          >
            <canvas
              ref={canvasRef}
              aria-label="Keerthi Hospitals continuous architectural film"
              className="absolute inset-0 h-full w-full"
            />

            {/* One-Way Opening Dawn Aerial Video */}
            <video
              ref={openingVideoRef}
              src="/media/videos/aerial-opening.mp4"
              poster="/media/videos/aerial-opening-poster.webp"
              muted
              playsInline
              preload="auto"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />

            {/* Start-of-Tour "Scroll" Prompt Pill (appears cleanly once doors open, fades out as visitor scrolls) */}
            <div
              ref={scrollCueRef}
              className="pointer-events-none fixed inset-x-0 bottom-[max(1.75rem,env(safe-area-inset-bottom))] z-30 flex justify-center"
            >
              <button
                type="button"
                onClick={() => jumpToProgress(HOLD_SPECS[0].jumpPct)}
                className="solid-pill-btn pointer-events-auto inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold tracking-[0.04em] text-[#1d1d1f] shadow-[0_10px_28px_rgba(0,0,0,0.22)] hover:bg-[#1d1d1f] hover:text-white"
              >
                <span>Scroll</span>
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            {/* CHECKPOINT 1 — 100% Solid Apple White Block (0 backdrop-blur shimmer) */}
            <section
              ref={(el) => { holdOuterRefs.current[0] = el; }}
              className="fixed inset-0 z-20 flex items-center justify-center px-4 sm:px-10"
            >
              <div
                ref={(el) => { holdCardRefs.current[0] = el; }}
                className="max-h-[84dvh] w-full max-w-[38rem] overflow-y-auto rounded-[24px] bg-white p-6 text-center shadow-[0_28px_72px_-14px_rgba(0,0,0,0.28),0_4px_18px_-4px_rgba(0,0,0,0.08)] sm:p-11"
              >
                <h1 className="font-display-serif text-3xl font-semibold tracking-[-0.025em] text-[#1d1d1f] sm:text-6xl">
                  Keerthi Hospitals
                </h1>
                <p className="mt-2.5 text-base font-medium tracking-[-0.01em] text-[#1b4d7e] sm:mt-3 sm:text-xl">
                  Compassionate Care, Trusted Expertise
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:mt-7">
                  <KineticButton
                    onClick={() => jumpToProgress(HOLD_SPECS[3].jumpPct)}
                    variant="blue"
                    trailing={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                  >
                    Explore Services
                  </KineticButton>
                  <KineticLink
                    href={HOSPITAL_INFO.phoneHref}
                    variant="crimson"
                    icon={<Phone className="h-4 w-4" aria-hidden="true" />}
                  >
                    {HOSPITAL_INFO.phoneDisplay}
                  </KineticLink>
                </div>
              </div>
            </section>

            {/* CHECKPOINT 2 — Solid Limestone Block */}
            <section
              ref={(el) => { holdOuterRefs.current[1] = el; }}
              className="fixed inset-0 z-20 flex items-center justify-center px-4 sm:px-10"
            >
              <div
                ref={(el) => { holdCardRefs.current[1] = el; }}
                className="max-h-[84dvh] w-full max-w-[40rem] overflow-y-auto rounded-[24px] bg-[#faf9f6] p-6 text-center shadow-[0_28px_72px_-14px_rgba(0,0,0,0.28),0_4px_18px_-4px_rgba(0,0,0,0.08)] sm:p-11"
              >
                <h2 className="font-display-serif text-3xl font-semibold leading-[1.08] tracking-[-0.025em] text-[#1d1d1f] sm:text-[3.25rem]">
                  Fasalwadi, Sangareddy{' '}
                  <span className="whitespace-nowrap italic text-[#1b4d7e]">
                    &middot; Open 24 Hours
                  </span>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#424245] sm:mt-4 sm:text-lg">
                  {HOSPITAL_INFO.addressFull}
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:mt-7">
                  <KineticLink
                    href="/contact"
                    variant="ink"
                    icon={<MapPin className="h-4 w-4" aria-hidden="true" />}
                  >
                    Map &amp; Directions
                  </KineticLink>
                  <KineticLink
                    href="/patient-info"
                    variant="light"
                    trailing={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                  >
                    Patient Visit Guide
                  </KineticLink>
                </div>
              </div>
            </section>

            {/* CHECKPOINT 3 — Solid Deep Charcoal Granite Block */}
            <section
              ref={(el) => { holdOuterRefs.current[2] = el; }}
              className="fixed inset-0 z-20 flex items-center justify-center px-4 sm:px-10"
            >
              <div
                ref={(el) => { holdCardRefs.current[2] = el; }}
                className="max-h-[84dvh] w-full max-w-[40rem] overflow-y-auto rounded-[24px] bg-[#161e27] p-6 text-center shadow-[0_32px_80px_-12px_rgba(0,0,0,0.52)] sm:p-11"
              >
                <h2 className="font-display-serif text-3xl font-semibold leading-[1.08] tracking-[-0.025em] text-[#f5f5f7] sm:text-[3.35rem]">
                  Treating every patient{' '}
                  <span className="italic text-[#a8c7e4]">like family.</span>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#cfd6df] sm:mt-4 sm:text-lg">
                  Experienced &amp; caring clinical team &middot; Affordable surgery costs &middot;
                  Clean hospital infrastructure
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:mt-7">
                  <KineticLink
                    href="/about"
                    variant="stone"
                    trailing={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                  >
                    Read Our Story
                  </KineticLink>
                  <KineticLink href="/testimonials" variant="pill-dark">
                    {`Patient Stories (${HOSPITAL_INFO.rating})`}
                  </KineticLink>
                </div>
              </div>
            </section>

            {/* CHECKPOINT 4 — Solid White Specialties Block */}
            <section
              ref={(el) => { holdOuterRefs.current[3] = el; }}
              className="fixed inset-0 z-20 flex items-center justify-center px-4 sm:px-10"
            >
              <div
                ref={(el) => { holdCardRefs.current[3] = el; }}
                className="max-h-[84dvh] w-full max-w-[46rem] overflow-y-auto rounded-[24px] bg-white p-6 text-center shadow-[0_28px_72px_-14px_rgba(0,0,0,0.28),0_4px_18px_-4px_rgba(0,0,0,0.08)] sm:p-11"
              >
                <h2 className="font-display-serif text-3xl font-semibold leading-[1.08] tracking-[-0.025em] text-[#1d1d1f] sm:text-[3.35rem]">
                  Six specialties{' '}
                  <span className="italic text-[#1b4d7e]">under one roof.</span>
                </h2>
                <div className="mt-6 flex flex-wrap justify-center gap-2.5">
                  {SERVICES.map((svc) => (
                    <KineticLink
                      key={svc.id}
                      href={`/services#${svc.id}`}
                      variant="pill-light"
                      className="!px-4 !py-2 !text-xs sm:!text-sm"
                    >
                      {svc.title}
                    </KineticLink>
                  ))}
                </div>
                <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                  <KineticLink
                    href="/services"
                    variant="blue"
                    trailing={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                  >
                    Explore All Services
                  </KineticLink>
                  <KineticLink href="/appointments" variant="light">
                    Request Appointment
                  </KineticLink>
                </div>
              </div>
            </section>

            {/* CHECKPOINT 5 — Solid Deep Portico Charcoal Block */}
            <section
              ref={(el) => { holdOuterRefs.current[4] = el; }}
              className="fixed inset-0 z-20 flex items-center justify-center px-4 sm:px-10"
            >
              <div
                ref={(el) => { holdCardRefs.current[4] = el; }}
                className="max-h-[84dvh] w-full max-w-[38rem] overflow-y-auto rounded-[24px] bg-[#18202a] p-6 text-center shadow-[0_32px_80px_-12px_rgba(0,0,0,0.52)] sm:p-11"
              >
                <h2 className="font-display-serif text-3xl font-semibold leading-[1.08] tracking-[-0.025em] text-[#f5f5f7] sm:text-[3.25rem]">
                  24×7 Emergency{' '}
                  <span className="italic text-[#e5a8ac]">&amp; Consultation Desk</span>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#cfd6df] sm:mt-4 sm:text-lg">
                  Immediate emergency stabilization any hour. Confirm specialist OPD timings
                  directly with our hospital front desk.
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:mt-7">
                  <KineticLink
                    href={HOSPITAL_INFO.phoneHref}
                    variant="crimson"
                    icon={<Phone className="h-4 w-4" aria-hidden="true" />}
                  >
                    {HOSPITAL_INFO.phoneDisplay}
                  </KineticLink>
                  <KineticLink
                    href="/doctors"
                    variant="stone"
                    trailing={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                  >
                    Doctors Directory
                  </KineticLink>
                </div>
              </div>
            </section>

            {/* CHECKPOINT 6 — Solid Warm Espresso Stone Block */}
            <section
              ref={(el) => { holdOuterRefs.current[5] = el; }}
              className="fixed inset-0 z-20 flex items-center justify-center px-4 sm:px-10"
            >
              <div
                ref={(el) => { holdCardRefs.current[5] = el; }}
                className="max-h-[84dvh] w-full max-w-[38rem] overflow-y-auto rounded-[24px] bg-[#221e1b] p-6 text-center shadow-[0_32px_80px_-12px_rgba(0,0,0,0.54)] sm:p-11"
              >
                <h2 className="font-display-serif text-3xl font-semibold leading-[1.08] tracking-[-0.025em] text-[#faf8f5] sm:text-[3.35rem]">
                  Spotless{' '}
                  <span className="italic text-[#dfd0bc]">clinical spaces.</span>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#dbd5ce] sm:mt-4 sm:text-lg">
                  In-house CT Scan, Digital X-Ray, Intensive Care Unit &amp; Emergency Ward.
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:mt-7">
                  <KineticLink
                    href="/facilities"
                    variant="stone"
                    trailing={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                  >
                    Facilities &amp; 6 Real Photos
                  </KineticLink>
                  <KineticLink href="/gallery" variant="pill-dark">
                    Photo Gallery
                  </KineticLink>
                </div>
              </div>
            </section>

            {/* CHECKPOINT 7 — Permanent Solid White Atrium Care Console */}
            <section
              ref={(el) => { holdOuterRefs.current[6] = el; }}
              className="fixed inset-0 z-20 flex items-center justify-center px-4 sm:px-8"
            >
              <div
                ref={(el) => { holdCardRefs.current[6] = el; }}
                data-lenis-prevent
                className="relative max-h-[86dvh] w-full max-w-[54rem] overflow-y-auto rounded-[28px] bg-white p-7 text-center shadow-[0_32px_84px_-15px_rgba(0,0,0,0.24),0_4px_18px_-4px_rgba(0,0,0,0.06)] sm:p-11"
              >
                <div className="flex flex-col items-center">
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#f5f5f7] px-4 py-1.5">
                    <img
                      src={HOSPITAL_INFO.logoSrc}
                      alt="Keerthi Hospitals emblem"
                      width={24}
                      height={19}
                      className="h-4 w-auto object-contain sm:h-5"
                    />
                    <span className="font-mono-spec whitespace-nowrap text-[11px] font-medium text-[#1b4d7e] sm:text-xs">
                      {HOSPITAL_INFO.timingsShort} &middot; Sangareddy
                    </span>
                  </div>

                  <h2 className="font-display-serif mt-4 text-3xl font-semibold tracking-[-0.025em] text-[#1d1d1f] sm:text-[3.25rem]">
                    Ready whenever your{' '}
                    <span className="italic text-[#1b4d7e]">family needs care.</span>
                  </h2>
                  <p className="mt-3 max-w-xl text-base leading-relaxed text-[#424245]">
                    {HOSPITAL_INFO.addressFull}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                    <KineticLink
                      href="/appointments"
                      variant="blue"
                      trailing={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                    >
                      Request Appointment
                    </KineticLink>
                    <KineticLink
                      href={HOSPITAL_INFO.phoneHref}
                      variant="crimson"
                      icon={<Phone className="h-4 w-4" aria-hidden="true" />}
                    >
                      {HOSPITAL_INFO.phoneDisplay}
                    </KineticLink>
                  </div>
                </div>

                <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-[#e5e5ea] pt-5 sm:flex-row">
                  <nav
                    aria-label="Hospital sections"
                    className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs font-medium text-[#424245] sm:text-sm"
                  >
                    <Link href="/services" className="hover:text-[#1b4d7e]">
                      Services
                    </Link>
                    <Link href="/doctors" className="hover:text-[#1b4d7e]">
                      Doctors
                    </Link>
                    <Link href="/facilities" className="hover:text-[#1b4d7e]">
                      Facilities
                    </Link>
                    <Link href="/about" className="hover:text-[#1b4d7e]">
                      About
                    </Link>
                    <Link href="/patient-info" className="hover:text-[#1b4d7e]">
                      Patient Info
                    </Link>
                    <Link href="/testimonials" className="hover:text-[#1b4d7e]">
                      Testimonials
                    </Link>
                    <Link href="/contact" className="hover:text-[#1b4d7e]">
                      Contact &amp; Map
                    </Link>
                    <Link href="/privacy" className="hover:text-[#1b4d7e]">
                      Privacy
                    </Link>
                  </nav>

                  <KineticButton
                    onClick={() => jumpToProgress(0)}
                    variant="ink"
                    className="!px-4 !py-2 !text-xs shrink-0"
                    icon={<RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />}
                  >
                    Replay Film
                  </KineticButton>
                </div>
              </div>
            </section>
          </div>
        </div>
      ) : (
        /* Accessible Static Opening & Care Index under prefers-reduced-motion */
        <div className="relative min-h-screen w-full bg-[#d8e0e8]">
          <img
            src="/media/videos/aerial-opening-poster.webp"
            alt="Keerthi Hospitals campus in Fasalwadi, Sangareddy"
            className="h-screen w-full object-cover"
          />
          <div className="fixed inset-x-4 bottom-6 z-20 mx-auto max-w-3xl rounded-[24px] bg-white p-6 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.22)]">
            <h1 className="font-display-serif text-3xl font-semibold text-[#1d1d1f]">
              {HOSPITAL_INFO.name}
            </h1>
            <p className="mt-1 text-sm text-[#424245]">
              Still frame view (Reduced Motion enabled) &middot; {HOSPITAL_INFO.addressFull}
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <KineticLink href="/appointments" variant="blue">
                Request Appointment
              </KineticLink>
              <KineticLink href="/services" variant="ink">
                Services
              </KineticLink>
              <KineticLink href={HOSPITAL_INFO.phoneHref} variant="crimson">
                {HOSPITAL_INFO.phoneDisplay}
              </KineticLink>
            </div>
          </div>
        </div>
      )}

      {/* Full-Viewport Monumental Architectural Gallery Prelude — zero card container box, zero crack seam while resting */}
      {!hasEntered && (
        <div
          aria-label="Welcome to Keerthi Hospitals"
          className="fixed inset-0 z-[80] overflow-hidden"
        >
          <div ref={doorLeftRef} className="absolute inset-y-0 left-0 w-1/2 bg-white" />
          <div ref={doorRightRef} className="absolute inset-y-0 right-0 w-1/2 bg-white" />

          {/* Delicate full-viewport architectural hairline framing */}
          <div
            ref={preludeBorderRef}
            aria-hidden="true"
            className="pointer-events-none fixed inset-5 z-10 border border-[#1d1d1f]/[0.08] sm:inset-9"
          />

          <div
            ref={preludeContentRef}
            className="relative z-10 flex h-full w-full flex-col items-center justify-between px-6 py-10 text-center sm:px-10 sm:py-14"
          >
            <p className="font-mono-spec text-[11px] font-medium uppercase tracking-[0.24em] text-[#6e6e73]">
              Official Digital Experience
            </p>

            <button
              type="button"
              onClick={enterWorld}
              className="group flex cursor-pointer flex-col items-center rounded-3xl px-4 py-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1b4d7e]"
            >
              <img
                src={HOSPITAL_INFO.logoSrc}
                alt="Keerthi Hospitals emblem"
                width={108}
                height={85}
                className="h-20 w-auto object-contain sm:h-24"
              />

              <p className="font-mono-spec mt-7 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#1b4d7e] sm:text-xs">
                Fasalwadi &middot; Sangareddy &middot; Telangana
              </p>

              <h1 className="font-display-serif mt-3 text-5xl font-semibold tracking-[-0.03em] text-[#1d1d1f] sm:text-7xl lg:text-[5.25rem]">
                {HOSPITAL_INFO.name}
              </h1>

              <p className="mt-3 text-base font-medium text-[#52525b] sm:text-xl">
                {HOSPITAL_INFO.motto}
              </p>

              <span className="solid-pill-btn mt-9 inline-flex items-center gap-3 rounded-full bg-[#1d1d1f] px-9 py-4 text-sm font-semibold tracking-[-0.01em] text-white shadow-[0_14px_34px_-8px_rgba(0,0,0,0.3)] group-hover:bg-[#1b4d7e]">
                <span>Enter Hospital</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </button>

            <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-[#6e6e73]">
              <span>24×7 Emergency &amp; Consultation Desk</span>
              <span aria-hidden="true">&middot;</span>
              <a
                href={HOSPITAL_INFO.phoneHref}
                className="font-mono-spec font-semibold text-[#1d1d1f] transition-colors hover:text-[#b91c26]"
              >
                {HOSPITAL_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Clean Solid Architectural Navigation Dialog */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Hospital navigation and film chapters"
          data-lenis-prevent
          className="fixed inset-0 z-[70] overflow-y-auto bg-[#161e27] text-[#f5f5f7]"
        >
          <div className="mx-auto flex min-h-screen max-w-6xl flex-col justify-between px-6 py-8 sm:px-10 sm:py-12">
            <div className="flex items-center justify-between border-b border-white/12 pb-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white p-1.5 shadow-md">
                  <img
                    src={HOSPITAL_INFO.logoSrc}
                    alt="Keerthi Hospitals emblem"
                    className="h-full w-auto object-contain"
                  />
                </div>
                <div>
                  <p className="font-display-serif text-xl font-semibold">{HOSPITAL_INFO.name}</p>
                  <p className="text-xs text-[#a1a1a6]">{HOSPITAL_INFO.motto}</p>
                </div>
              </div>
              <KineticButton
                onClick={() => setMenuOpen(false)}
                variant="pill-dark"
                ariaLabel="Close navigation menu"
                className="!px-4 !py-2 !text-xs"
                trailing={<X className="h-4 w-4" aria-hidden="true" />}
              >
                Close
              </KineticButton>
            </div>

            <div className="grid grid-cols-1 gap-12 py-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="font-mono-spec text-xs font-medium uppercase tracking-[0.16em] text-[#a1a1a6]">
                  Hospital Directory
                </p>
                <nav
                  aria-label="Hospital pages"
                  className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2"
                >
                  {[
                    { href: '/services', label: 'Medical Services' },
                    { href: '/doctors', label: 'Doctors Directory' },
                    { href: '/facilities', label: 'Facilities & Gallery' },
                    { href: '/about', label: 'About Us' },
                    { href: '/patient-info', label: 'Patient Info & FAQs' },
                    { href: '/testimonials', label: 'Patient Stories' },
                    { href: '/appointments', label: 'Request Appointment' },
                    { href: '/contact', label: 'Contact & Directions' },
                    { href: '/privacy', label: 'Privacy Notice' },
                  ].map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center justify-between rounded-2xl bg-[#1f2935] px-5 py-4 text-base font-medium text-[#f5f5f7] transition-colors hover:bg-[#273443]"
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="h-4 w-4 text-[#a8c7e4]" aria-hidden="true" />
                    </Link>
                  ))}
                </nav>
              </div>

              <div className="flex flex-col justify-between space-y-8 lg:col-span-5">
                {!reducedMotion && (
                  <div>
                    <p className="font-mono-spec text-xs font-medium uppercase tracking-[0.16em] text-[#a1a1a6]">
                      Film Checkpoints
                    </p>
                    <div className="mt-4 space-y-2">
                      {HOLD_SPECS.map((beat, idx) => (
                        <button
                          key={beat.id}
                          type="button"
                          onClick={() => jumpToProgress(beat.jumpPct)}
                          className="flex w-full items-center justify-between rounded-xl bg-[#1f2935] px-4 py-3 text-left text-sm text-[#e5e7eb] transition-colors hover:bg-[#273443] hover:text-white"
                        >
                          <span>
                            <span className="font-mono-spec mr-3 text-xs text-[#a8c7e4]">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            {beat.label}
                          </span>
                          <span className="font-mono-spec text-xs text-[#a8c7e4]">
                            Jump &rarr;
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="rounded-2xl bg-[#1f2935] p-6">
                  <p className="text-xs font-semibold text-[#a8c7e4]">
                    {HOSPITAL_INFO.timingsFull}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#d2d7de]">
                    {HOSPITAL_INFO.addressFull}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <KineticLink
                      href={HOSPITAL_INFO.phoneHref}
                      variant="crimson"
                      className="!px-5 !py-2.5 !text-sm"
                      icon={<Phone className="h-4 w-4" aria-hidden="true" />}
                    >
                      {HOSPITAL_INFO.phoneDisplay}
                    </KineticLink>
                    <KineticLink
                      href={HOSPITAL_INFO.mapsDirectionsUrl}
                      external
                      variant="pill-dark"
                      className="!px-5 !py-2.5 !text-sm"
                      trailing={<ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
                    >
                      Google Maps
                    </KineticLink>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-5 text-xs text-[#a1a1a6]">
              <span>Keerthi Hospitals &middot; Sangareddy, Telangana</span>
              <span>Emergency &amp; OPD Desk: {HOSPITAL_INFO.phoneDisplay}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

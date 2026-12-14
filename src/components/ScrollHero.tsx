'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import './scroll-hero.css';

/* The hero film is an image sequence drawn on a canvas (no <video> seeking, so it never freezes). */
const FRAME_COUNT = 145;
const FRAMES_DESKTOP = '/video/frames/d/';
const FRAMES_MOBILE = '/video/frames/m/';
const frameUrl = (base: string, i: number) => `${base}${String(i + 1).padStart(3, '0')}.webp`;
const FALLBACK_END = '/video/hero-end.jpg';
const MOBILE_QUERY = '(max-width: 767px)';
const EASE_FACTOR = 0.14;
/* The film plays over the first 86% of the hero scroll; the rest holds the last frame for the end screen. */
const FILM_END = 0.86;
/* Longest canvas side in device pixels: frames are 1280 wide, so drawing larger only costs time. */
const MAX_CANVAS_SIDE = 1920;

/**
 * One project card per building shown in the video. `in` / `out` are
 * [start, end] seconds on the film timeline (frames follow the scroll
 * position; 145 frames = 12s). The film shows, in order:
 * Vrinda Villas (0-2.8s), Skylark (3.7-6.3s), Emerald Mall (7.7s-end).
 */
export interface HeroProjectCard {
  slug: string;
  name: string;
  /** Optional display title (defaults to name). */
  title?: string;
  location: string;
  type: string;
  in: [number, number];
  out: [number, number];
}

/** Length of the scrubbed timeline in seconds (video duration minus tail trim). */
const VIDEO_SPAN_SEC = 12.0;

const clamp01 = (v: number) => Math.min(Math.max(v, 0), 1);

function cardOpacity(t: number, c: HeroProjectCard) {
  const fadeIn = clamp01((t - c.in[0]) / (c.in[1] - c.in[0]));
  const fadeOut = clamp01((t - c.out[0]) / (c.out[1] - c.out[0]));
  return fadeIn * (1 - fadeOut);
}

/**
 * Scroll-scrubbed architectural reveal hero running from the living room
 * into the Abinandana Infra villa and its grounds.
 */
export function ScrollHero({
  children,
  cards = [],
  onEnquire,
}: {
  children: ReactNode;
  cards?: HeroProjectCard[];
  onEnquire?: () => void;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fallbackImgRef = useRef<HTMLImageElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const contentRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const ctx2d = canvas?.getContext('2d') ?? null;
    const fallbackImg = fallbackImgRef.current;
    const content = contentRef.current;
    const hint = hintRef.current;
    if (!wrap || !stage || !canvas || !ctx2d || !fallbackImg || !content || !hint) return;

    const setFinalContentState = (opacity: number) => {
      const clamped = clamp01(opacity);
      const interactive = clamped > 0.5;
      content.style.opacity = String(clamped);
      content.style.transform = `translate3d(0, ${(1 - clamped) * 28}px, 0)`;
      content.style.visibility = clamped > 0.01 ? 'visible' : 'hidden';
      content.style.pointerEvents = interactive ? 'auto' : 'none';
      (content as HTMLElement & { inert: boolean }).inert = !interactive;
      if (interactive) {
        content.removeAttribute('aria-hidden');
      } else {
        content.setAttribute('aria-hidden', 'true');
      }
    };

    const setHintOpacity = (opacity: number) => {
      const clamped = clamp01(opacity);
      const interactive = clamped > 0.1;
      hint.style.opacity = String(clamped);
      hint.style.visibility = clamped > 0.01 ? 'visible' : 'hidden';
      hint.style.pointerEvents = interactive ? 'auto' : 'none';
      hint.tabIndex = interactive ? 0 : -1;
    };

    const setCard = (el: HTMLDivElement, opacity: number) => {
      const o = clamp01(opacity);
      el.style.opacity = String(o);
      el.style.transform = `translate3d(0, ${((1 - o) * 36).toFixed(2)}px, 0)`;
      el.style.visibility = o > 0.01 ? 'visible' : 'hidden';
      el.style.pointerEvents = o > 0.5 ? 'auto' : 'none';
      (el as HTMLDivElement & { inert: boolean }).inert = o <= 0.5;
    };

    const updateCards = (filmSec: number) => {
      cards.forEach((card, idx) => {
        const el = cardRefs.current[idx];
        if (el) setCard(el, cardOpacity(filmSec, card));
      });
    };

    let disposed = false;
    let rafId = 0;
    let isFallback = false;
    let isInView = true;
    let smoothedFrame = 0;
    let drawnPos = -1;
    /* blending is switched off on devices that cannot keep up (several slow frames in a row) */
    let blend = true;
    let slowFrames = 0;
    let lastNow = performance.now();
    let failed = 0;
    const base = window.matchMedia(MOBILE_QUERY).matches ? FRAMES_MOBILE : FRAMES_DESKTOP;
    const frames: (HTMLImageElement | null)[] = new Array(FRAME_COUNT).fill(null);

    const activateStaticFallback = () => {
      if (disposed || isFallback) return;
      isFallback = true;
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      wrap.classList.add('scroll-hero--static');
      canvas.style.display = 'none';
      fallbackImg.style.display = 'block';
      cardRefs.current.forEach((el) => {
        if (!el) return;
        el.style.opacity = '0';
        el.style.visibility = 'hidden';
        (el as HTMLDivElement & { inert: boolean }).inert = true;
      });
      setFinalContentState(1);
      setHintOpacity(0);
    };

    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saveData || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      activateStaticFallback();
      return () => {
        disposed = true;
      };
    }

    const computeProgress = () => {
      const scrollable = wrap.offsetHeight - stage.offsetHeight;
      if (scrollable <= 0) return 0;
      return clamp01(-wrap.getBoundingClientRect().top / scrollable);
    };

    /* filmSec: where the film is on its own timeline (follows the drawn frame, so cards match the picture) */
    const updateOverlays = (progress: number, filmSec: number) => {
      updateCards(filmSec);
      setHintOpacity(1 - progress / 0.03);
      const finalOpacity = progress >= FILM_END ? clamp01((progress - FILM_END) / 0.1) : 0;
      setFinalContentState(finalOpacity);
    };

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      let w = canvas.clientWidth * dpr;
      let h = canvas.clientHeight * dpr;
      const cap = MAX_CANVAS_SIDE / Math.max(w, h, 1);
      if (cap < 1) {
        w *= cap;
        h *= cap;
      }
      w = Math.round(w);
      h = Math.round(h);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        drawnPos = -1;
      }
    };

    /* nearest frame that has finished loading, so scrubbing works while the rest stream in */
    const nearestLoaded = (target: number) => {
      for (let d = 0; d < FRAME_COUNT; d++) {
        const lo = target - d;
        const hi = target + d;
        if (lo >= 0 && frames[lo]) return lo;
        if (hi < FRAME_COUNT && frames[hi]) return hi;
      }
      return -1;
    };

    const paint = (img: HTMLImageElement, alpha: number) => {
      const cw = canvas.width;
      const ch = canvas.height;
      const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
      const dw = img.naturalWidth * scale;
      const dh = img.naturalHeight * scale;
      ctx2d.globalAlpha = alpha;
      ctx2d.drawImage(img, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
      ctx2d.globalAlpha = 1;
    };

    /* Draws a fractional frame position: the two neighbouring frames are blended, so motion stays smooth
       between frames instead of stepping. */
    const draw = (pos: number) => {
      if (Math.abs(pos - drawnPos) < 0.004) return;
      const lo = Math.floor(pos);
      const frac = pos - lo;
      const a = frames[lo];
      const b = frames[Math.min(lo + 1, FRAME_COUNT - 1)];
      if (blend && a && b && frac > 0.02) {
        paint(a, 1);
        paint(b, frac);
      } else if (a) {
        paint(a, 1);
      } else {
        const idx = nearestLoaded(Math.round(pos));
        if (idx < 0) return;
        paint(frames[idx]!, 1);
      }
      drawnPos = pos;
    };

    const tick = (now: number) => {
      if (disposed || isFallback || !isInView) {
        rafId = 0;
        return;
      }
      const rawMs = now - lastNow;
      const dt = Math.min(Math.max(rawMs / 16.667, 0.25), 4);
      lastNow = now;
      if (blend && document.visibilityState === 'visible') {
        slowFrames = rawMs > 34 && rawMs < 500 ? slowFrames + 1 : 0;
        if (slowFrames >= 8) blend = false;
      }
      const factor = 1 - Math.pow(1 - EASE_FACTOR, dt);
      const progress = computeProgress();
      const target = clamp01(progress / FILM_END) * (FRAME_COUNT - 1);
      smoothedFrame += (target - smoothedFrame) * factor;
      if (Math.abs(target - smoothedFrame) < 0.002) smoothedFrame = target;
      resizeCanvas();
      draw(smoothedFrame);
      updateOverlays(progress, (smoothedFrame / (FRAME_COUNT - 1)) * VIDEO_SPAN_SEC);
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (disposed || isFallback || !isInView || rafId) return;
      lastNow = performance.now();
      rafId = window.requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const loadFrame = (i: number) =>
      new Promise<void>((resolve) => {
        if (frames[i] || disposed) return resolve();
        const img = new Image();
        img.decoding = 'async';
        img.onload = () => {
          const ready = img.decode ? img.decode().catch(() => {}) : Promise.resolve();
          ready.then(() => {
            if (!disposed) frames[i] = img;
            resolve();
          });
        };
        img.onerror = () => {
          failed += 1;
          resolve();
        };
        img.src = frameUrl(base, i);
      });

    /* load order: first frame, then a coarse pass (every 8th), then everything else */
    const order: number[] = [];
    const seen = new Set<number>();
    const push = (i: number) => {
      if (i >= 0 && i < FRAME_COUNT && !seen.has(i)) {
        seen.add(i);
        order.push(i);
      }
    };
    push(0);
    for (const step of [8, 4, 2, 1]) for (let i = 0; i < FRAME_COUNT; i += step) push(i);
    push(FRAME_COUNT - 1);

    const runQueue = async () => {
      let next = 0;
      const worker = async () => {
        while (!disposed && next < order.length) {
          const i = order[next++];
          await loadFrame(i);
        }
      };
      await Promise.all(Array.from({ length: 6 }, worker));
      if (!disposed && failed > FRAME_COUNT / 2) activateStaticFallback();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          isInView = entry.isIntersecting;
          if (isInView) startLoop();
          else stopLoop();
        }
      },
      { threshold: 0, rootMargin: '120px 0px' },
    );
    observer.observe(wrap);

    const p0 = computeProgress();
    smoothedFrame = clamp01(p0 / FILM_END) * (FRAME_COUNT - 1);
    updateOverlays(p0, (smoothedFrame / (FRAME_COUNT - 1)) * VIDEO_SPAN_SEC);
    startLoop();
    loadFrame(0).then(() => {
      if (disposed) return;
      if (!frames[0]) {
        activateStaticFallback();
        return;
      }
      runQueue();
    });

    return () => {
      disposed = true;
      stopLoop();
      observer.disconnect();
    };
  }, [cards]);

  const handleScrollHintClick = () => {
    const stageHeight = stageRef.current?.offsetHeight || window.innerHeight;
    window.scrollBy({ top: stageHeight * 0.85, behavior: 'smooth' });
  };

  return (
    <div ref={wrapRef} className="scroll-hero">
      {/* first frame is fetched with high priority; it is also the placeholder until the canvas draws */}
      <link rel="preload" as="image" href={frameUrl(FRAMES_DESKTOP, 0)} media="(min-width: 768px)" fetchPriority="high" />
      <link rel="preload" as="image" href={frameUrl(FRAMES_MOBILE, 0)} media="(max-width: 767px)" fetchPriority="high" />
      <div ref={stageRef} className="scroll-hero__stage">
        <div className="scroll-hero__box">
          <canvas ref={canvasRef} className="scroll-hero__video" aria-hidden="true" />
          <img
            ref={fallbackImgRef}
            src={FALLBACK_END}
            alt="Abinandana Infra — luxury villas and apartments in Hyderabad"
            className="scroll-hero__fallback-img"
          />
          <div className="scroll-hero__shade" aria-hidden="true" />

          <div className="scroll-hero__cards">
            {cards.map((card, idx) => (
              <div
                key={card.slug}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className="scroll-hero__card"
              >
                <div className="scroll-hero__card-text">
                  <p className="scroll-hero__card-eyebrow">
                    <span className="scroll-hero__card-dot" aria-hidden="true" />
                    Ongoing · {card.type}
                  </p>
                  <h2 className="scroll-hero__card-title">{card.title ?? card.name}</h2>
                  <p className="scroll-hero__card-loc">{card.location}</p>
                </div>
                <div className="scroll-hero__card-actions">
                  <Link href={`/property/${card.slug}`} className="scroll-hero__card-btn is-primary">
                    <span>View Project</span>
                    <span className="scroll-hero__card-arrow" aria-hidden="true">
                      <ArrowRight size={14} strokeWidth={1.8} />
                    </span>
                  </Link>
                  <button type="button" className="scroll-hero__card-btn is-secondary" onClick={onEnquire}>
                    Enquire Now
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div ref={contentRef} className="scroll-hero__content" aria-hidden="true">
            {children}
          </div>

          <button
            ref={hintRef}
            type="button"
            className="scroll-hero__hint"
            aria-label="Scroll down"
            onClick={handleScrollHintClick}
          >
            <span>Scroll</span>
            <i />
          </button>
        </div>
      </div>
    </div>
  );
}

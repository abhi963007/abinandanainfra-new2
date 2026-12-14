'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import './scroll-hero.css';

const VIDEO_DESKTOP = '/video/hero-scrub.mp4';
const VIDEO_MOBILE = '/video/hero-scrub-mobile.mp4';
const POSTER_START = '/video/hero-start.jpg';
const FALLBACK_END = '/video/hero-end.jpg';
const MOBILE_QUERY = '(max-width: 767px)';
const TAIL_TRIM_SEC = 0.05;
const EASE_FACTOR = 0.12;
const SEEK_THRESHOLD_SEC = 0.02;

/**
 * One project card per building shown in the video. `in` / `out` are
 * [start, end] seconds on the video timeline (the video never plays, its
 * currentTime follows the scroll position). The video shows, in order:
 * Vrinda Villas (0-2.8s), Skylark (3.7-6.3s), Emerald Mall (7.7s-end).
 */
export interface HeroProjectCard {
  slug: string;
  name: string;
  location: string;
  type: string;
  in: [number, number];
  out: [number, number];
}

/** Length of the scrubbed timeline in seconds (video duration minus tail trim). */
const VIDEO_SPAN_SEC = 11.99;

const clamp01 = (v: number) => Math.min(Math.max(v, 0), 1);

function cardOpacity(progress: number, c: HeroProjectCard) {
  const t = progress * VIDEO_SPAN_SEC;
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
  const videoRef = useRef<HTMLVideoElement>(null);
  const fallbackImgRef = useRef<HTMLImageElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const contentRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const stage = stageRef.current;
    const video = videoRef.current;
    const fallbackImg = fallbackImgRef.current;
    const content = contentRef.current;
    const hint = hintRef.current;
    if (!wrap || !stage || !video || !fallbackImg || !content || !hint) return;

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

    const updateCards = (progress: number) => {
      cards.forEach((card, idx) => {
        const el = cardRefs.current[idx];
        if (el) setCard(el, cardOpacity(progress, card));
      });
    };

    let disposed = false;
    let rafId = 0;
    let isFallback = false;
    let isInView = true;
    let hasMetadata = false;
    let duration = 0;
    let smoothedTime = 0;
    let lastNow = performance.now();
    let objectUrl: string | null = null;
    const abortController = new AbortController();

    const activateStaticFallback = () => {
      if (disposed || isFallback) return;
      isFallback = true;
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      wrap.classList.add('scroll-hero--static');
      video.style.display = 'none';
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

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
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

    const updateOverlays = (progress: number) => {
      updateCards(progress);
      setHintOpacity(1 - progress / 0.03);
      const finalOpacity = progress >= 0.8 ? clamp01((progress - 0.8) / 0.14) : 0;
      setFinalContentState(finalOpacity);
    };

    const tick = (now: number) => {
      if (disposed || isFallback || !isInView) {
        rafId = 0;
        return;
      }

      const rawDt = (now - lastNow) / 16.667;
      lastNow = now;
      const dt = Math.min(Math.max(rawDt, 0.25), 4);
      const factor = 1 - Math.pow(1 - EASE_FACTOR, dt);

      const progress = computeProgress();
      const maxTime = duration > TAIL_TRIM_SEC ? duration - TAIL_TRIM_SEC : Math.max(0, duration);
      const targetTime = progress * maxTime;

      smoothedTime += (targetTime - smoothedTime) * factor;

      if (
        hasMetadata &&
        !video.seeking &&
        video.readyState >= 1 &&
        Math.abs(video.currentTime - smoothedTime) > SEEK_THRESHOLD_SEC
      ) {
        video.currentTime = Math.min(Math.max(smoothedTime, 0), maxTime);
      }

      updateOverlays(progress);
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

    const onLoadedMetadata = () => {
      if (disposed || isFallback) return;
      duration = Number.isFinite(video.duration) ? video.duration : 0;
      hasMetadata = duration > 0;
      if (hasMetadata) {
        const progress = computeProgress();
        const maxTime = duration > TAIL_TRIM_SEC ? duration - TAIL_TRIM_SEC : duration;
        const initialTime = progress * maxTime;
        smoothedTime = initialTime;
        if (Math.abs(video.currentTime - initialTime) > SEEK_THRESHOLD_SEC) {
          video.currentTime = initialTime;
        }
      }
    };

    const onVideoError = () => {
      activateStaticFallback();
    };

    const onFirstTouch = () => {
      if (disposed || isFallback) return;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            if (!disposed) video.pause();
          })
          .catch(() => {});
      } else {
        video.pause();
      }
    };

    video.addEventListener('loadedmetadata', onLoadedMetadata);
    video.addEventListener('error', onVideoError);
    window.addEventListener('touchstart', onFirstTouch, { once: true, passive: true });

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

    // Initialize visual state immediately before video Blob arrives
    updateOverlays(computeProgress());
    startLoop();

    const videoUrl = window.matchMedia(MOBILE_QUERY).matches ? VIDEO_MOBILE : VIDEO_DESKTOP;
    fetch(videoUrl, { signal: abortController.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.blob();
      })
      .then((blob) => {
        if (disposed || isFallback) return;
        objectUrl = URL.createObjectURL(blob);
        video.muted = true;
        video.src = objectUrl;
        video.load();
      })
      .catch((err) => {
        if (err && typeof err === 'object' && 'name' in err && err.name === 'AbortError') return;
        activateStaticFallback();
      });

    return () => {
      disposed = true;
      abortController.abort();
      stopLoop();
      observer.disconnect();
      video.removeEventListener('loadedmetadata', onLoadedMetadata);
      video.removeEventListener('error', onVideoError);
      window.removeEventListener('touchstart', onFirstTouch);
      video.removeAttribute('src');
      video.load();
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
        objectUrl = null;
      }
    };
  }, []);

  const handleScrollHintClick = () => {
    const stageHeight = stageRef.current?.offsetHeight || window.innerHeight;
    window.scrollBy({ top: stageHeight * 0.85, behavior: 'smooth' });
  };

  return (
    <div ref={wrapRef} className="scroll-hero">
      <div ref={stageRef} className="scroll-hero__stage">
        <div className="scroll-hero__box">
          <video
            ref={videoRef}
            className="scroll-hero__video"
            poster={POSTER_START}
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
            aria-hidden="true"
          />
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
                  <h2 className="scroll-hero__card-title">{card.name}</h2>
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

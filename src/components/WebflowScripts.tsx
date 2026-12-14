'use client';

import { useEffect } from 'react';

type WindowWithScripts = Window & {
  __saanviScriptsPromise?: Promise<void>;
  __veymontLenis?: {
    raf: (time: number) => void;
    on: (event: string, cb: () => void) => void;
    scrollTo?: (target: number, opts?: { immediate?: boolean; force?: boolean }) => void;
  };
  __reinitParallax?: () => void;
  __reinitWebflowIx3?: () => Promise<void>;
  Lenis?: new (opts: { duration: number }) => {
    raf: (time: number) => void;
    on: (event: string, cb: () => void) => void;
    scrollTo?: (target: number, opts?: { immediate?: boolean; force?: boolean }) => void;
  };
  WebFont?: {
    load: (config: { google: { families: string[] } }) => void;
  };
  gsap?: {
    registerPlugin: (...plugins: unknown[]) => void;
    ticker: {
      add: (fn: (time: number) => void) => void;
      lagSmoothing: (val: number) => void;
    };
    matchMedia: () => {
      revert: () => void;
      add: (
        queries: Record<string, string>,
        cb: (context: { conditions?: Record<string, boolean> }) => void,
      ) => void;
    };
    fromTo: (
      target: unknown,
      fromVars: Record<string, unknown>,
      toVars: Record<string, unknown>,
    ) => void;
  };
  ScrollTrigger?: {
    update: () => void;
    refresh: () => void;
  };
};

function loadScript(src: string, crossOrigin?: string): Promise<void> {
  return new Promise((resolve) => {
    const existing = document.querySelector<HTMLScriptElement>(`script[data-src="${src}"]`);
    if (existing) {
      if (existing.dataset.loaded === 'true') {
        resolve();
        return;
      }
      existing.addEventListener('load', () => resolve(), { once: true });
      existing.addEventListener('error', () => resolve(), { once: true });
      return;
    }

    const el = document.createElement('script');
    el.src = src;
    el.async = false;
    el.dataset.src = src;
    if (crossOrigin) {
      el.crossOrigin = crossOrigin;
    }
    el.addEventListener(
      'load',
      () => {
        el.dataset.loaded = 'true';
        resolve();
      },
      { once: true },
    );
    el.addEventListener('error', () => resolve(), { once: true });
    document.body.appendChild(el);
  });
}

function initLenisAndParallax(win: WindowWithScripts) {
  if (typeof win.Lenis === 'function' && !win.__veymontLenis) {
    const lenis = new win.Lenis({ duration: 1.4 });
    win.__veymontLenis = lenis;
    lenis.on('scroll', () => {
      win.ScrollTrigger?.update();
    });
    if (win.gsap) {
      win.gsap.ticker.add((time: number) => {
        lenis.raf(time * 1000);
      });
      win.gsap.ticker.lagSmoothing(0);
    }
  }

  let parallaxMm: { revert: () => void; add: (...args: unknown[]) => void } | null = null;
  win.__reinitParallax = () => {
    if (!win.gsap || !win.ScrollTrigger) return;
    win.gsap.registerPlugin(win.ScrollTrigger);
    if (parallaxMm) {
      try {
        parallaxMm.revert();
      } catch {
        // ignore cleanup error
      }
    }
    const mm = win.gsap.matchMedia();
    parallaxMm = mm as typeof parallaxMm;
    mm.add(
      {
        mobile: '(max-width: 479px)',
        mobileLandscape: '(min-width: 480px) and (max-width: 767px)',
        tablet: '(min-width: 768px) and (max-width: 991px)',
        desktop: '(min-width: 992px)',
      },
      (context) => {
        const cond = context.conditions || {};
        document.querySelectorAll('[data-parallax="trigger"]').forEach((trigger) => {
          const disable = trigger.getAttribute('data-parallax-disable');
          if (
            (disable === 'mobile' && cond.mobile) ||
            (disable === 'mobileLandscape' && cond.mobileLandscape) ||
            (disable === 'tablet' && cond.tablet) ||
            (disable === 'desktop' && cond.desktop)
          ) {
            return;
          }
          const target = trigger.querySelector('[data-parallax="target"]') || trigger;
          const direction = trigger.getAttribute('data-parallax-direction') || 'vertical';
          const property = direction === 'horizontal' ? 'xPercent' : 'yPercent';
          const startValue = parseFloat(trigger.getAttribute('data-parallax-start') || '') || 0;
          const endValue = parseFloat(trigger.getAttribute('data-parallax-end') || '') || -15;
          const scrubAttribute = trigger.getAttribute('data-parallax-scrub');
          const scrub = scrubAttribute !== null ? parseFloat(scrubAttribute) : true;
          const scrollStart = trigger.getAttribute('data-parallax-scroll-start') || 'top bottom';
          const scrollEnd = trigger.getAttribute('data-parallax-scroll-end') || 'bottom top';

          win.gsap?.fromTo(
            target,
            { [property]: startValue },
            {
              [property]: endValue,
              ease: 'none',
              scrollTrigger: {
                trigger,
                start: `clamp(${scrollStart})`,
                end: `clamp(${scrollEnd})`,
                scrub,
                invalidateOnRefresh: true,
              },
            },
          );
        });
        win.ScrollTrigger?.refresh();
      },
    );
  };

  win.__reinitParallax();
}

export function WebflowScripts() {
  useEffect(() => {
    const win = window as WindowWithScripts;
    if (win.__saanviScriptsPromise) return;

    const boot = async () => {
      await loadScript('/js/webfont.js');
      win.WebFont?.load({
        google: {
          families: [
            'Inter Tight:400,500,600,700',
            'Rubik:400,500,600,700',
            'Big Shoulders Display:700,800',
            'Limelight:400',
            'Cinzel:400,500,600,700',
            'Cinzel Decorative:400,700',
            'Cormorant Garamond:500,600',
            'Cormorant SC:300,400,500,600',
            'Lato:300,400,700',
            'Montserrat:400,500',
            'Michroma:400',
          ],
        },
      });

      await loadScript('/js/lenis.min.js');
      await loadScript('/js/gsap.min.js');
      await loadScript('/js/ScrollTrigger.min.js');
      await loadScript('/js/SplitText.min.js');

      initLenisAndParallax(win);

      await loadScript('/js/jquery-3.5.1.min.dc5e7f18c8.js', 'anonymous');
      await loadScript('/js/webflow.schunk.36b8fb49256177c8.js', 'anonymous');
      await loadScript('/js/webflow.schunk.d7e74742b97bfb10.js', 'anonymous');
      await loadScript('/js/webflow.schunk.bdf58efcee47c042.js', 'anonymous');
      await loadScript('/js/webflow.b33d374b.e1341b21a004bd90.js');

      if (win.__reinitWebflowIx3) {
        await win.__reinitWebflowIx3();
      }
      win.__reinitParallax?.();
      win.ScrollTrigger?.refresh();
    };

    win.__saanviScriptsPromise = boot();
  }, []);

  return null;
}

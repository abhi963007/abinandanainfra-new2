/**
 * Every tunable of the home hero scroll animation, in one place.
 * To change how the hero scrolls, edit these values; ScrollHero.tsx holds only the drawing logic.
 * The project order and card timings are in HERO_VIDEO_PROJECTS (HomeHeroAndCategoriesSection.tsx).
 */
export const HERO_SCROLL = {
  /** How many screens tall the hero is: lower = the three projects pass with less scrolling. */
  lengthDesktop: '600vh',
  lengthMobile: '450vh',
  /** How closely the film follows the scroll, 0-1 per frame: higher = snappier, lower = softer. */
  ease: 0.14,
  /** The film plays over this share of the scroll; the rest holds the last frame for the end screen. */
  filmEnd: 0.86,
  /** Film timeline in seconds. Card `in` / `out` times use this scale. */
  filmSeconds: 12,
  frameCount: 145,
  framesDesktop: '/video/frames/d/',
  framesMobile: '/video/frames/m/',
  /** Longest canvas side in device pixels: frames are 1280 wide, so drawing larger only costs time. */
  maxCanvasSide: 1920,
  /** Decoded frames kept ready around the current one (ahead in the scroll direction / behind it). */
  decodeAhead: 14,
  decodeBehind: 6,
  /** Every Nth frame stays decoded, so a fast jump always has a nearby picture to show. */
  keyframeEvery: 12,
} as const;

/**
 * Intro choreography vs. prerendered HTML.
 *
 * The page is prerendered, so its content can paint before any JavaScript runs.
 * An inline script in index.html adds `intro-pending` to <html> only on fine-pointer
 * devices with motion allowed. CSS holds the hero hidden while that class is present,
 * so the entrance animation can play without a flash of the final state. Everywhere
 * else (phones, tablets, reduced motion) the hero is simply there on first paint.
 * The inline script also drops the class after 3s, so a slow or failed bundle never
 * leaves the hero invisible; in that case the entrance is skipped.
 */

/** Seconds the hero waits for the preloader curtain to lift. */
export const INTRO_DELAY = 1.25;
const SEEN_KEY = 'hab.intro.seen';
const PENDING = 'intro-pending';

const hasDom = typeof document !== 'undefined';

/** True while the hero is being held for its entrance (checked live, not cached). */
export const isIntroPending = () => hasDom && document.documentElement.classList.contains(PENDING);

/** Release the CSS hold. Call in the same tick that the entrance tweens set their start states. */
export const endIntro = () => {
  if (hasDom) document.documentElement.classList.remove(PENDING);
};

/**
 * The brand curtain plays once per browser session, and only when the intro is pending.
 * Decided once at module load (before React renders) so Preloader and Hero agree.
 */
const showPreloader: boolean = (() => {
  if (!isIntroPending()) return false;
  try {
    if (sessionStorage.getItem(SEEN_KEY)) return false;
    sessionStorage.setItem(SEEN_KEY, '1');
  } catch {
    /* storage blocked: show it, harmless */
  }
  return true;
})();

export const shouldShowPreloader = () => showPreloader;
export const introDelay = () => (showPreloader ? INTRO_DELAY : 0.15);

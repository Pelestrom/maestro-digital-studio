/**
 * Logo intro gate.
 *
 * The intro plays once per browser session, on the first full load of the site
 * (any page but /admin), never with reduced motion. `?intro` forces it again.
 *
 * INTRO_GATE runs in <head> before the first paint: it sets
 * `<html data-intro="play">`, which shows the intro overlay and pauses the CSS
 * entrance animations of the page until the intro hands over. Without
 * JavaScript the attribute is never set and the page shows normally; if the
 * app has not started the intro after 6 s, the gate lets the page through.
 *
 * States: "play" (intro running, page waiting) → "handover" (page animates,
 * intro finishing on top) → attribute removed.
 */
export const INTRO_KEY = "ms-intro-vu";

export const INTRO_GATE = `(function(){try{
var f=/[?&]intro\\b/.test(location.search);
if(location.pathname.indexOf('/admin')===0)return;
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
if(!f&&sessionStorage.getItem('${INTRO_KEY}'))return;
var h=document.documentElement;h.setAttribute('data-intro','play');
setTimeout(function(){if(!window.__msIntroStarted)h.removeAttribute('data-intro')},6000);
}catch(e){}})();`;

type Listener = () => void;
const listeners = new Set<Listener>();

export function introPlaying() {
  return typeof document !== "undefined" && document.documentElement.dataset.intro === "play";
}

/** Run `cb` once the intro has handed over (immediately when there is none). */
export function onIntroDone(cb: Listener): () => void {
  if (!introPlaying()) {
    cb();
    return () => {};
  }
  listeners.add(cb);
  return () => listeners.delete(cb);
}

/** Called by the intro when the page takes over. */
export function finishIntro() {
  if (typeof document === "undefined") return;
  if (document.documentElement.dataset.intro) document.documentElement.dataset.intro = "handover";
  const all = [...listeners];
  listeners.clear();
  all.forEach((cb) => cb());
}

/**
 * Remembers where a project was clicked, so the fiche can open from that spot.
 *
 * Any click on a link to /portfolio/<slug> (archive, home scenes, related
 * projects) stores the on-screen rectangle of the cover inside the link.
 * The fiche reads it once with takeFicheOrigin().
 */
export type Origin = { slug: string; left: number; top: number; width: number; height: number; at: number };

let last: Origin | null = null;

if (typeof window !== "undefined") {
  window.addEventListener(
    "click",
    (e) => {
      const a = (e.target as Element | null)?.closest?.<HTMLAnchorElement>("a[href*='/portfolio/']");
      if (!a) return;
      const m = new URL(a.href, location.href).pathname.match(/^\/portfolio\/([^/]+)\/?$/);
      if (!m) return;
      const box = (a.querySelector("img") ?? a).getBoundingClientRect();
      last = {
        slug: decodeURIComponent(m[1]),
        left: box.left,
        top: box.top,
        width: box.width,
        height: box.height,
        at: Date.now(),
      };
    },
    { capture: true },
  );
}

/**
 * The rectangle of the click that opened `slug`, if it happened just now.
 * Not consumed on read (effects may run twice in development): it simply
 * expires, so history navigation later does not replay it.
 */
export function ficheOrigin(slug: string): Origin | null {
  const o = last;
  if (!o || o.slug !== slug || Date.now() - o.at > 6000 || o.width < 4) return null;
  return o;
}

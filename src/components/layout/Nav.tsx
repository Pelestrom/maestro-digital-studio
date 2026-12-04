import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Logo, Pixels, type Surface } from "@/components/brand/Brand";
import { CONTACT } from "@/lib/contact-info";
import { MailIcon, WhatsAppIcon } from "@/components/brand/Icons";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/", label: "Accueil", hash: undefined },
  { to: "/portfolio", label: "Projets", hash: undefined },
  { to: "/", label: "Expertises", hash: "expertises" },
  { to: "/about", label: "Studio", hash: undefined },
] as const;

/**
 * A link to the page already shown: the router has nothing to do, so bring the
 * visitor back to the top of that page instead.
 */
function toTopIfSame(to: string, hash?: string) {
  return (e: React.MouseEvent) => {
    if (hash || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const loc = window.location;
    if (loc.pathname !== to || loc.search || loc.hash) return;
    e.preventDefault();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (window.__lenis) window.__lenis.scrollTo(0, reduced ? { immediate: true } : { duration: 1.1 });
    else window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };
}

/** Reads the `data-surface` of whatever sits under the header. */
function useSurfaceUnder(ref: React.RefObject<HTMLElement | null>) {
  const [surface, setSurface] = useState<Surface>("papier");
  const [scrolled, setScrolled] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      const header = ref.current;
      if (!header) return;
      const y = header.offsetHeight / 2;
      const x = Math.min(window.innerWidth - 4, 40);
      let next: Surface = "papier";
      for (const el of document.elementsFromPoint(x, y)) {
        if (header.contains(el)) continue;
        const host = (el as HTMLElement).closest<HTMLElement>("[data-surface]");
        if (host) {
          next = (host.dataset.surface as Surface) ?? "papier";
          break;
        }
      }
      setSurface(next);
      setScrolled(window.scrollY > 8);
    };
    // Scroll-scrubbed scenes keep moving for a moment after the last scroll
    // event: read again once they have settled.
    let trail1 = 0;
    let trail2 = 0;
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(read);
      window.clearTimeout(trail1);
      window.clearTimeout(trail2);
      trail1 = window.setTimeout(read, 260);
      trail2 = window.setTimeout(read, 760);
    };
    read();
    // Content that arrives after the first paint (client-only routes, data)
    // changes what sits under the header without any scroll.
    const ro = new ResizeObserver(schedule);
    ro.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    // Overlays (intro, fiche curtain) announce when they leave
    window.addEventListener("ms:surface", schedule);
    window.addEventListener("resize", schedule);
    const t = window.setTimeout(read, 300);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(t);
      window.clearTimeout(trail1);
      window.clearTimeout(trail2);
      ro.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("ms:surface", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [ref, path]);

  return { surface, scrolled };
}

const SURFACE_STYLE: Record<Surface, { bg: string; fg: string }> = {
  papier: { bg: "rgba(247,247,244,0.92)", fg: "var(--ms-nuit)" },
  blanc: { bg: "rgba(255,255,255,0.94)", fg: "var(--ms-nuit)" },
  royal: { bg: "var(--ms-royal)", fg: "#fff" },
  nuit: { bg: "rgba(10,11,20,0.94)", fg: "#fff" },
};

export function Navbar() {
  const ref = useRef<HTMLElement>(null);
  const path = useRouterState({ select: (s) => s.location.pathname });
  const hash = useRouterState({ select: (s) => s.location.hash });
  const { surface, scrolled } = useSurfaceUnder(ref);
  const [open, setOpen] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [path, hash]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuBtn.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const s = open ? "royal" : surface;
  const st = SURFACE_STYLE[s];
  const isActive = (to: string, h?: string) =>
    h ? path === "/" && hash === h : to === "/" ? path === "/" && hash !== "expertises" : path.startsWith(to);

  return (
    <>
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] btn btn-sm"
      >
        Aller au contenu
      </a>
      <header
        ref={ref}
        className="fixed inset-x-0 top-0 z-50"
        style={{
          color: st.fg,
          backgroundColor: scrolled || open ? st.bg : "transparent",
          backdropFilter: scrolled && (s === "papier" || s === "blanc" || s === "nuit") ? "blur(12px)" : undefined,
          boxShadow: scrolled && !open && s !== "royal" ? `inset 0 -1px 0 ${s === "nuit" ? "rgba(255,255,255,0.12)" : "var(--ms-trait)"}` : undefined,
          transition: "background-color var(--d-swap) var(--e-out), color var(--d-swap) var(--e-out)",
        }}
      >
        <div className="container-x flex items-center justify-between gap-6" style={{ height: "var(--header-h)" }}>
          <Link to="/" aria-label="Maestro Studio — accueil" className="shrink-0" onClick={toTopIfSame("/")}>
            <span data-header-logo className="block">
              <Logo surface={s} height={30} className="h-[26px] sm:h-[30px]" />
            </span>
          </Link>

          <nav aria-label="Navigation principale" className="hidden md:flex items-center gap-6 lg:gap-8">
            {NAV.map((n) => (
              <Link
                key={n.label}
                to={n.to}
                hash={n.hash}
                className="story-link text-[0.975rem] font-medium"
                onClick={toTopIfSame(n.to, n.hash)}
                aria-current={isActive(n.to, n.hash) ? "page" : undefined}
                style={isActive(n.to, n.hash) ? { textDecoration: "underline", textUnderlineOffset: 6, textDecorationThickness: 2 } : undefined}
              >
                {n.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={toTopIfSame("/contact")}
              className={cn("btn btn-sm", (s === "royal") && "btn-light")}
            >
              Parlons de votre projet
            </Link>
          </nav>

          <button
            ref={menuBtn}
            type="button"
            className="md:hidden inline-flex h-12 w-12 -mr-2 items-center justify-center"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen((o) => !o)}
          >
            <span className="relative block h-3.5 w-6">
              <span
                className="absolute left-0 top-0 h-[2.5px] w-6 bg-current transition-transform"
                style={{ transform: open ? "translateY(6px) rotate(45deg)" : "none", transitionDuration: "var(--d-micro)" }}
              />
              <span
                className="absolute left-0 bottom-0 h-[2.5px] w-6 bg-current transition-transform"
                style={{ transform: open ? "translateY(-6px) rotate(-45deg)" : "none", transitionDuration: "var(--d-micro)" }}
              />
            </span>
          </button>
        </div>
      </header>

      <div
        id="menu-mobile"
        data-surface="royal"
        hidden={!open}
        className="md:hidden fixed inset-0 z-40 flex flex-col text-white"
        style={{ background: "var(--ms-royal)", paddingTop: "var(--header-h)" }}
      >
        <nav aria-label="Navigation mobile" className="container-x flex flex-1 flex-col justify-center gap-2 pb-10">
          {NAV.map((n, i) => (
            <Link
              key={n.label}
              to={n.to}
              hash={n.hash}
              className="t-mega py-1"
              style={{ fontSize: "clamp(3rem, 16vw, 5rem)" }}
              onClick={(e) => {
                toTopIfSame(n.to, n.hash)(e);
                setOpen(false);
              }}
            >
              <span className="eyebrow mr-3 align-top opacity-70">0{i + 1}</span>
              {n.label}
            </Link>
          ))}
          <Link to="/contact" className="btn btn-light mt-8 self-start" onClick={() => setOpen(false)}>
            Parlons de votre projet <span className="btn-arrow" aria-hidden>→</span>
          </Link>
        </nav>
        <div className="container-x pb-8 text-sm text-white/80 flex items-center justify-between">
          <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-2">
            <MailIcon />
            <span className="story-link">{CONTACT.email}</span>
          </a>
          <Pixels size={10} />
        </div>
      </div>
    </>
  );
}

export function Footer() {
  return (
    <footer data-surface="nuit" className="text-white" style={{ background: "var(--ms-nuit)" }}>
      <div className="container-x pt-20 pb-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo surface="nuit" height={40} />
            <p className="mt-6 max-w-sm text-white/75">
              Studio de création visuelle en préparation&nbsp;: identités, campagnes, affiches et supports imprimés.
            </p>
          </div>
          <nav aria-label="Pied de page" className="md:col-span-3">
            <div className="eyebrow text-white/60 mb-4">Navigation</div>
            <ul className="space-y-2.5">
              <li><Link to="/" className="story-link">Accueil</Link></li>
              <li><Link to="/portfolio" className="story-link">Projets</Link></li>
              <li><Link to="/" hash="expertises" className="story-link">Expertises</Link></li>
              <li><Link to="/about" className="story-link">Studio</Link></li>
              <li><Link to="/contact" className="story-link">Contact</Link></li>
            </ul>
          </nav>
          <div className="md:col-span-4">
            <div className="eyebrow text-white/60 mb-4">Contact</div>
            <ul className="space-y-2.5">
              <li>
                <a href={`mailto:${CONTACT.email}`} className="group inline-flex items-start gap-2.5">
                  <MailIcon className="mt-[0.2rem] text-white/60" />
                  <span className="story-link break-all">{CONTACT.email}</span>
                </a>
              </li>
              <li>
                <a href={CONTACT.whatsappUrl} target="_blank" rel="noopener noreferrer" className="group inline-flex items-start gap-2.5">
                  <WhatsAppIcon className="mt-[0.2rem] text-white/60" />
                  <span className="story-link">WhatsApp {CONTACT.whatsappDisplay}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 text-sm text-white/60">
          <span>© {new Date().getFullYear()} Maestro Studio</span>
          <Pixels size={10} />
        </div>
      </div>
    </footer>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { abs } from "@/lib/site";
import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { ProjectImage, SceneLabel } from "@/components/brand/Brand";
import { CategoryIcon } from "@/components/brand/Icons";
import { Tilt } from "@/components/brand/Tilt";
import {
  CATEGORIES,
  categoryMeta,
  categoryOf,
  cleanTitle,
  contextOf,
  isCategory,
  ARCHIVE_CONTEXT_KEY,
  archiveReturn,
  readArchiveContext,
  type CategorySlug,
} from "@/lib/studio";
import { useProjects } from "@/lib/use-projects";

type Search = { categorie?: CategorySlug };

export const Route = createFileRoute("/portfolio/")({
  validateSearch: (s: Record<string, unknown>): Search => (isCategory(s.categorie) ? { categorie: s.categorie } : {}),
  head: () => ({
    meta: [
      { title: "Projets — Maestro Studio" },
      {
        name: "description",
        content:
          "Toutes les réalisations : identités visuelles, affiches et événements, visuels promotionnels, réseaux sociaux, édition et textile.",
      },
      { property: "og:title", content: "Projets — Maestro Studio" },
      { property: "og:url", content: abs("/portfolio") },
    ],
    links: [{ rel: "canonical", href: abs("/portfolio") }],
  }),
  ssr: false,
  pendingComponent: ArchiveSkeleton,
  component: Archive,
});

function ArchiveSkeleton() {
  return (
    <div data-surface="papier" className="min-h-screen bg-[var(--ms-papier)] pt-[calc(var(--header-h)+4rem)] pb-28">
      <div className="container-x" aria-busy>
        <p className="eyebrow text-[var(--ms-royal)]">Archive</p>
        <h1 className="t-mega mt-5">Projets</h1>
        <div className="mt-10 flex gap-2">
          {Array.from({ length: 5 }, (_, i) => (
            <div key={i} className="skeleton h-9 w-28 rounded-full" />
          ))}
        </div>
      </div>
    </div>
  );
}

function Archive() {
  const { categorie } = Route.useSearch();
  const { status, projects, counts, total, refetch } = useProjects();

  const list = useMemo(
    () => (categorie ? projects.filter((p) => categoryOf(p) === categorie) : projects),
    [projects, categorie],
  );
  const available = CATEGORIES.filter((c) => (counts[c.slug] ?? 0) > 0);
  const current = categorie ? categoryMeta(categorie) : undefined;

  const remember = (slug: string) => {
    try {
      sessionStorage.setItem(
        ARCHIVE_CONTEXT_KEY,
        JSON.stringify({ categorie: categorie ?? null, slug, y: Math.round(window.scrollY) }),
      );
    } catch {
      /* storage unavailable: the back link falls back to the full archive */
    }
  };

  // Phones: the filter row scrolls sideways, keep the active filter in view
  const filters = useRef<HTMLElement>(null);
  useEffect(() => {
    const nav = filters.current;
    const on = nav?.querySelector<HTMLElement>("[aria-pressed='true']");
    if (!nav || !on || nav.scrollWidth <= nav.clientWidth) return;
    nav.scrollLeft = Math.max(0, on.offsetLeft - nav.clientWidth / 2 + on.offsetWidth / 2);
  }, [categorie, status]);

  // Coming back from a fiche: put the visitor where they left the grid.
  useLayoutEffect(() => {
    if (status !== "ready" || !archiveReturn.pending) return;
    archiveReturn.pending = false;
    const ctx = readArchiveContext();
    if (!ctx || (ctx.categorie ?? undefined) !== categorie || typeof ctx.y !== "number") return;
    const y = ctx.y;
    const apply = () =>
      window.__lenis ? window.__lenis.scrollTo(y, { immediate: true, force: true }) : window.scrollTo(0, y);
    apply();
    // The router's own restoration and late layout can run after this frame
    const id = requestAnimationFrame(() => requestAnimationFrame(apply));
    return () => cancelAnimationFrame(id);
  }, [status, categorie]);

  return (
    <div data-surface="papier" className="min-h-screen bg-[var(--ms-papier)] pt-[calc(var(--header-h)+4rem)] pb-28">
      <div className="container-x">
        <div className="grid-12 gap-y-6 items-end">
          <div className="col-span-12 lg:col-span-8">
            <SceneLabel className="text-[var(--ms-royal)]">Archive</SceneLabel>
            <h1 className="t-mega mt-5">Projets</h1>
          </div>
          <p className="col-span-12 lg:col-span-4 text-[var(--ms-ardoise)]" aria-live="polite">
            {status === "ready" &&
              (current
                ? `${list.length} réalisation${list.length > 1 ? "s" : ""} en ${current.label.toLowerCase()}, sur ${total} au total.`
                : `${total} réalisations, classées par livrable. Projets personnels, collaborations et projets clients sont indiqués sur chaque fiche.`)}
            {status === "loading" && "Chargement des réalisations…"}
          </p>
        </div>

        {/* Filters */}
        <nav ref={filters} aria-label="Filtrer par livrable" className="relative mt-10 -mx-[var(--gutter)] overflow-x-auto px-[var(--gutter)] pb-2" data-lenis-prevent-touch>
          <ul className="m-0 flex list-none gap-2 p-0">
            <li>
              <Link to="/portfolio" search={{}} replace resetScroll={false} className="chip" aria-pressed={!categorie}>
                <CategoryIcon slug="tout" />
                Tout <span className="chip-count">{status === "ready" ? total : ""}</span>
              </Link>
            </li>
            {(status === "ready" ? available : CATEGORIES).map((c) => (
              <li key={c.slug}>
                <Link
                  to="/portfolio"
                  search={{ categorie: c.slug }}
                  replace
                  resetScroll={false}
                  className="chip whitespace-nowrap"
                  aria-pressed={categorie === c.slug}
                >
                  <CategoryIcon slug={c.slug} />
                  {c.label} <span className="chip-count">{status === "ready" ? counts[c.slug] : ""}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-10">
          {status === "loading" && (
            <ul className="archive-grid m-0 list-none p-0" aria-hidden>
              {Array.from({ length: 9 }, (_, i) => (
                <li key={i} className="archive-item">
                  <div className="skeleton" style={{ aspectRatio: i % 3 === 0 ? "1" : "4 / 5" }} />
                  <div className="skeleton mt-3 h-4 w-2/3" />
                </li>
              ))}
            </ul>
          )}

          {status === "error" && (
            <div className="max-w-xl border-t-[3px] border-[var(--ms-nuit)] pt-8" role="alert">
              <p className="t-h3">L'archive n'a pas pu être chargée.</p>
              <p className="mt-3 text-[var(--ms-ardoise)]">Vérifiez votre connexion, puis réessayez.</p>
              <button type="button" className="btn mt-6" onClick={() => refetch()}>
                Réessayer
              </button>
            </div>
          )}

          {status === "empty" && (
            <div className="max-w-xl border-t-[3px] border-[var(--ms-nuit)] pt-8">
              <p className="t-h3">L'archive est en cours de constitution.</p>
              <p className="mt-3 text-[var(--ms-ardoise)]">Les premières réalisations seront publiées ici.</p>
            </div>
          )}

          {status === "ready" && list.length === 0 && (
            <div className="max-w-xl border-t-[3px] border-[var(--ms-nuit)] pt-8">
              <p className="t-h3">Aucune réalisation dans cette catégorie.</p>
              <Link to="/portfolio" search={{}} className="btn mt-6">Voir tous les projets</Link>
            </div>
          )}

          {status === "ready" && list.length > 0 && (
            <ul className="archive-grid m-0 list-none p-0">
              {list.map((p) => {
                const cat = categoryMeta(categoryOf(p));
                const ctx = contextOf(p);
                return (
                  <li key={String(p.id)} className="archive-item">
                    <Link
                      to="/portfolio/$slug"
                      params={{ slug: String(p.slug) }}
                      onClick={() => remember(String(p.slug))}
                      className="group block"
                    >
                      <Tilt>
                        <div className="overflow-hidden bg-white ring-1 ring-[var(--ms-trait)]">
                          <ProjectImage
                            project={p}
                            sizes="(min-width: 1280px) 22vw, (min-width: 768px) 30vw, 50vw"
                            className="h-auto w-full"
                          />
                        </div>
                      </Tilt>
                      <div className="mt-3 flex items-start justify-between gap-3">
                        <h2 className="m-0 font-sans text-[0.975rem] font-semibold normal-case leading-snug tracking-normal">
                          <span className="story-link">{cleanTitle(p.title)}</span>
                        </h2>
                        <span className="shrink-0 text-sm tabular-nums text-[var(--ms-ardoise)]">{p.year ? String(p.year) : ""}</span>
                      </div>
                      <p className="mt-1 text-sm text-[var(--ms-ardoise)]">
                        {cat.short}
                        {ctx ? ` · ${ctx.kind === "client" && ctx.structure ? ctx.structure : ctx.label}` : ""}
                      </p>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

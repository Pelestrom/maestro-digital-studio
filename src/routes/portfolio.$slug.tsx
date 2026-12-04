import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { abs } from "@/lib/site";
import { useQuery } from "@tanstack/react-query";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { useEffect, useMemo, useRef, useState } from "react";
import { NotchMark, ProjectImage, SceneLabel } from "@/components/brand/Brand";
import { CategoryIcon, ToolList } from "@/components/brand/Icons";
import { Tilt } from "@/components/brand/Tilt";
import { useFicheReveal } from "@/components/scenes/FicheReveal";
import { projectBySlugQuery } from "@/lib/queries";
import {
  archiveReturn,
  categoryMeta,
  categoryOf,
  cleanDescription,
  cleanTitle,
  contextOf,
  readArchiveContext,
  isCategory,
  mediaOf,
  prettyClient,
  relatedTo,
  type CategorySlug,
  type Row,
} from "@/lib/studio";
import { useProjects } from "@/lib/use-projects";

export const Route = createFileRoute("/portfolio/$slug")({
  ssr: false,
  head: ({ params }) => ({
    meta: [
      { title: `${params.slug.replace(/-/g, " ")} — Maestro Studio` },
      { property: "og:title", content: `${params.slug.replace(/-/g, " ")} — Maestro Studio` },
      { property: "og:url", content: abs(`/portfolio/${params.slug}`) },
    ],
    links: [{ rel: "canonical", href: abs(`/portfolio/${params.slug}`) }],
  }),
  pendingComponent: FicheSkeleton,
  component: ProjectPage,
});

function FicheSkeleton() {
  return (
    <div data-surface="papier" className="min-h-screen bg-[var(--ms-papier)] pt-[calc(var(--header-h)+4rem)]">
      <div className="container-x grid-12 gap-y-8" aria-busy>
        <div className="col-span-12 lg:col-span-6 skeleton aspect-[4/5]" />
        <div className="col-span-12 lg:col-span-5 lg:col-start-8 space-y-4">
          <div className="skeleton h-16 w-full" />
          <div className="skeleton h-4 w-2/3" />
        </div>
      </div>
    </div>
  );
}

function NotFound() {
  return (
    <div data-surface="papier" className="flex min-h-screen items-center bg-[var(--ms-papier)] px-[var(--gutter)] pt-24">
      <div className="max-w-xl">
        <p className="eyebrow text-[var(--ms-royal)]">Projet introuvable</p>
        <h1 className="t-h2 mt-4">Cette réalisation n'est plus publiée</h1>
        <Link to="/portfolio" className="btn mt-8">Voir tous les projets</Link>
      </div>
    </div>
  );
}

/**
 * Back link that restores the archive context. When this fiche was opened
 * straight from the archive, going back in history lets the router restore the
 * exact scroll position; otherwise the link opens the archive with the filter.
 */
function useBackTarget(slug: string) {
  const router = useRouter();
  const [ctx, setCtx] = useState<{ categorie?: CategorySlug; direct: boolean } | null>(null);
  useEffect(() => {
    const v = readArchiveContext();
    setCtx(v ? { ...(isCategory(v.categorie) ? { categorie: v.categorie } : {}), direct: v.slug === slug } : null);
    // Browser back button from a fiche opened in the archive
    if (v?.slug !== slug) return;
    const onPop = () => {
      archiveReturn.pending = true;
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [slug]);
  const back = (e: React.MouseEvent) => {
    if (ctx?.direct && window.history.length > 1) {
      e.preventDefault();
      archiveReturn.pending = true;
      router.history.back();
    }
  };
  return {
    search: ctx?.categorie ? { categorie: ctx.categorie } : {},
    back,
    fromArchive: ctx !== null,
  };
}

function ProjectPage() {
  const { slug } = Route.useParams();
  const { projects, status } = useProjects();
  const fromList = useMemo(() => projects.find((p) => p.slug === slug), [projects, slug]);
  // Direct visit before the collection is cached: fetch the single row
  const single = useQuery({ ...projectBySlugQuery(slug), enabled: !fromList && status !== "loading" });
  const project = (fromList ?? single.data) as Row | null | undefined;
  const { search, back, fromArchive } = useBackTarget(slug);
  const [zoom, setZoom] = useState(false);
  const zoomBtn = useRef<HTMLButtonElement>(null);
  const article = useRef<HTMLElement>(null);
  const info = useMemo(() => {
    if (!project) return null;
    const c = categoryOf(project);
    return { title: cleanTitle(project.title), category: c, label: categoryMeta(c).label };
  }, [project]);
  const curtain = useFicheReveal(slug, info, article);

  useEffect(() => {
    if (project?.title) document.title = `${cleanTitle(project.title)} — Maestro Studio`;
  }, [project?.title]);

  if (!project) {
    const loading = status === "loading" || single.isLoading || (status === "ready" && !fromList && single.isPending);
    return (
      <>
        {curtain}
        {loading ? <FicheSkeleton /> : <NotFound />}
      </>
    );
  }

  const cat = categoryMeta(categoryOf(project));
  const ctx = contextOf(project);
  const client = ctx?.kind === "personnel" ? undefined : prettyClient(project.client);
  const tags = Array.isArray(project.tags) ? (project.tags as string[]).filter(Boolean) : [];
  const tools = Array.isArray(project.tools) ? (project.tools as string[]).filter(Boolean) : [];
  const gallery = Array.isArray(project.gallery_images) ? (project.gallery_images as string[]).filter(Boolean) : [];
  const related = relatedTo(project, projects, 3);
  const media = mediaOf(project);

  return (
    <article ref={article} data-surface="papier" className="bg-[var(--ms-papier)] pt-[calc(var(--header-h)+2.5rem)]">
      {curtain}
      <div className="container-x">
        <Link
          data-rv
          to="/portfolio"
          search={search}
          onClick={back}
          activeOptions={{ exact: true, includeSearch: false }}
          className="inline-flex min-h-11 items-center gap-2 font-medium story-link"
        >
          ← {fromArchive && "categorie" in search && search.categorie
            ? `Retour : ${categoryMeta(search.categorie).label}`
            : "Tous les projets"}
        </Link>

        <div className="mt-8 grid-12 gap-y-10 pb-20 lg:pb-28">
          <div className="col-span-12 lg:col-span-7 lg:pr-12">
            <div data-rv-frame className="relative">
              <button
                ref={zoomBtn}
                type="button"
                onClick={() => setZoom(true)}
                className="zoomable ms-notch block w-full bg-white p-[5%] ring-1 ring-[var(--ms-trait)]"
                style={{ ["--notch" as string]: "30px" }}
                aria-label={`Agrandir le visuel\u00a0: ${cleanTitle(project.title)}`}
              >
                <ProjectImage
                  project={project}
                  priority
                  sizes="(min-width: 1024px) 55vw, 92vw"
                  className="mx-auto h-auto max-h-[80vh] w-auto max-w-full"
                />
              </button>
              <NotchMark n={30} />
            </div>
            <p data-rv className="mt-3 text-sm text-[var(--ms-ardoise)]">Cliquer sur le visuel pour l'agrandir.</p>
          </div>

          <div className="col-span-12 lg:col-span-5 lg:col-start-8">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
              <div data-rv className="flex items-center gap-3 text-[var(--ms-royal)]">
                <CategoryIcon slug={categoryOf(project)} />
                <SceneLabel>{cat.label}</SceneLabel>
              </div>
              <h1 data-rv className="t-h2 mt-5" style={{ fontSize: "clamp(2.25rem, 4.2vw, 4rem)" }}>
                {cleanTitle(project.title)}
              </h1>

              <div data-rv-rule aria-hidden className="mt-8 h-[3px] bg-[var(--ms-nuit)]" />
              <dl data-rv className="grid grid-cols-2 gap-x-6 gap-y-5 border-b-[3px] border-[var(--ms-nuit)] py-6">
                <Meta label="Domaine" value={cat.label} />
                {ctx && <Meta label="Contexte" value={ctx.label} />}
                {client && <Meta label={ctx?.kind === "client" ? "Client" : "Structure"} value={client} />}
                {project.year && <Meta label="Année" value={String(project.year)} />}
                {tags.length > 0 && <Meta label="Rôle" value={tags.join(", ")} />}
                {tools.length > 0 && (
                  <div className="col-span-2">
                    <dt className="eyebrow text-[var(--ms-ardoise)]">Outils</dt>
                    <dd className="m-0 mt-2.5">
                      <ToolList names={tools} />
                    </dd>
                  </div>
                )}
              </dl>

              {cleanDescription(project.description) && (
                <section data-rv className="mt-8" aria-labelledby="fiche-contexte">
                  <h2 id="fiche-contexte" className="eyebrow text-[var(--ms-ardoise)]">Contexte et demande</h2>
                  <p className="mt-3 t-lead">{cleanDescription(project.description)}</p>
                </section>
              )}

              <div data-rv className="mt-10 flex flex-wrap gap-3">
                <Link to="/contact" className="btn">
                  Un projet similaire&nbsp;? <span className="btn-arrow" aria-hidden>→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {gallery.length > 0 && (
          <section className="pb-24" aria-labelledby="fiche-declinaisons">
            <h2 id="fiche-declinaisons" className="t-h3">Déclinaisons</h2>
            <ul className="mt-8 grid list-none gap-6 p-0 md:grid-cols-2">
              {gallery.map((url, i) => (
                <li key={url}>
                  <img src={url} alt={`${cleanTitle(project.title)} — déclinaison ${i + 1}`} loading="lazy" className="h-auto w-full bg-white" />
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      {related.length > 0 && (
        <section data-surface="blanc" className="bg-white py-20 lg:py-28" aria-labelledby="fiche-lies">
          <div className="container-x">
            <h2 id="fiche-lies" className="t-h3">
              {categoryOf(project) === "identite" ? "Autres identités visuelles" : "Projets liés"}
            </h2>
            <ul className="mt-10 grid list-none gap-6 p-0 sm:grid-cols-3">
              {related.map((p) => (
                <li key={String(p.id)}>
                  <Link to="/portfolio/$slug" params={{ slug: String(p.slug) }} className="group block">
                    <Tilt>
                      <div className="relative aspect-[4/5] bg-[var(--ms-papier)]">
                        <ProjectImage
                          project={p}
                          sizes="(min-width: 640px) 30vw, 90vw"
                          className="absolute inset-[6%] h-[88%] w-[88%]"
                        />
                      </div>
                    </Tilt>
                    <p className="mt-3 font-semibold">
                      <span className="story-link">{cleanTitle(p.title)}</span>
                    </p>
                    <p className="mt-1 text-sm text-[var(--ms-ardoise)]">{categoryMeta(categoryOf(p)).short}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <DialogPrimitive.Root open={zoom} onOpenChange={setZoom}>
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="fixed inset-0 z-[80] bg-[rgba(10,11,20,0.94)]" />
          <DialogPrimitive.Content
            className="fixed inset-0 z-[90] flex flex-col text-white outline-none"
            aria-describedby={undefined}
            onCloseAutoFocus={(e) => {
              e.preventDefault();
              zoomBtn.current?.focus({ preventScroll: true });
            }}
          >
            <div className="flex items-center justify-between gap-4 px-[var(--gutter)] py-4">
              <DialogPrimitive.Title className="m-0 font-sans text-base font-semibold normal-case tracking-normal">
                {cleanTitle(project.title)}
              </DialogPrimitive.Title>
              <DialogPrimitive.Close className="btn btn-light btn-sm">Fermer</DialogPrimitive.Close>
            </div>
            <div className="flex min-h-0 flex-1 items-center justify-center overflow-auto px-[var(--gutter)] pb-6" data-lenis-prevent>
              {media && (
                <img
                  src={media.original ?? media.src}
                  alt={cleanTitle(project.title)}
                  className="max-h-full max-w-full object-contain"
                />
              )}
            </div>
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>
    </article>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="eyebrow text-[var(--ms-ardoise)]">{label}</dt>
      <dd className="m-0 mt-1.5 font-medium">{value}</dd>
    </div>
  );
}

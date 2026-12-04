import { Link } from "@tanstack/react-router";
import { useId, useRef, useState } from "react";
import { NotchMark, ProjectImage, SceneLabel, coverTransitionName } from "@/components/brand/Brand";
import { EXPERTISES } from "@/lib/selection";
import { useProjects } from "@/lib/use-projects";
import { gsap, useScene } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Expertises: preview on the left, deliverables on the right.
 * Hover or keyboard focus selects a line and swaps the preview through a mask;
 * a click opens what the client receives and three related works.
 * Below 1024px the list becomes accordions with the preview inside each panel.
 */
export function ExpertisesScene() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const { row, has, counts, status } = useProjects();
  const uid = useId();

  useScene(root, ({ desktop, mobile }, el) => {
    if (!desktop && !mobile) return;
    gsap.from(el.querySelectorAll("[data-xp-line]"), {
      opacity: 0,
      y: 28,
      stagger: 0.07,
      duration: 0.7,
      scrollTrigger: { trigger: el.querySelector("[data-xp-list]"), start: "top 80%" },
    });
    gsap.from(el.querySelectorAll("[data-xp-head] > *"), {
      opacity: 0,
      y: 28,
      stagger: 0.07,
      duration: 0.7,
      scrollTrigger: { trigger: el, start: "top 75%" },
    });
  });

  return (
    <section ref={root} id="expertises" data-surface="papier" className="bg-[var(--ms-papier)] py-24 lg:py-36" aria-labelledby="xp-title">
      <div className="container-x">
        <div data-xp-head className="grid-12 gap-y-6 items-end">
          <SceneLabel className="col-span-12 text-[var(--ms-royal)]">Expertises</SceneLabel>
          <h2 id="xp-title" className="col-span-12 lg:col-span-7 t-h2">
            Ce que le studio conçoit pour vous
          </h2>
          <p className="col-span-12 lg:col-span-4 lg:col-start-9 text-[var(--ms-ardoise)]">
            Cinq domaines, chacun illustré par des réalisations publiées. Sélectionnez une expertise pour voir ce que vous recevez.
          </p>
        </div>

        <div className="mt-14 grid-12 gap-y-10">
          {/* Preview — desktop only */}
          <div className="hidden lg:block lg:col-span-5 lg:pr-12">
            <div className="sticky top-[calc(var(--header-h)+2rem)]">
              <div className="relative aspect-[4/5]">
                <div className="ms-notch absolute inset-0 overflow-hidden bg-white" style={{ ["--notch" as string]: "30px" }}>
                  {EXPERTISES.map((x, i) => (
                    <div
                      key={x.category}
                      aria-hidden={i !== active}
                      className="absolute inset-0 transition-[clip-path,transform]"
                      style={{
                        clipPath: i === active ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)",
                        transform: i === active ? "none" : "translateY(-4%)",
                        transitionDuration: "var(--d-swap)",
                        transitionTimingFunction: "var(--e-out)",
                        zIndex: i === active ? 2 : 1,
                      }}
                    >
                      <ProjectImage
                        project={row(x.preview)}
                        sizes="36vw"
                        className="absolute inset-[7%] h-[86%] w-[86%]"
                        alt=""
                      />
                    </div>
                  ))}
                </div>
                <NotchMark n={30} />
              </div>
              <p className="mt-4 text-sm text-[var(--ms-ardoise)]" aria-live="polite">
                Aperçu : {String(row(EXPERTISES[active].preview).title ?? EXPERTISES[active].title)}
              </p>
            </div>
          </div>

          {/* List */}
          <ol data-xp-list className="col-span-12 lg:col-span-7 lg:col-start-6 m-0 list-none p-0 border-t-[3px] border-[var(--ms-nuit)]">
            {EXPERTISES.map((x, i) => {
              const isActive = i === active;
              const isOpen = open === i;
              const panelId = `${uid}-xp-${i}`;
              const count = counts[x.category];
              return (
                <li key={x.category} data-xp-line className="border-b border-[var(--ms-trait)]">
                  <h3 className="m-0">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onMouseEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      onClick={() => {
                        setActive(i);
                        setOpen(isOpen ? null : i);
                      }}
                      className={cn(
                        "group grid w-full grid-cols-[auto_1fr_auto] items-center gap-x-5 gap-y-1 px-3 py-6 text-left transition-colors sm:px-5 lg:py-7",
                        isActive || isOpen ? "bg-[var(--ms-royal)] text-white" : "hover:bg-white",
                      )}
                      style={{ transitionDuration: "var(--d-micro)" }}
                    >
                      <span
                        aria-hidden
                        className="block h-3 w-3 transition-colors"
                        style={{ background: isActive || isOpen ? "var(--ms-jaune)" : "var(--ms-trait)" }}
                      />
                      <span className="flex flex-col gap-1 normal-case">
                        <span className="t-h3">{x.title}</span>
                        <span className={cn("font-sans text-sm font-normal tracking-normal", isActive || isOpen ? "text-white/85" : "text-[var(--ms-ardoise)]")}>
                          {x.deliverable}
                          {status === "ready" && count ? ` · ${count} réalisation${count > 1 ? "s" : ""}` : ""}
                        </span>
                      </span>
                      <span className="font-sans text-sm font-semibold tracking-normal normal-case whitespace-nowrap">
                        <span className="hidden sm:inline">{isOpen ? "Fermer" : "Détails"}</span>
                        <span
                          aria-hidden
                          className="ml-2 inline-block transition-transform"
                          style={{ transform: isOpen ? "rotate(45deg)" : "none", transitionDuration: "var(--d-micro)" }}
                        >
                          +
                        </span>
                      </span>
                    </button>
                  </h3>
                  <div id={panelId} role="region" aria-label={x.title} hidden={!isOpen} className="px-3 pb-8 pt-6 sm:px-5">
                    <div className="lg:hidden relative mb-6 aspect-[4/5] max-w-sm bg-white">
                      <ProjectImage project={row(x.preview)} sizes="80vw" className="absolute inset-[7%] h-[86%] w-[86%]" alt="" />
                    </div>
                    <p className="eyebrow text-[var(--ms-royal)]">Ce que vous recevez</p>
                    <p className="mt-2 max-w-[40rem] t-lead">{x.receives}</p>
                    <ul className="mt-6 grid grid-cols-3 gap-3 list-none p-0">
                      {x.examples.filter(has).map((slug) => (
                        <li key={slug}>
                          <Link to="/portfolio/$slug" params={{ slug }} className="group block">
                            <div className="relative aspect-square bg-white ring-1 ring-[var(--ms-trait)]">
                              <ProjectImage
                                project={row(slug)}
                                sizes="(min-width: 1024px) 14vw, 30vw"
                                className="absolute inset-[6%] h-[88%] w-[88%]"
                                transitionName={coverTransitionName(slug)}
                              />
                            </div>
                            <span className="mt-2 block text-xs leading-snug text-[var(--ms-ardoise)] group-hover:text-[var(--ms-nuit)]">
                              {String(row(slug).title ?? "Voir le projet")}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <Link to="/portfolio" search={{ categorie: x.category }} className="btn btn-sm mt-6">
                      Voir tous les projets «&nbsp;{x.title}&nbsp;» <span className="btn-arrow" aria-hidden>→</span>
                    </Link>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

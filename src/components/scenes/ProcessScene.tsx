import { useRef } from "react";
import { NotchMark, ProjectImage, SceneLabel } from "@/components/brand/Brand";
import { useProjects } from "@/lib/use-projects";
import { gsap, notchedRect, useScene } from "@/lib/motion";
import { cn } from "@/lib/utils";

type Step = {
  name: string;
  lead: string;
  text: string;
  visual: (row: (s: string) => Record<string, unknown>) => React.ReactNode;
};

const Tag = ({ children }: { children: React.ReactNode }) => (
  <span className="absolute left-3 top-3 z-10 rounded-full bg-[var(--ms-nuit)] px-2.5 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.1em] text-white">
    {children}
  </span>
);

const STEPS: Step[] = [
  {
    name: "Découverte",
    lead: "Comprendre le besoin, la marque et son public.",
    text: "Un premier échange pour cerner votre activité, les personnes à qui vous vous adressez, les supports attendus et vos échéances.",
    visual: () => (
      <div className="relative h-full w-full bg-[var(--ms-papier)] p-[9%]">
        <Tag>Illustration</Tag>
        <div
          className="ms-notch relative flex h-full flex-col justify-center gap-4 bg-white p-[9%]"
          style={{ ["--notch" as string]: "22px" }}
        >
          <p className="eyebrow text-[var(--ms-royal)]">Brief</p>
          {["Votre activité", "Votre public", "Les supports attendus", "Les échéances"].map((q) => (
            <div
              key={q}
              className="flex items-center gap-3 border-b border-[var(--ms-trait)] pb-3 text-[0.95rem]"
            >
              <i aria-hidden className="block h-2.5 w-2.5 bg-[var(--ms-jaune)]" />
              {q}
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    name: "Direction artistique",
    lead: "Définir l'intention, les références et les choix graphiques.",
    text: "Les choix de couleurs, de typographie et de composition sont posés et justifiés avant la production. Exemple : l'identité livrée au club INP{CODE}.",
    visual: (row) => (
      <div className="relative flex h-full w-full flex-col bg-white">
        <Tag>Réalisation&nbsp;: INP{"{CODE}"}</Tag>
        <div className="relative flex-1">
          <ProjectImage
            project={row("creation-de-logo-inp-code-club-informatique")}
            sizes="30vw"
            className="absolute inset-[10%] h-[80%] w-[80%]"
          />
        </div>
        <div className="grid grid-cols-2" aria-label="Teintes relevées sur le logo livré">
          <div
            className="flex h-20 items-end p-3 text-xs font-semibold text-white"
            style={{ background: "#0a2a4a" }}
          >
            Bleu marine
          </div>
          <div
            className="flex h-20 items-end p-3 text-xs font-semibold text-white"
            style={{ background: "#0a68e8" }}
          >
            Bleu
          </div>
        </div>
      </div>
    ),
  },
  {
    name: "Création",
    lead: "Développer les supports et affiner les propositions.",
    text: "Les supports sont produits dans l'univers validé, puis ajustés avec vous. Exemple : trois pièces de la campagne ECMarket.",
    visual: (row) => (
      <div className="relative h-full w-full bg-[var(--ms-royal)]">
        <Tag>Réalisation&nbsp;: ECMarket</Tag>
        {[
          ["affiche-enquete-ecmarket", "-14%", "-6deg", 1],
          ["post-engagement-ecmarket-merci-pour-vos-avis", "14%", "6deg", 1],
          ["teaser-lancement-ecmarket-bientot-disponible", "0%", "0deg", 2],
        ].map(([slug, x, r, z]) => (
          <div
            key={slug as string}
            className="absolute left-1/2 top-1/2 w-[52%] shadow-[0_24px_50px_-20px_rgba(0,0,0,0.6)]"
            style={{
              transform: `translate(-50%, -50%) translateX(${x}) rotate(${r})`,
              zIndex: z as number,
            }}
          >
            <ProjectImage
              project={row(slug as string)}
              sizes="20vw"
              className="h-auto w-full"
              alt=""
            />
          </div>
        ))}
      </div>
    ),
  },
  {
    name: "Livraison",
    lead: "Préparer les fichiers et les déclinaisons convenues.",
    text: "Vous recevez les fichiers finaux nommés et rangés, dans les formats convenus pour l'écran et l'impression.",
    visual: () => (
      <div className="relative h-full w-full bg-[var(--ms-nuit)] p-[9%] text-white">
        <Tag>Illustration</Tag>
        <div className="flex h-full flex-col justify-center gap-2.5">
          {[
            ["logo-couleur", "SVG · PNG"],
            ["logo-monochrome", "SVG · PNG"],
            ["affiche-impression", "PDF"],
            ["post-reseaux-4x5", "PNG"],
            ["story-9x16", "PNG"],
          ].map(([n, f], i) => (
            <div
              key={n}
              className="flex items-center justify-between gap-4 border border-white/15 px-4 py-3 text-sm"
            >
              <span className="flex items-center gap-3">
                <i
                  aria-hidden
                  className="block h-2.5 w-2.5"
                  style={{ background: ["#ffc83d", "#3ee7ff", "#18a0ff", "#0d6ad8", "#ffffff"][i] }}
                />
                {n}
              </span>
              <span className="text-white/70">{f}</span>
            </div>
          ))}
        </div>
      </div>
    ),
  },
];

/**
 * Process: step title on the left, visual in the centre, explanation on the
 * right. On desktop the frame holds while the three columns change together;
 * the timeline is scrubbed, so it reads the same in both scroll directions.
 */
export function ProcessScene() {
  const root = useRef<HTMLElement>(null);
  const { row } = useProjects();

  useScene(root, ({ desktop, mobile }, el) => {
    const q = gsap.utils.selector(el);
    if (mobile) {
      // The steps are stacked, but each one changes in like on desktop:
      // number and title rise, the visual opens from below, the text follows.
      q("[data-step]").forEach((s) => {
        const sq = gsap.utils.selector(s);
        gsap
          .timeline({
            scrollTrigger: {
              trigger: s,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          })
          .from(sq("[data-p-num]"), { opacity: 0, yPercent: 60, duration: 0.6 }, 0)
          .from(sq("[data-p-title]"), { opacity: 0, yPercent: 60, duration: 0.8 }, 0.06);
        // The frame opens from below and keeps the logo notch all along
        const frame = sq("[data-p-visual] .ms-notch")[0] as HTMLElement;
        const w = () => frame.offsetWidth;
        const h = () => frame.offsetHeight;
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: frame,
              start: "top 92%",
              end: "top 40%",
              scrub: 0.5,
              invalidateOnRefresh: true,
            },
          })
          .fromTo(
            frame,
            { clipPath: () => notchedRect(0, h(), w(), 0, 0), scale: 1.04 },
            { clipPath: () => notchedRect(0, 0, w(), h(), 28), scale: 1, ease: "power3.out" },
            0,
          )
          .from(
            sq("[data-p-visual] .notch-mark > i"),
            { scale: 0, stagger: 0.04, duration: 0.25, ease: "back.out(2)" },
            0.75,
          );
        gsap.from(sq("[data-p-text] > *"), {
          opacity: 0,
          y: 28,
          stagger: 0.08,
          duration: 0.7,
          scrollTrigger: {
            trigger: sq("[data-p-text]")[0],
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        });
      });
      return;
    }
    if (!desktop) return;
    el.classList.add("is-pinned");
    const titles = q("[data-p-title]");
    const visuals = q("[data-p-visual]");
    const texts = q("[data-p-text]");
    const bars = q("[data-p-bar]");
    const nums = q("[data-p-num]");

    gsap.set([...titles.slice(1), ...texts.slice(1), ...nums.slice(1)], {
      autoAlpha: 0,
      yPercent: 60,
    });
    gsap.set(visuals.slice(1), { autoAlpha: 0, scale: 1.04, clipPath: "inset(100% 0% 0% 0%)" });
    gsap.set(bars, { scaleX: 0, transformOrigin: "0 50%" });
    gsap.set(bars[0], { scaleX: 1 });

    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.6 },
    });
    // 1 unit per step: 0.45 transition, 0.55 rest
    for (let i = 1; i < STEPS.length; i++) {
      const t = i - 0.5;
      tl.to(
        [titles[i - 1], nums[i - 1]],
        { autoAlpha: 0, yPercent: -60, duration: 0.3, ease: "power2.in" },
        t,
      )
        .to(visuals[i - 1], { autoAlpha: 0, scale: 0.96, duration: 0.35, ease: "power2.inOut" }, t)
        .to(texts[i - 1], { autoAlpha: 0, yPercent: -30, duration: 0.25, ease: "power2.in" }, t)
        .to(
          [titles[i], nums[i]],
          { autoAlpha: 1, yPercent: 0, duration: 0.35, ease: "power3.out" },
          t + 0.15,
        )
        .to(
          visuals[i],
          {
            autoAlpha: 1,
            scale: 1,
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 0.4,
            ease: "power3.out",
          },
          t + 0.1,
        )
        .to(texts[i], { autoAlpha: 1, yPercent: 0, duration: 0.35, ease: "power3.out" }, t + 0.22)
        .to(bars[i], { scaleX: 1, duration: 0.4, ease: "power2.inOut" }, t + 0.1);
    }
    tl.to({}, { duration: 0.6 });
    return () => el.classList.remove("is-pinned");
  });

  return (
    <section
      ref={root}
      data-surface="blanc"
      className="process bg-white"
      aria-labelledby="process-title"
    >
      <div className="process-stage">
        <div className="container-x flex h-full flex-col py-24 lg:py-0 lg:pt-[calc(var(--header-h)+3vh)] lg:pb-[5vh]">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <SceneLabel className="text-[var(--ms-royal)]">Processus</SceneLabel>
              <h2 id="process-title" className="t-h3 mt-4 lg:max-w-xl">
                De la première question aux fichiers livrés
              </h2>
            </div>
            <ol className="process-bars hidden lg:grid" aria-hidden>
              {STEPS.map((s, i) => (
                <li key={s.name} className="flex flex-col gap-2">
                  <span className="eyebrow text-[var(--ms-ardoise)]">
                    0{i + 1} {s.name}
                  </span>
                  <span className="block h-[3px] bg-[var(--ms-trait)]">
                    <span data-p-bar className="block h-full bg-[var(--ms-royal)]" />
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <ol className="process-steps mt-12 lg:mt-0 lg:flex-1">
            {STEPS.map((s, i) => (
              <li key={s.name} data-step className="process-step">
                <div className="process-col-title">
                  <span data-p-num className="eyebrow block text-[var(--ms-royal)]">
                    Étape 0{i + 1} / 04
                  </span>
                  <h3 data-p-title className="t-h2 mt-3">
                    {s.name}
                  </h3>
                </div>
                <div data-p-visual className="process-col-visual">
                  <div className="relative h-full w-full">
                    <div
                      className="ms-notch absolute inset-0 overflow-hidden"
                      style={{ ["--notch" as string]: "28px" }}
                    >
                      {s.visual(row)}
                    </div>
                    <NotchMark n={28} />
                  </div>
                </div>
                <div data-p-text className="process-col-text">
                  <p className="t-lead font-semibold">{s.lead}</p>
                  <p className={cn("mt-4 text-[var(--ms-ardoise)]")}>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

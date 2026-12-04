import { createFileRoute, Link } from "@tanstack/react-router";
import { abs } from "@/lib/site";
import { SceneLabel, Pixels } from "@/components/brand/Brand";
import { StudioScene } from "@/components/scenes/StudioScene";
import { ExpertisesScene } from "@/components/scenes/ExpertisesScene";
import { ProcessScene } from "@/components/scenes/ProcessScene";
import { ContactScene } from "@/components/scenes/ContactScene";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Studio — Maestro Studio" },
      {
        name: "description",
        content:
          "Maestro Studio, studio de création visuelle en préparation fondé par Pélé Ouattara : identités, campagnes, affiches et supports imprimés.",
      },
      { property: "og:title", content: "Studio — Maestro Studio" },
      { property: "og:url", content: abs("/about") },
    ],
    links: [{ rel: "canonical", href: abs("/about") }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section data-surface="papier" className="bg-[var(--ms-papier)] pt-[calc(var(--header-h)+5rem)] pb-20 lg:pb-28">
        <div className="container-x grid-12 gap-y-8 items-end">
          <div className="col-span-12 lg:col-span-8">
            <SceneLabel className="intro-fade text-[var(--ms-royal)]">Le studio</SceneLabel>
            <h1 className="t-hero mt-6">
              <span className="line-mask"><span className="line-inner intro-line" style={{ ["--i" as string]: 0 }}>Un studio pour</span></span>
              <span className="line-mask"><span className="line-inner intro-line" style={{ ["--i" as string]: 1 }}>donner une <span className="ms-block">forme</span></span></span>
              <span className="line-mask"><span className="line-inner intro-line" style={{ ["--i" as string]: 2 }}>à vos idées.</span></span>
            </h1>
          </div>
          <div className="col-span-12 lg:col-span-4 intro-fade" style={{ ["--delay" as string]: "450ms" }}>
            <p className="t-lead text-[var(--ms-ardoise)]">
              Maestro Studio est en préparation. Il s'appuie sur des réalisations publiées depuis 2024&nbsp;: identités,
              campagnes, affiches et supports imprimés, menés seul, en équipe ou pour des clients.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Link to="/portfolio" className="btn">Voir les projets <span className="btn-arrow" aria-hidden>→</span></Link>
              <Pixels size={12} />
            </div>
          </div>
        </div>
      </section>
      <StudioScene withLink={false} from="papier" />
      <ExpertisesScene />
      <ProcessScene />
      <ContactScene from="nuit" />
    </>
  );
}

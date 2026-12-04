import { createFileRoute } from "@tanstack/react-router";
import { abs } from "@/lib/site";
import { OpeningScene } from "@/components/scenes/OpeningScene";
import { SelectedWork } from "@/components/scenes/SelectedWork";
import { ExpertisesScene } from "@/components/scenes/ExpertisesScene";
import { ProcessScene } from "@/components/scenes/ProcessScene";
import { StudioScene } from "@/components/scenes/StudioScene";
import { TestimonialsScene } from "@/components/scenes/TestimonialsScene";
import { ContactScene } from "@/components/scenes/ContactScene";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Maestro Studio — Des identités qui se reconnaissent, des créations qui se remarquent" },
      {
        name: "description",
        content:
          "Maestro Studio conçoit des identités visuelles, des campagnes pour les réseaux sociaux, des affiches et des supports imprimés. Découvrez les réalisations et démarrez votre projet.",
      },
      { property: "og:title", content: "Maestro Studio" },
      { property: "og:url", content: abs("/") },
    ],
    links: [{ rel: "canonical", href: abs("/") }],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <OpeningScene />
      <SelectedWork />
      <ExpertisesScene />
      <ProcessScene />
      <StudioScene />
      <TestimonialsScene />
      <ContactScene from="nuit" />
    </>
  );
}

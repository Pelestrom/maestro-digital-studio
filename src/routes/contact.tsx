import { createFileRoute } from "@tanstack/react-router";
import { abs } from "@/lib/site";
import { ContactScene } from "@/components/scenes/ContactScene";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Maestro Studio" },
      {
        name: "description",
        content:
          "Parlons de votre projet : identité visuelle, affiche, campagne pour les réseaux sociaux ou support imprimé. Écrivez à Maestro Studio.",
      },
      { property: "og:title", content: "Contact — Maestro Studio" },
      { property: "og:url", content: abs("/contact") },
    ],
    links: [{ rel: "canonical", href: abs("/contact") }],
  }),
  component: () => <ContactScene from="papier" headingLevel={1} />,
});

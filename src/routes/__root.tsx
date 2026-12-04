import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { abs } from "@/lib/site";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { LenisProvider } from "@/components/scroll/LenisProvider";
import { Navbar, Footer } from "@/components/layout/Nav";
import { CONTACT } from "@/lib/contact-info";
import { IntroLogo } from "@/components/brand/IntroLogo";
import { INTRO_GATE } from "@/lib/intro";
import "@/lib/fiche-origin";

function NotFoundComponent() {
  return (
    <div data-surface="papier" className="flex min-h-screen items-center px-[var(--gutter)] pt-24">
      <div className="max-w-xl">
        <div className="eyebrow text-[var(--ms-royal)]">Erreur 404</div>
        <h1 className="t-hero mt-4">Page introuvable</h1>
        <p className="mt-5 text-[var(--ms-ardoise)]">
          Cette page n'existe pas ou a été déplacée. Les projets restent accessibles depuis l'archive.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/portfolio" className="btn">Voir les projets</Link>
          <Link to="/" className="btn btn-ghost">Accueil</Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div data-surface="papier" className="flex min-h-screen items-center px-[var(--gutter)] pt-24">
      <div className="max-w-xl">
        <h1 className="t-h2">Cette page n'a pas pu se charger</h1>
        <p className="mt-4 text-[var(--ms-ardoise)]">
          Une erreur est survenue. Réessayez, ou revenez à l'accueil.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button onClick={() => { router.invalidate(); reset(); }} className="btn">
            Réessayer
          </button>
          <a href="/" className="btn btn-ghost">Accueil</a>
        </div>
      </div>
    </div>
  );
}

const SITE_TITLE = "Maestro Studio — Identités visuelles, campagnes et affiches";
const SITE_DESCRIPTION =
  "Maestro Studio conçoit des identités visuelles, des campagnes pour les réseaux sociaux, des affiches et des supports imprimés. Studio de création en préparation, fondé par Pélé Ouattara.";

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { title: SITE_TITLE },
      { name: "description", content: SITE_DESCRIPTION },
      { name: "author", content: "Maestro Studio" },
      { name: "theme-color", content: "#2B4BFF" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Maestro Studio" },
      { property: "og:title", content: SITE_TITLE },
      { property: "og:description", content: SITE_DESCRIPTION },
      { property: "og:image", content: abs("/brand/og-maestro-studio.png") },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:locale", content: "fr_FR" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: SITE_TITLE },
      { name: "twitter:description", content: SITE_DESCRIPTION },
      { name: "twitter:image", content: "/brand/og-maestro-studio.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "icon", type: "image/x-icon", href: "/favicon.ico", sizes: "any" },
      { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32.png" },
      { rel: "icon", type: "image/png", sizes: "192x192", href: "/favicon-192.png" },
      { rel: "apple-touch-icon", sizes: "180x180", href: "/favicon-180.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&family=Instrument+Sans:wght@400..700&display=swap",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Maestro Studio",
          description: SITE_DESCRIPTION,
          email: CONTACT.email,
          logo: "/favicon-512.png",
          founder: { "@type": "Person", name: "Pélé Ouattara" },
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        {/* Decides before the first paint whether the logo intro plays */}
        <script dangerouslySetInnerHTML={{ __html: INTRO_GATE }} />
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <LenisProvider>
        <IntroLogo />
        <Navbar />
        <main id="contenu" tabIndex={-1} className="outline-none">
          <Outlet />
        </main>
        <Footer />
      </LenisProvider>
    </QueryClientProvider>
  );
}

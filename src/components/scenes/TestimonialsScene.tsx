import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { SceneLabel } from "@/components/brand/Brand";
import { isPublishableTestimonial, testimonialsQuery } from "@/lib/queries";

/**
 * Testimonials, shown only when at least one authentic quote is published.
 * Placeholder seed rows are filtered out (see isPublishableTestimonial).
 */
export function TestimonialsScene() {
  const { data = [] } = useQuery({ ...testimonialsQuery(), staleTime: 10 * 60_000 });
  const items = data.filter(isPublishableTestimonial);
  const [i, setI] = useState(0);
  if (items.length === 0) return null;
  const t = items[i % items.length];
  const go = (d: number) => setI((n) => (n + d + items.length) % items.length);

  return (
    <section data-surface="papier" className="bg-[var(--ms-papier)] py-24 lg:py-36" aria-labelledby="temoignages-title" aria-roledescription="carrousel">
      <div className="container-x">
        <SceneLabel className="text-[var(--ms-royal)]">Témoignages</SceneLabel>
        <h2 id="temoignages-title" className="sr-only">Témoignages</h2>
        <figure className="m-0 mt-10 max-w-5xl" aria-live="polite">
          <blockquote className="m-0">
            <p className="font-display text-[clamp(2rem,4.4vw,4rem)] font-bold uppercase leading-[0.98]">
              «&nbsp;{String(t.quote).trim()}&nbsp;»
            </p>
          </blockquote>
          <figcaption className="mt-8 flex items-center gap-4">
            {t.avatar_url && (
              <img src={String(t.avatar_url)} alt="" width={56} height={56} className="h-14 w-14 rounded-full object-cover" />
            )}
            <span>
              <span className="block font-semibold">{String(t.client_name)}</span>
              {t.company && <span className="block text-[var(--ms-ardoise)]">{String(t.company)}</span>}
            </span>
          </figcaption>
        </figure>
        {items.length > 1 && (
          <div className="mt-10 flex items-center gap-3">
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => go(-1)}>
              ← Précédent
            </button>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => go(1)}>
              Suivant →
            </button>
            <span className="ml-2 text-sm tabular-nums text-[var(--ms-ardoise)]" aria-live="polite">
              {(i % items.length) + 1} / {items.length}
            </span>
          </div>
        )}
      </div>
    </section>
  );
}

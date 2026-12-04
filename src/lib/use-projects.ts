import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import { projectsQuery } from "@/lib/queries";
import { bySlug, countByCategory, type Row } from "@/lib/studio";

export type CollectionStatus = "loading" | "error" | "empty" | "ready";

/** Published projects with derived helpers and an explicit status. */
export function useProjects() {
  const q = useQuery({ ...projectsQuery(), staleTime: 5 * 60_000 });
  const projects = (q.data ?? []) as Row[];
  const status: CollectionStatus = q.isPending
    ? "loading"
    : q.isError
      ? "error"
      : projects.length === 0
        ? "empty"
        : "ready";

  const index = useMemo(() => bySlug(projects), [projects]);
  const counts = useMemo(() => countByCategory(projects), [projects]);

  return {
    status,
    projects,
    counts,
    total: projects.length,
    get: (slug: string) => index.get(slug),
    /** Curated items stay visible while loading; dropped only if confirmed missing. */
    has: (slug: string) => status !== "ready" || index.has(slug),
    /** Row for a slug, or a minimal row so local media still resolves while loading. */
    row: (slug: string): Row => index.get(slug) ?? { slug },
    refetch: q.refetch,
  };
}

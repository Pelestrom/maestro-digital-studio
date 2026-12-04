import { u as useQuery } from "../_libs/tanstack__react-query.mjs";
import { r as reactExports } from "../_libs/react.mjs";
import { p as projectsQuery } from "./queries-DZhlCR6s.mjs";
import { B as bySlug, D as countByCategory } from "./router-732psu8j.mjs";
function useProjects() {
  const q = useQuery({ ...projectsQuery(), staleTime: 5 * 6e4 });
  const projects = q.data ?? [];
  const status = q.isPending ? "loading" : q.isError ? "error" : projects.length === 0 ? "empty" : "ready";
  const index = reactExports.useMemo(() => bySlug(projects), [projects]);
  const counts = reactExports.useMemo(() => countByCategory(projects), [projects]);
  return {
    status,
    projects,
    counts,
    total: projects.length,
    get: (slug) => index.get(slug),
    /** Curated items stay visible while loading; dropped only if confirmed missing. */
    has: (slug) => status !== "ready" || index.has(slug),
    /** Row for a slug, or a minimal row so local media still resolves while loading. */
    row: (slug) => index.get(slug) ?? { slug },
    refetch: q.refetch
  };
}
export {
  useProjects as u
};

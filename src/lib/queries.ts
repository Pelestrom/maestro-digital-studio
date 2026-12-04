import { queryOptions } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { CATEGORIES as STUDIO_CATEGORIES, categoryMeta as studioCategoryMeta } from "./studio";

// Use loose typing — types regenerate after migration but we keep this resilient.
type Row = Record<string, any>;

const fetchAll = async (table: string, order: { column: string; ascending?: boolean }[] = []) => {
  let q = supabase.from(table as any).select("*");
  for (const o of order) q = q.order(o.column, { ascending: o.ascending ?? true });
  const { data, error } = await q;
  if (error) throw error;
  return (data ?? []) as Row[];
};

export const projectsQuery = () =>
  queryOptions({
    queryKey: ["projects"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("projects" as any)
        .select("*")
        .eq("is_published", true)
        .order("sort_order", { ascending: true });
      if (error) throw error;
      return (data ?? []) as Row[];
    },
  });

export const featuredProjectsQuery = () =>
  queryOptions({
    queryKey: ["projects", "featured"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("projects" as any)
        .select("*")
        .eq("is_published", true)
        .eq("is_featured", true)
        .order("sort_order", { ascending: true })
        .limit(4);
      if (error) throw error;
      return (data ?? []) as Row[];
    },
  });

export const projectBySlugQuery = (slug: string) =>
  queryOptions({
    queryKey: ["projects", "slug", slug],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("projects" as any)
        .select("*")
        .eq("slug", slug)
        .maybeSingle();
      if (error) throw error;
      return data as Row | null;
    },
  });

export const toolsQuery = () =>
  queryOptions({
    queryKey: ["tools"],
    queryFn: () => fetchAll("tools", [{ column: "sort_order" }]),
  });

export const skillsQuery = () =>
  queryOptions({
    queryKey: ["skills"],
    queryFn: () => fetchAll("skills", [{ column: "sort_order" }]),
  });

export const certificationsQuery = () =>
  queryOptions({
    queryKey: ["certifications"],
    queryFn: () => fetchAll("certifications", [{ column: "sort_order" }]),
  });

export const testimonialsQuery = () =>
  queryOptions({
    queryKey: ["testimonials"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("testimonials" as any)
        .select("*")
        .eq("is_visible", true)
        .order("sort_order", { ascending: true });
      if (error) throw error;
      return (data ?? []) as Row[];
    },
  });

export const aboutContentQuery = () =>
  queryOptions({
    queryKey: ["about_content"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("about_content" as any)
        .select("*")
        .limit(1)
        .maybeSingle();
      if (error) throw error;
      return data as Row | null;
    },
  });

export const experienceQuery = () =>
  queryOptions({
    queryKey: ["experience"],
    queryFn: () => fetchAll("experience", [{ column: "sort_order" }]),
  });

export const settingsQuery = () =>
  queryOptions({
    queryKey: ["settings"],
    queryFn: async () => {
      const rows = await fetchAll("settings");
      const map: Record<string, string> = {};
      for (const r of rows) map[r.key as string] = r.value as string;
      return map;
    },
  });

/**
 * Deliverable categories (see src/lib/studio.ts). This shape keeps the admin
 * screen working: `slug`, `label`, `emoji`, `icon`, `color`.
 */

const CATEGORY_UI: Record<string, { emoji: string; icon: string; color: string }> = {
  identite: { emoji: "◼", icon: "Palette", color: "#2B4BFF" },
  affiches: { emoji: "◼", icon: "Presentation", color: "#0A0B14" },
  publicite: { emoji: "◼", icon: "Share2", color: "#0D6AD8" },
  "reseaux-sociaux": { emoji: "◼", icon: "Image", color: "#18A0FF" },
  "edition-textile": { emoji: "◼", icon: "Printer", color: "#4B4F63" },
};

export const CATEGORIES = STUDIO_CATEGORIES.map((c) => ({ ...c, ...CATEGORY_UI[c.slug] }));

export const categoryMeta = (slug: string) => {
  const c = studioCategoryMeta(slug);
  return { ...c, ...CATEGORY_UI[c.slug] };
};

/**
 * Seed rows inserted with the first migration. They are placeholders, not client
 * quotes, and must never be published. Real testimonials added later are shown.
 */
const SEED_TESTIMONIAL_IDS = new Set([
  "da94e175-ec3a-45c1-9090-fcc87829a252",
  "ae40e7e0-170f-4098-bffd-cb8f75519e85",
  "02f0e442-90c6-4611-b331-1787bd7a902d",
]);

export const isPublishableTestimonial = (t: Row) =>
  !SEED_TESTIMONIAL_IDS.has(String(t.id)) && Boolean(String(t.quote ?? "").trim());

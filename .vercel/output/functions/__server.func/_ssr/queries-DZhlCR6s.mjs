import { q as queryOptions } from "../_libs/tanstack__react-query.mjs";
import { s as supabase } from "./client-CnZ5ZYEz.mjs";
import { i as CATEGORIES$1 } from "./router-732psu8j.mjs";
const fetchAll = async (table, order = []) => {
  let q = supabase.from(table).select("*");
  for (const o of order) q = q.order(o.column, { ascending: o.ascending ?? true });
  const { data, error } = await q;
  if (error) throw error;
  return data ?? [];
};
const projectsQuery = () => queryOptions({
  queryKey: ["projects"],
  queryFn: async () => {
    const { data, error } = await supabase.from("projects").select("*").eq("is_published", true).order("sort_order", { ascending: true });
    if (error) throw error;
    return data ?? [];
  }
});
const projectBySlugQuery = (slug) => queryOptions({
  queryKey: ["projects", "slug", slug],
  queryFn: async () => {
    const { data, error } = await supabase.from("projects").select("*").eq("slug", slug).maybeSingle();
    if (error) throw error;
    return data;
  }
});
const toolsQuery = () => queryOptions({
  queryKey: ["tools"],
  queryFn: () => fetchAll("tools", [{ column: "sort_order" }])
});
const testimonialsQuery = () => queryOptions({
  queryKey: ["testimonials"],
  queryFn: async () => {
    const { data, error } = await supabase.from("testimonials").select("*").eq("is_visible", true).order("sort_order", { ascending: true });
    if (error) throw error;
    return data ?? [];
  }
});
const CATEGORY_UI = {
  identite: { emoji: "◼", icon: "Palette", color: "#2B4BFF" },
  affiches: { emoji: "◼", icon: "Presentation", color: "#0A0B14" },
  publicite: { emoji: "◼", icon: "Share2", color: "#0D6AD8" },
  "reseaux-sociaux": { emoji: "◼", icon: "Image", color: "#18A0FF" },
  "edition-textile": { emoji: "◼", icon: "Printer", color: "#4B4F63" }
};
const CATEGORIES = CATEGORIES$1.map((c) => ({ ...c, ...CATEGORY_UI[c.slug] }));
const SEED_TESTIMONIAL_IDS = /* @__PURE__ */ new Set([
  "da94e175-ec3a-45c1-9090-fcc87829a252",
  "ae40e7e0-170f-4098-bffd-cb8f75519e85",
  "02f0e442-90c6-4611-b331-1787bd7a902d"
]);
const isPublishableTestimonial = (t) => !SEED_TESTIMONIAL_IDS.has(String(t.id)) && Boolean(String(t.quote ?? "").trim());
export {
  CATEGORIES as C,
  testimonialsQuery as a,
  projectBySlugQuery as b,
  isPublishableTestimonial as i,
  projectsQuery as p,
  toolsQuery as t
};

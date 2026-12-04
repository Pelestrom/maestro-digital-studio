import { useId } from "react";
import { LayoutGrid, Mail, Megaphone, PenTool, Shirt, Smartphone, Ticket, type LucideIcon } from "lucide-react";
import openaiIcon from "@/assets/tools/openai.webp";
import photoshopIcon from "@/assets/tools/photoshop.webp";
import type { CategorySlug } from "@/lib/studio";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Deliverable categories                                              */
/* ------------------------------------------------------------------ */

const CATEGORY_ICON: Record<CategorySlug | "tout", LucideIcon> = {
  tout: LayoutGrid,
  identite: PenTool,
  affiches: Ticket,
  publicite: Megaphone,
  "reseaux-sociaux": Smartphone,
  "edition-textile": Shirt,
};

export function CategoryIcon({ slug, className }: { slug: CategorySlug | "tout"; className?: string }) {
  const Icon = CATEGORY_ICON[slug];
  return <Icon aria-hidden className={cn("h-4 w-4 shrink-0", className)} strokeWidth={2} />;
}

/* ------------------------------------------------------------------ */
/* Tools                                                               */
/* ------------------------------------------------------------------ */

type Tool = { label: string; icon?: string; mark?: "canva" };

const TOOLS: Array<{ match: RegExp; tool: Tool }> = [
  { match: /photoshop/i, tool: { label: "Adobe Photoshop", icon: photoshopIcon } },
  { match: /canva\s*pro/i, tool: { label: "Canva Pro", mark: "canva" } },
  { match: /canva/i, tool: { label: "Canva", mark: "canva" } },
  { match: /dall[\s·-]?e/i, tool: { label: "DALL·E", icon: openaiIcon } },
  { match: /chat\s*gpt|^gpt/i, tool: { label: "ChatGPT", icon: openaiIcon } },
];

/** Normalised label and icon for a tool name as typed in the admin. */
export function toolOf(name: string): Tool {
  const n = name.trim();
  return TOOLS.find((t) => t.match.test(n))?.tool ?? { label: n };
}

/** Tool names → unique tools, in the order given. */
export function toolsOf(names: string[]): Tool[] {
  const seen = new Set<string>();
  return names
    .map(toolOf)
    .filter((t) => t.label && !seen.has(t.label) && (seen.add(t.label), true));
}

/** Tools offered as one-click choices in the admin editor. */
export const TOOL_PRESETS = ["Adobe Photoshop", "Canva", "Canva Pro", "DALL·E", "ChatGPT"];

/** App icon of a tool, or its initial on a dark tile. */
export function ToolIcon({ name, className }: { name: string; className?: string }) {
  const t = toolOf(name);
  if (t.mark === "canva") return <CanvaMark className={cn("tool-chip-icon", className)} />;
  if (t.icon) return <img src={t.icon} alt="" width={22} height={22} className={cn("tool-chip-icon", className)} loading="lazy" />;
  return (
    <span aria-hidden className={cn("tool-chip-icon tool-chip-fallback", className)}>
      {t.label.charAt(0)}
    </span>
  );
}

/** Tool chips: app icon + name. */
export function ToolList({ names, tone = "light", className }: { names: string[]; tone?: "light" | "dark"; className?: string }) {
  const tools = toolsOf(names);
  if (!tools.length) return null;
  return (
    <ul className={cn("m-0 flex list-none flex-wrap gap-2 p-0", className)}>
      {tools.map((t) => (
        <li key={t.label} className={cn("tool-chip", tone === "dark" && "tool-chip-dark")}>
          <ToolIcon name={t.label} />
          <span>{t.label}</span>
        </li>
      ))}
    </ul>
  );
}

/** Canva app mark: teal-to-violet tile with the white wordmark. */
function CanvaMark({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={className}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#00C4CC" />
          <stop offset="0.55" stopColor="#5A32FA" />
          <stop offset="1" stopColor="#7D2AE8" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" fill={`url(#${id})`} />
      <text
        x="32"
        y="40"
        textAnchor="middle"
        fill="#fff"
        fontFamily="'Segoe Script', 'Brush Script MT', 'Instrument Sans', cursive"
        fontStyle="italic"
        fontWeight={700}
        fontSize="23"
        letterSpacing="-1"
        textLength="56"
        lengthAdjust="spacingAndGlyphs"
      >
        Canva
      </text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Contact                                                             */
/* ------------------------------------------------------------------ */

/** WhatsApp-style mark: speech bubble with a handset, drawn like the lucide set. */
export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("h-4 w-4 shrink-0", className)}
    >
      <path d="M3.5 20.5l1.3-4.2A8.6 8.6 0 1 1 8 19.4z" />
      <path
        strokeWidth={1.6}
        d="M9.2 8.6c.2-.5.5-.6.8-.6h.5c.2 0 .4.1.5.4l.6 1.5c.1.2 0 .5-.1.7l-.5.6c.6 1.2 1.6 2.1 2.8 2.7l.6-.6c.2-.2.4-.2.7-.1l1.5.7c.2.1.3.3.3.5v.4c0 .4-.2.7-.6.9-.5.3-1.2.4-1.9.2-2.6-.8-4.6-2.8-5.3-5.3-.2-.6-.1-1.3.1-1.9z"
      />
    </svg>
  );
}

export function MailIcon({ className }: { className?: string }) {
  return <Mail aria-hidden className={cn("h-4 w-4 shrink-0", className)} strokeWidth={2} />;
}

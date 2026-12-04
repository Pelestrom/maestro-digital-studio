import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import * as Dialog from "@radix-ui/react-dialog";
import { toast } from "sonner";
import {
  Archive,
  Check,
  Copy,
  ExternalLink,
  Eye,
  EyeOff,
  FolderKanban,
  Globe,
  Inbox,
  Loader2,
  Lock,
  LogOut,
  Mail,
  MailOpen,
  Pencil,
  Plus,
  Reply,
  Search,
  Star,
  Tag,
  Trash2,
  X,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { CATEGORIES } from "@/lib/queries";
import { categoryMeta, categoryOf, mediaOf, type CategorySlug } from "@/lib/studio";
import {
  bootstrapAdmin,
  isCurrentUserAdmin,
  adminListMessages,
  adminListProjects,
  adminMarkMessageRead,
  adminDeleteMessage,
  adminSetMessageStatus,
} from "@/lib/admin.functions";
import { CoverUploader, GalleryUploader } from "@/components/admin/MediaUploader";
import {
  CategoryIcon,
  ToolIcon,
  TOOL_PRESETS,
  WhatsAppIcon,
  toolOf,
} from "@/components/brand/Icons";
import { Logo } from "@/components/brand/Brand";
import { Toaster } from "@/components/ui/sonner";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin")({
  ssr: false,
  head: () => ({
    meta: [{ title: "Admin" }, { name: "robots", content: "noindex, nofollow" }],
  }),
  component: AdminPage,
});

type MsgStatus = "new" | "read" | "in_progress" | "replied" | "archived";
type Msg = {
  id: string;
  name: string;
  email: string;
  project_type: string | null;
  message: string;
  is_read: boolean;
  created_at: string;
  whatsapp: string | null;
  country_code: string | null;
  status: MsgStatus;
  source_page: string | null;
  ip_address: string | null;
};

const STATUS: Record<MsgStatus, { label: string; color: string }> = {
  new: { label: "Nouveau", color: "var(--ms-royal)" },
  read: { label: "Lu", color: "#94a3b8" },
  in_progress: { label: "En cours", color: "#f59e0b" },
  replied: { label: "Répondu", color: "#16a34a" },
  archived: { label: "Archivé", color: "#6b7280" },
};
const STATUS_KEYS = Object.keys(STATUS) as MsgStatus[];

type Project = {
  id: string;
  title: string;
  slug: string;
  category: string;
  description: string | null;
  cover_image: string | null;
  cover_position: string;
  gallery_images: string[];
  client: string | null;
  year: number | null;
  tools: string[];
  tags: string[];
  is_published: boolean;
  is_featured: boolean;
  sort_order: number;
};
type Draft = Omit<Project, "id"> & { id?: string };

const EMPTY_PROJECT: Draft = {
  title: "",
  slug: "",
  category: CATEGORIES[0].slug,
  description: "",
  cover_image: "",
  cover_position: "50% 50%",
  gallery_images: [],
  client: "",
  year: new Date().getFullYear(),
  tools: [],
  tags: [],
  is_published: true,
  is_featured: false,
  sort_order: 0,
};

function slugify(s: string) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// The generated Supabase types do not describe the projects table: one untyped entry point.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const projectsTable = () => (supabase as any).from("projects");

const fold = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

const rtf =
  typeof Intl !== "undefined" ? new Intl.RelativeTimeFormat("fr", { numeric: "auto" }) : null;
function ago(iso: string) {
  const d = (new Date(iso).getTime() - Date.now()) / 1000;
  const steps: Array<[number, Intl.RelativeTimeFormatUnit]> = [
    [60, "second"],
    [60, "minute"],
    [24, "hour"],
    [7, "day"],
    [4.35, "week"],
    [12, "month"],
    [Infinity, "year"],
  ];
  let v = d;
  for (const [n, unit] of steps) {
    if (Math.abs(v) < n)
      return rtf ? rtf.format(Math.round(v), unit) : new Date(iso).toLocaleDateString("fr-FR");
    v /= n;
  }
  return new Date(iso).toLocaleDateString("fr-FR");
}

/* ================================================================== */

function AdminPage() {
  const [session, setSession] = useState<boolean | null>(null);
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [tab, setTab] = useState<"messages" | "projects">("projects");
  const [messages, setMessages] = useState<Msg[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [editing, setEditing] = useState<Draft | null>(null);
  const [saving, setSaving] = useState(false);

  const checkAdmin = useServerFn(isCurrentUserAdmin);
  const listMessages = useServerFn(adminListMessages);
  const listProjects = useServerFn(adminListProjects);
  const markRead = useServerFn(adminMarkMessageRead);
  const setStatus = useServerFn(adminSetMessageStatus);
  const delMsg = useServerFn(adminDeleteMessage);
  const bootstrap = useServerFn(bootstrapAdmin);

  useEffect(() => {
    bootstrap().catch((e) => console.error("bootstrap admin failed", e));
  }, [bootstrap]);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(!!data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(!!s));
    return () => sub.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!session) {
      setIsAdmin(session === false ? false : null);
      setMessages([]);
      setProjects([]);
      setLoaded(false);
      return;
    }
    (async () => {
      try {
        const { isAdmin } = await checkAdmin();
        setIsAdmin(isAdmin);
        if (isAdmin) {
          const [msgs] = await Promise.all([listMessages() as Promise<Msg[]>, refreshProjects()]);
          setMessages(msgs ?? []);
        }
      } catch (e) {
        console.error(e);
        toast.error("Impossible de charger le tableau de bord.");
      } finally {
        setLoaded(true);
      }
    })();
  }, [session, checkAdmin, listMessages]);

  async function refreshProjects() {
    try {
      const data = (await listProjects()) as Project[];
      setProjects(data ?? []);
    } catch (e) {
      console.error("refreshProjects failed:", e);
      setProjects([]);
    }
  }

  async function refreshMessages() {
    try {
      setMessages(((await listMessages()) as Msg[]) ?? []);
    } catch (e) {
      console.error(e);
    }
  }

  /* -------- Messages: optimistic, then confirmed by the server -------- */
  function patchMessage(id: string, patch: Partial<Msg>) {
    setMessages((list) => list.map((m) => (m.id === id ? { ...m, ...patch } : m)));
  }
  async function toggleRead(m: Msg) {
    const isRead = !m.is_read;
    patchMessage(m.id, { is_read: isRead, status: isRead ? "read" : "new" });
    try {
      await markRead({ data: { id: m.id, isRead } });
    } catch {
      toast.error("Le message n'a pas pu être mis à jour.");
      refreshMessages();
    }
  }
  async function changeStatus(m: Msg, status: MsgStatus) {
    patchMessage(m.id, { status, is_read: status !== "new" });
    try {
      await setStatus({ data: { id: m.id, status } });
      if (status === "archived") toast.success("Message archivé");
    } catch {
      toast.error("Le statut n'a pas pu être changé.");
      refreshMessages();
    }
  }
  async function removeMessage(m: Msg) {
    if (!confirm(`Supprimer le message de ${m.name} ?`)) return;
    setMessages((list) => list.filter((x) => x.id !== m.id));
    try {
      await delMsg({ data: { id: m.id } });
      toast.success("Message supprimé");
    } catch {
      toast.error("Le message n'a pas pu être supprimé.");
      refreshMessages();
    }
  }

  /* -------- Projects (RLS: the admin is authenticated) -------- */
  async function patchProject(p: Project, patch: Partial<Project>) {
    setProjects((list) => list.map((x) => (x.id === p.id ? { ...x, ...patch } : x)));
    const { error } = await projectsTable().update(patch).eq("id", p.id);
    if (error) {
      setProjects((list) => list.map((x) => (x.id === p.id ? p : x)));
      toast.error("Erreur : " + error.message);
      return;
    }
    if ("is_published" in patch)
      toast.success(patch.is_published ? "Projet publié" : "Projet passé en brouillon");
    if ("is_featured" in patch)
      toast.success(patch.is_featured ? "Projet mis en vedette" : "Retiré de la vedette");
  }

  async function saveProject() {
    if (!editing || saving) return;
    if (!editing.title.trim()) {
      toast.error("Le titre est obligatoire.");
      return;
    }
    const slug = editing.slug?.trim() || slugify(editing.title);
    const payload = {
      title: editing.title.trim(),
      slug,
      category: editing.category,
      description: editing.description || null,
      cover_image: editing.cover_image || null,
      cover_position: editing.cover_position || "50% 50%",
      gallery_images: editing.gallery_images || [],
      client: editing.client || null,
      year: editing.year ? Number(editing.year) : null,
      tools: editing.tools || [],
      tags: editing.tags || [],
      is_published: editing.is_published,
      is_featured: editing.is_featured,
      sort_order: Number(editing.sort_order) || 0,
    };
    setSaving(true);
    const res = editing.id
      ? await projectsTable().update(payload).eq("id", editing.id)
      : await projectsTable().insert(payload);
    setSaving(false);
    if (res.error) {
      toast.error("Erreur : " + res.error.message);
      return;
    }
    toast.success(editing.id ? "Projet enregistré" : "Projet créé");
    setEditing(null);
    await refreshProjects();
  }

  async function deleteProject(p: Project) {
    if (!confirm(`Supprimer « ${p.title} » ? Cette action est définitive.`)) return;
    setProjects((list) => list.filter((x) => x.id !== p.id));
    const { error } = await projectsTable().delete().eq("id", p.id);
    if (error) {
      toast.error("Erreur : " + error.message);
      refreshProjects();
      return;
    }
    toast.success("Projet supprimé");
  }

  /* -------- Render -------- */
  if (session === null || (session && isAdmin === null)) {
    return (
      <Shell>
        <div className="flex min-h-[50vh] items-center justify-center text-[var(--ms-ardoise)]">
          <Loader2 className="h-6 w-6 animate-spin" aria-label="Chargement" />
        </div>
      </Shell>
    );
  }

  if (!session) return <Login />;

  if (!isAdmin) {
    return (
      <Shell>
        <div className="mx-auto max-w-md space-y-4 py-20 text-center">
          <Lock className="mx-auto h-8 w-8 text-[var(--ms-royal)]" aria-hidden />
          <h1 className="t-h3">Accès refusé</h1>
          <p className="text-sm text-[var(--ms-ardoise)]">
            Ce compte n'a pas les droits administrateur.
          </p>
          <button onClick={() => supabase.auth.signOut()} className="adm-btn mx-auto">
            <LogOut className="h-4 w-4" aria-hidden /> Se déconnecter
          </button>
        </div>
      </Shell>
    );
  }

  const unread = messages.filter((m) => !m.is_read).length;
  const published = projects.filter((p) => p.is_published).length;
  const featured = projects.filter((p) => p.is_featured).length;

  return (
    <Shell>
      <Toaster position="top-center" richColors closeButton />
      <header className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="eyebrow text-[var(--ms-royal)]">Administration</p>
          <h1 className="t-h2 mt-2">Tableau de bord</h1>
        </div>
        <button onClick={() => supabase.auth.signOut()} className="adm-btn">
          <LogOut className="h-4 w-4" aria-hidden /> Se déconnecter
        </button>
      </header>

      {/* Overview: each tile is a shortcut */}
      <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat
          icon={<Eye className="h-4 w-4" />}
          label="Publiés"
          value={published}
          onClick={() => setTab("projects")}
        />
        <Stat
          icon={<EyeOff className="h-4 w-4" />}
          label="Brouillons"
          value={projects.length - published}
          onClick={() => setTab("projects")}
        />
        <Stat
          icon={<Star className="h-4 w-4" />}
          label="En vedette"
          value={featured}
          onClick={() => setTab("projects")}
        />
        <Stat
          icon={<Inbox className="h-4 w-4" />}
          label="Messages non lus"
          value={unread}
          accent={unread > 0}
          onClick={() => setTab("messages")}
        />
      </div>

      <div role="tablist" aria-label="Sections" className="adm-tabs mt-8">
        <button
          role="tab"
          aria-selected={tab === "projects"}
          onClick={() => setTab("projects")}
          className="adm-tab"
        >
          <FolderKanban className="h-4 w-4" aria-hidden /> Projets{" "}
          <span className="adm-count">{projects.length}</span>
        </button>
        <button
          role="tab"
          aria-selected={tab === "messages"}
          onClick={() => setTab("messages")}
          className="adm-tab"
        >
          <Inbox className="h-4 w-4" aria-hidden /> Messages
          <span className={cn("adm-count", unread > 0 && "adm-count-hot")}>
            {unread > 0 ? `${unread} nouveau${unread > 1 ? "x" : ""}` : messages.length}
          </span>
        </button>
      </div>

      <div key={tab} className="adm-panel mt-6">
        {!loaded ? (
          <div className="space-y-3">
            {Array.from({ length: 4 }, (_, i) => (
              <div key={i} className="skeleton h-20 rounded-xl" />
            ))}
          </div>
        ) : tab === "projects" ? (
          <ProjectsPanel
            projects={projects}
            onNew={() => setEditing({ ...EMPTY_PROJECT })}
            onEdit={(p) => setEditing(p)}
            onPatch={patchProject}
            onDelete={deleteProject}
          />
        ) : (
          <MessagesPanel
            messages={messages}
            onToggleRead={toggleRead}
            onStatus={changeStatus}
            onDelete={removeMessage}
          />
        )}
      </div>

      <ProjectEditor
        value={editing}
        saving={saving}
        onChange={setEditing}
        onSave={saveProject}
        onCancel={() => setEditing(null)}
      />
    </Shell>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div
      data-surface="papier"
      className="adm min-h-screen bg-[var(--ms-papier)] pb-20 pt-[calc(var(--header-h)+2.5rem)]"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-8">{children}</div>
    </div>
  );
}

function Stat({
  icon,
  label,
  value,
  accent,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  accent?: boolean;
  onClick: () => void;
}) {
  return (
    <button type="button" onClick={onClick} className={cn("adm-stat", accent && "adm-stat-accent")}>
      <span className="adm-stat-icon" aria-hidden>
        {icon}
      </span>
      <span className="text-left">
        <span className="block font-display text-3xl font-bold leading-none tabular-nums">
          {value}
        </span>
        <span className="mt-1 block text-xs text-current opacity-75">{label}</span>
      </span>
    </button>
  );
}

/* ================================================================== */
/* Login                                                               */
/* ================================================================== */

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error)
      setError(
        error.message === "Invalid login credentials"
          ? "E-mail ou mot de passe incorrect."
          : error.message,
      );
  }

  return (
    <Shell>
      <div className="flex min-h-[70vh] items-center justify-center">
        <form onSubmit={handleLogin} className="adm-card adm-pop w-full max-w-sm space-y-5 p-8">
          <div>
            <Logo surface="papier" height={26} />
            <h1 className="t-h3 mt-6">Connexion</h1>
            <p className="mt-1 text-sm text-[var(--ms-ardoise)]">
              Espace réservé à l'administration du site.
            </p>
          </div>
          <label className="block space-y-1.5">
            <span className="adm-label">E-mail</span>
            <span className="adm-input-wrap">
              <Mail className="h-4 w-4" aria-hidden />
              <input
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="adm-input pl-9"
              />
            </span>
          </label>
          <label className="block space-y-1.5">
            <span className="adm-label">Mot de passe</span>
            <span className="adm-input-wrap">
              <Lock className="h-4 w-4" aria-hidden />
              <input
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="adm-input pl-9"
              />
            </span>
          </label>
          {error && (
            <p role="alert" className="text-sm text-red-600">
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={loading}
            className="adm-btn adm-btn-primary w-full justify-center"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
            ) : (
              <Lock className="h-4 w-4" aria-hidden />
            )}
            {loading ? "Connexion…" : "Se connecter"}
          </button>
        </form>
      </div>
    </Shell>
  );
}

/* ================================================================== */
/* Projects                                                            */
/* ================================================================== */

function ProjectsPanel({
  projects,
  onNew,
  onEdit,
  onPatch,
  onDelete,
}: {
  projects: Project[];
  onNew: () => void;
  onEdit: (p: Project) => void;
  onPatch: (p: Project, patch: Partial<Project>) => void;
  onDelete: (p: Project) => void;
}) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<CategorySlug | "tout">("tout");
  const [view, setView] = useState<"all" | "published" | "draft" | "featured">("all");

  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    for (const p of projects) c[categoryOf(p)] = (c[categoryOf(p)] ?? 0) + 1;
    return c;
  }, [projects]);

  const list = useMemo(() => {
    const needle = fold(q.trim());
    return projects.filter(
      (p) =>
        (cat === "tout" || categoryOf(p) === cat) &&
        (view === "all" ||
          (view === "published" && p.is_published) ||
          (view === "draft" && !p.is_published) ||
          (view === "featured" && p.is_featured)) &&
        (!needle ||
          fold(`${p.title} ${p.client ?? ""} ${p.slug} ${p.year ?? ""}`).includes(needle)),
    );
  }, [projects, q, cat, view]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <label className="adm-input-wrap min-w-[14rem] flex-1">
          <Search className="h-4 w-4" aria-hidden />
          <span className="sr-only">Rechercher un projet</span>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Rechercher un titre, un client, une année…"
            className="adm-input pl-9"
          />
          {q && (
            <button
              type="button"
              onClick={() => setQ("")}
              className="adm-input-clear"
              aria-label="Effacer la recherche"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </label>
        <select
          value={view}
          onChange={(e) => setView(e.target.value as typeof view)}
          className="adm-input w-auto"
          aria-label="Filtrer par état"
        >
          <option value="all">Tous les états</option>
          <option value="published">Publiés</option>
          <option value="draft">Brouillons</option>
          <option value="featured">En vedette</option>
        </select>
        <button onClick={onNew} className="adm-btn adm-btn-primary">
          <Plus className="h-4 w-4" aria-hidden /> Nouveau projet
        </button>
      </div>

      <div
        className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1"
        role="group"
        aria-label="Filtrer par catégorie"
      >
        <button className="chip" aria-pressed={cat === "tout"} onClick={() => setCat("tout")}>
          <CategoryIcon slug="tout" /> Tout <span className="chip-count">{projects.length}</span>
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c.slug}
            className="chip whitespace-nowrap"
            aria-pressed={cat === c.slug}
            onClick={() => setCat(c.slug as CategorySlug)}
          >
            <CategoryIcon slug={c.slug as CategorySlug} /> {c.label}{" "}
            <span className="chip-count">{counts[c.slug] ?? 0}</span>
          </button>
        ))}
      </div>

      {list.length === 0 ? (
        <div className="adm-card py-14 text-center text-sm text-[var(--ms-ardoise)]">
          {projects.length === 0
            ? "Aucun projet. Cliquez sur « Nouveau projet » pour en ajouter."
            : "Aucun projet ne correspond à ces filtres."}
        </div>
      ) : (
        <ul className="m-0 grid list-none grid-cols-1 gap-2 p-0">
          {list.map((p) => (
            <ProjectRow key={p.id} p={p} onEdit={onEdit} onPatch={onPatch} onDelete={onDelete} />
          ))}
        </ul>
      )}
    </div>
  );
}

function ProjectRow({
  p,
  onEdit,
  onPatch,
  onDelete,
}: {
  p: Project;
  onEdit: (p: Project) => void;
  onPatch: (p: Project, patch: Partial<Project>) => void;
  onDelete: (p: Project) => void;
}) {
  const slug = categoryOf(p);
  const cat = categoryMeta(slug);
  const media = mediaOf(p);
  return (
    <li className={cn("adm-row flex-wrap sm:flex-nowrap", !p.is_published && "adm-row-draft")}>
      <button
        type="button"
        onClick={() => onEdit(p)}
        className="adm-thumb"
        aria-label={`Éditer ${p.title}`}
      >
        {media ? (
          <img
            src={media.src}
            srcSet={media.srcSet}
            sizes="64px"
            alt=""
            loading="lazy"
            decoding="async"
            style={{ objectPosition: p.cover_position }}
          />
        ) : (
          <CategoryIcon slug={slug} className="h-5 w-5 text-white" />
        )}
      </button>
      <div className="min-w-0 flex-1 basis-[11rem]">
        <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
          <button
            type="button"
            onClick={() => onEdit(p)}
            className="min-w-0 max-w-full truncate text-left font-semibold hover:text-[var(--ms-royal)]"
          >
            {p.title}
          </button>
          {!p.is_published && <span className="adm-badge">Brouillon</span>}
          {p.is_featured && (
            <span className="adm-badge adm-badge-royal">
              <Star className="h-3 w-3" aria-hidden /> Vedette
            </span>
          )}
        </div>
        <p className="mt-0.5 flex min-w-0 items-center gap-1.5 truncate text-xs text-[var(--ms-ardoise)]">
          <CategoryIcon slug={slug} className="h-3.5 w-3.5" />
          <span className="truncate">
            {cat.label}
            {p.year ? ` · ${p.year}` : ""}
            {p.client ? ` · ${p.client}` : ""}
          </span>
        </p>
      </div>
      <div className="ml-auto flex shrink-0 items-center gap-1">
        <IconBtn
          label={p.is_published ? "Publié : passer en brouillon" : "Brouillon : publier"}
          active={p.is_published}
          onClick={() => onPatch(p, { is_published: !p.is_published })}
        >
          {p.is_published ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
        </IconBtn>
        <IconBtn
          label={p.is_featured ? "Retirer de la vedette" : "Mettre en vedette"}
          active={p.is_featured}
          tone="star"
          onClick={() => onPatch(p, { is_featured: !p.is_featured })}
        >
          <Star className="h-4 w-4" fill={p.is_featured ? "currentColor" : "none"} />
        </IconBtn>
        <a
          href={`/portfolio/${p.slug}`}
          target="_blank"
          rel="noopener noreferrer"
          className="adm-icon hidden sm:inline-flex"
          title="Voir sur le site"
          aria-label="Voir sur le site"
        >
          <ExternalLink className="h-4 w-4" />
        </a>
        <IconBtn label="Éditer" onClick={() => onEdit(p)}>
          <Pencil className="h-4 w-4" />
        </IconBtn>
        <IconBtn label="Supprimer" tone="danger" onClick={() => onDelete(p)}>
          <Trash2 className="h-4 w-4" />
        </IconBtn>
      </div>
    </li>
  );
}

function IconBtn({
  label,
  onClick,
  children,
  active,
  tone,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
  active?: boolean;
  tone?: "danger" | "star";
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={label}
      aria-label={label}
      aria-pressed={active}
      className={cn(
        "adm-icon",
        active && "adm-icon-on",
        tone === "danger" && "adm-icon-danger",
        tone === "star" && "adm-icon-star",
      )}
    >
      {children}
    </button>
  );
}

/* ================================================================== */
/* Messages                                                            */
/* ================================================================== */

function MessagesPanel({
  messages,
  onToggleRead,
  onStatus,
  onDelete,
}: {
  messages: Msg[];
  onToggleRead: (m: Msg) => void;
  onStatus: (m: Msg, s: MsgStatus) => void;
  onDelete: (m: Msg) => void;
}) {
  const [filter, setFilter] = useState<MsgStatus | "all">("all");
  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    for (const m of messages) c[m.status] = (c[m.status] ?? 0) + 1;
    return c;
  }, [messages]);
  const list =
    filter === "all"
      ? messages.filter((m) => m.status !== "archived")
      : messages.filter((m) => m.status === filter);

  return (
    <div className="space-y-5">
      <div
        className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1"
        role="group"
        aria-label="Filtrer par statut"
      >
        <button className="chip" aria-pressed={filter === "all"} onClick={() => setFilter("all")}>
          <Inbox className="h-4 w-4" aria-hidden /> Boîte de réception
          <span className="chip-count">{messages.length - (counts.archived ?? 0)}</span>
        </button>
        {STATUS_KEYS.map((s) => (
          <button
            key={s}
            className="chip whitespace-nowrap"
            aria-pressed={filter === s}
            onClick={() => setFilter(s)}
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{ background: STATUS[s].color }}
              aria-hidden
            />
            {STATUS[s].label} <span className="chip-count">{counts[s] ?? 0}</span>
          </button>
        ))}
      </div>

      {list.length === 0 ? (
        <div className="adm-card py-14 text-center text-sm text-[var(--ms-ardoise)]">
          {messages.length === 0
            ? "Aucun message pour le moment."
            : "Aucun message dans cette vue."}
        </div>
      ) : (
        <ul className="m-0 grid list-none grid-cols-1 gap-3 p-0">
          {list.map((m) => (
            <MessageCard
              key={m.id}
              m={m}
              onToggleRead={onToggleRead}
              onStatus={onStatus}
              onDelete={onDelete}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

function MessageCard({
  m,
  onToggleRead,
  onStatus,
  onDelete,
}: {
  m: Msg;
  onToggleRead: (m: Msg) => void;
  onStatus: (m: Msg, s: MsgStatus) => void;
  onDelete: (m: Msg) => void;
}) {
  const wa = (m.whatsapp ?? "").replace(/\D/g, "");
  const first = m.name.split(" ")[0];
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(m.whatsapp ?? "");
      toast.success("Numéro copié");
    } catch {
      toast.error("Copie impossible");
    }
  };

  return (
    <li
      className={cn(
        "adm-card adm-msg",
        !m.is_read && "adm-msg-unread",
        m.status === "archived" && "opacity-70",
      )}
    >
      <div className="flex items-start gap-4">
        <span className="adm-avatar" aria-hidden>
          {m.name.trim().charAt(0).toUpperCase() || "?"}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="m-0 font-sans text-base font-semibold normal-case tracking-normal">
              {m.name}
            </h2>
            <span className="adm-status" style={{ ["--c" as string]: STATUS[m.status].color }}>
              {STATUS[m.status].label}
            </span>
            <time
              className="ml-auto text-xs text-[var(--ms-ardoise)]"
              dateTime={m.created_at}
              title={new Date(m.created_at).toLocaleString("fr-FR")}
            >
              {ago(m.created_at)}
            </time>
          </div>
          <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[var(--ms-ardoise)]">
            <a
              href={`mailto:${m.email}`}
              className="inline-flex items-center gap-1.5 hover:text-[var(--ms-royal)]"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden /> {m.email}
            </a>
            {m.whatsapp && (
              <span className="inline-flex items-center gap-1.5">
                <WhatsAppIcon className="h-3.5 w-3.5 text-[#16a34a]" />
                <a
                  href={`https://wa.me/${wa}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#16a34a]"
                >
                  {m.whatsapp}
                </a>
                <button
                  type="button"
                  onClick={copy}
                  className="adm-mini"
                  title="Copier le numéro"
                  aria-label="Copier le numéro"
                >
                  <Copy className="h-3 w-3" />
                </button>
              </span>
            )}
            {m.project_type && (
              <span className="inline-flex items-center gap-1.5">
                <Tag className="h-3.5 w-3.5" aria-hidden /> {m.project_type}
              </span>
            )}
            {m.source_page && (
              <span className="inline-flex items-center gap-1.5">
                <Globe className="h-3.5 w-3.5" aria-hidden /> {m.source_page}
              </span>
            )}
          </div>
          <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed">{m.message}</p>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <a
              href={`mailto:${m.email}?subject=${encodeURIComponent("Re: votre message")}`}
              className="adm-btn adm-btn-sm adm-btn-primary"
            >
              <Reply className="h-4 w-4" aria-hidden /> Répondre
            </a>
            {m.whatsapp && (
              <a
                href={`https://wa.me/${wa}?text=${encodeURIComponent(`Bonjour ${first}, merci pour votre message…`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="adm-btn adm-btn-sm adm-btn-wa"
              >
                <WhatsAppIcon /> WhatsApp
              </a>
            )}
            <select
              value={m.status}
              onChange={(e) => onStatus(m, e.target.value as MsgStatus)}
              className="adm-input adm-input-sm w-auto"
              aria-label="Statut du message"
            >
              {STATUS_KEYS.map((s) => (
                <option key={s} value={s}>
                  {STATUS[s].label}
                </option>
              ))}
            </select>
            <span className="ml-auto flex items-center gap-1">
              <IconBtn
                label={m.is_read ? "Marquer comme non lu" : "Marquer comme lu"}
                onClick={() => onToggleRead(m)}
              >
                {m.is_read ? <Mail className="h-4 w-4" /> : <MailOpen className="h-4 w-4" />}
              </IconBtn>
              {m.status !== "archived" && (
                <IconBtn label="Archiver" onClick={() => onStatus(m, "archived")}>
                  <Archive className="h-4 w-4" />
                </IconBtn>
              )}
              <IconBtn label="Supprimer" tone="danger" onClick={() => onDelete(m)}>
                <Trash2 className="h-4 w-4" />
              </IconBtn>
            </span>
          </div>
        </div>
      </div>
    </li>
  );
}

/* ================================================================== */
/* Editor (side panel)                                                 */
/* ================================================================== */

function ProjectEditor({
  value,
  saving,
  onChange,
  onSave,
  onCancel,
}: {
  value: Draft | null;
  saving: boolean;
  onChange: (v: Draft) => void;
  onSave: () => void;
  onCancel: () => void;
}) {
  // Keep the last draft on screen while the panel slides out
  const last = useRef<Draft | null>(null);
  if (value) last.current = value;
  const v = value ?? last.current;

  return (
    <Dialog.Root open={value !== null} onOpenChange={(o) => !o && onCancel()}>
      <Dialog.Portal>
        <Dialog.Overlay className="adm-overlay" />
        <Dialog.Content
          className="adm-sheet"
          onKeyDown={(e) => {
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "s") {
              e.preventDefault();
              onSave();
            }
          }}
        >
          {v && (
            <EditorBody
              key={v.id ?? "new"}
              value={v}
              saving={saving}
              onChange={onChange}
              onSave={onSave}
            />
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function EditorBody({
  value,
  saving,
  onChange,
  onSave,
}: {
  value: Draft;
  saving: boolean;
  onChange: (v: Draft) => void;
  onSave: () => void;
}) {
  const set = (patch: Partial<Draft>) => onChange({ ...value, ...patch });
  const isNew = !value.id;
  const current = categoryOf(value);
  const slugHint = value.slug || slugify(value.title || "");

  return (
    <>
      <div className="flex items-center justify-between gap-4 border-b border-[var(--ms-trait)] px-6 py-5">
        <div className="min-w-0">
          <p className="eyebrow text-[var(--ms-royal)]">
            {isNew ? "Nouveau projet" : "Éditer le projet"}
          </p>
          <Dialog.Title className="mt-1 truncate font-sans text-xl font-semibold normal-case tracking-normal">
            {value.title || "Sans titre"}
          </Dialog.Title>
          <Dialog.Description className="sr-only">
            Formulaire du projet. Ctrl+S pour enregistrer.
          </Dialog.Description>
        </div>
        <Dialog.Close className="adm-icon" aria-label="Fermer">
          <X className="h-4 w-4" />
        </Dialog.Close>
      </div>

      <div
        className="flex-1 space-y-8 overflow-y-auto px-6 py-6"
        style={{ overscrollBehavior: "contain" }}
      >
        <Section title="Essentiel">
          <Field label="Titre *">
            <input
              autoFocus={isNew}
              required
              value={value.title}
              onChange={(e) => set({ title: e.target.value })}
              className="adm-input"
            />
          </Field>
          <Field label="Adresse de la fiche" hint="Laisser vide pour la générer depuis le titre.">
            <span className="adm-input-wrap">
              <span className="pointer-events-none absolute left-3 text-xs text-[var(--ms-ardoise)]">
                /portfolio/
              </span>
              <input
                value={value.slug}
                onChange={(e) => set({ slug: e.target.value })}
                placeholder={slugify(value.title || "") || "mon-projet"}
                className="adm-input pl-[5.4rem] font-mono text-[0.85rem]"
              />
            </span>
          </Field>
          <Field label="Catégorie *">
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {CATEGORIES.map((c) => (
                <button
                  key={c.slug}
                  type="button"
                  aria-pressed={current === c.slug}
                  onClick={() => set({ category: c.slug })}
                  className="adm-choice"
                >
                  <CategoryIcon slug={c.slug as CategorySlug} />
                  {c.label}
                  {current === c.slug && <Check className="ml-auto h-4 w-4" aria-hidden />}
                </button>
              ))}
            </div>
          </Field>
        </Section>

        <Section title="Images">
          <Field label="Couverture">
            <CoverUploader
              value={value.cover_image ?? ""}
              onChange={(url) => set({ cover_image: url })}
              slugHint={slugHint}
            />
          </Field>
          {value.cover_image && (
            <Field label="Cadrage de la couverture">
              <CoverPositionEditor
                src={value.cover_image}
                value={value.cover_position || "50% 50%"}
                onChange={(pos) => set({ cover_position: pos })}
              />
            </Field>
          )}
          <Field label="Galerie">
            <GalleryUploader
              value={value.gallery_images || []}
              onChange={(urls) => set({ gallery_images: urls })}
              slugHint={slugHint}
            />
          </Field>
        </Section>

        <Section title="Détails">
          <Field label="Description">
            <textarea
              rows={4}
              value={value.description ?? ""}
              onChange={(e) => set({ description: e.target.value })}
              className="adm-input min-h-[7rem]"
            />
          </Field>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-[1fr_8rem]">
            <Field label="Client">
              <input
                value={value.client ?? ""}
                onChange={(e) => set({ client: e.target.value })}
                className="adm-input"
              />
            </Field>
            <Field label="Année">
              <input
                type="number"
                inputMode="numeric"
                value={value.year ?? ""}
                onChange={(e) => set({ year: e.target.value ? Number(e.target.value) : null })}
                className="adm-input"
              />
            </Field>
          </div>
          <ToolsField tools={value.tools || []} onChange={(tools) => set({ tools })} />
          <ListField
            label="Tags"
            hint="Séparés par des virgules."
            values={value.tags || []}
            onChange={(tags) => set({ tags })}
          />
        </Section>

        <Section title="Publication">
          <div className="grid gap-2 sm:grid-cols-2">
            <Toggle
              checked={value.is_published}
              onChange={(b) => set({ is_published: b })}
              icon={
                value.is_published ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />
              }
              label="Publié"
              hint="Visible dans l'archive"
            />
            <Toggle
              checked={value.is_featured}
              onChange={(b) => set({ is_featured: b })}
              icon={<Star className="h-4 w-4" />}
              label="En vedette"
              hint="Proposé sur l'accueil"
            />
          </div>
          <Field label="Ordre de tri" hint="Les plus petits nombres passent en premier.">
            <input
              type="number"
              value={value.sort_order ?? 0}
              onChange={(e) => set({ sort_order: Number(e.target.value) })}
              className="adm-input w-32"
            />
          </Field>
        </Section>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-[var(--ms-trait)] bg-white px-6 py-4">
        <span className="hidden text-xs text-[var(--ms-ardoise)] sm:block">
          Ctrl + S pour enregistrer
        </span>
        <div className="ml-auto flex gap-2">
          <Dialog.Close className="adm-btn">Annuler</Dialog.Close>
          <button
            onClick={onSave}
            disabled={!value.title.trim() || saving}
            className="adm-btn adm-btn-primary"
          >
            {saving ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
            ) : (
              <Check className="h-4 w-4" aria-hidden />
            )}
            {saving ? "Enregistrement…" : "Enregistrer"}
          </button>
        </div>
      </div>
    </>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-4">
      <h3 className="adm-section-title">{title}</h3>
      {children}
    </section>
  );
}

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <span className="adm-label">{label}</span>
      {children}
      {hint && <p className="text-xs text-[var(--ms-ardoise)]">{hint}</p>}
    </div>
  );
}

function Toggle({
  checked,
  onChange,
  icon,
  label,
  hint,
}: {
  checked: boolean;
  onChange: (b: boolean) => void;
  icon: React.ReactNode;
  label: string;
  hint: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="adm-toggle"
    >
      <span className="adm-toggle-icon" aria-hidden>
        {icon}
      </span>
      <span className="min-w-0 flex-1 text-left">
        <span className="block text-sm font-semibold">{label}</span>
        <span className="block text-xs text-[var(--ms-ardoise)]">{hint}</span>
      </span>
      <span className="adm-switch" aria-hidden />
    </button>
  );
}

/** Comma-separated list with its own text state, so commas and spaces can be typed. */
function ListField({
  label,
  hint,
  values,
  onChange,
}: {
  label: string;
  hint?: string;
  values: string[];
  onChange: (v: string[]) => void;
}) {
  const [text, setText] = useState(values.join(", "));
  return (
    <Field label={label} hint={hint}>
      <input
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          onChange(
            e.target.value
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean),
          );
        }}
        className="adm-input"
      />
    </Field>
  );
}

function ToolsField({ tools, onChange }: { tools: string[]; onChange: (t: string[]) => void }) {
  const presetLabels = TOOL_PRESETS.map((p) => toolOf(p).label);
  const isPreset = (t: string) => presetLabels.includes(toolOf(t).label);
  const [text, setText] = useState(tools.filter((t) => !isPreset(t)).join(", "));
  const chosen = new Set(tools.filter(isPreset).map((t) => toolOf(t).label));
  const parse = (s: string) =>
    s
      .split(",")
      .map((x) => x.trim())
      .filter(Boolean);

  const toggle = (preset: string) => {
    const label = toolOf(preset).label;
    const next = chosen.has(label)
      ? tools.filter((t) => toolOf(t).label !== label)
      : [...tools, preset];
    onChange(next);
  };

  return (
    <Field
      label="Outils"
      hint="Cliquez sur les outils utilisés ; ajoutez les autres séparés par des virgules."
    >
      <div className="flex flex-wrap gap-2">
        {TOOL_PRESETS.map((t) => {
          const on = chosen.has(toolOf(t).label);
          return (
            <button
              key={t}
              type="button"
              aria-pressed={on}
              onClick={() => toggle(t)}
              className="adm-tool"
            >
              <ToolIcon name={t} />
              {toolOf(t).label}
              {on && <Check className="h-3.5 w-3.5" aria-hidden />}
            </button>
          );
        })}
      </div>
      <input
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          onChange([...tools.filter(isPreset), ...parse(e.target.value)]);
        }}
        placeholder="Autres outils : Figma, Illustrator…"
        className="adm-input mt-2"
      />
    </Field>
  );
}

function CoverPositionEditor({
  src,
  value,
  onChange,
}: {
  src: string;
  value: string;
  onChange: (pos: string) => void;
}) {
  const parsed = (() => {
    const [x, y] = (value || "50% 50%").split(" ").map((s) => parseFloat(s));
    return { x: isNaN(x) ? 50 : x, y: isNaN(y) ? 50 : y };
  })();
  const dragging = useRef(false);

  const update = (x: number, y: number) => onChange(`${Math.round(x)}% ${Math.round(y)}%`);
  const fromPointer = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    update(Math.max(0, Math.min(100, x)), Math.max(0, Math.min(100, y)));
  };

  return (
    <div className="space-y-3">
      <div
        className="relative w-full cursor-crosshair touch-none overflow-hidden rounded-lg border border-[var(--ms-trait)]"
        style={{ aspectRatio: "16 / 9" }}
        onPointerDown={(e) => {
          dragging.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          fromPointer(e);
        }}
        onPointerMove={(e) => dragging.current && fromPointer(e)}
        onPointerUp={() => (dragging.current = false)}
        onPointerCancel={() => (dragging.current = false)}
      >
        <img
          src={src}
          alt="Aperçu du cadrage"
          draggable={false}
          className="absolute inset-0 h-full w-full select-none object-cover"
          style={{ objectPosition: `${parsed.x}% ${parsed.y}%` }}
        />
        <div
          className="pointer-events-none absolute -ml-2 -mt-2 h-4 w-4 rounded-full border-2 border-white shadow-lg"
          style={{ left: `${parsed.x}%`, top: `${parsed.y}%`, background: "var(--ms-royal)" }}
        />
      </div>
      <div className="grid grid-cols-2 gap-3 text-xs">
        <label className="space-y-1">
          <span className="adm-label">Horizontal · {Math.round(parsed.x)}%</span>
          <input
            type="range"
            min={0}
            max={100}
            value={parsed.x}
            onChange={(e) => update(Number(e.target.value), parsed.y)}
            className="w-full accent-[var(--ms-royal)]"
          />
        </label>
        <label className="space-y-1">
          <span className="adm-label">Vertical · {Math.round(parsed.y)}%</span>
          <input
            type="range"
            min={0}
            max={100}
            value={parsed.y}
            onChange={(e) => update(parsed.x, Number(e.target.value))}
            className="w-full accent-[var(--ms-royal)]"
          />
        </label>
      </div>
      <p className="text-xs text-[var(--ms-ardoise)]">
        Cliquez ou faites glisser sur l'image pour choisir la zone visible.
      </p>
    </div>
  );
}

import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { u as useServerFn, c as createSsrRpc } from "./createSsrRpc-BKlk6Tuq.mjs";
import { D as Dialog, a as DialogPortal, b as DialogOverlay, c as DialogContent, d as DialogTitle, e as DialogDescription, f as DialogClose } from "../_libs/radix-ui__react-dialog.mjs";
import { t as toast, T as Toaster$1 } from "../_libs/sonner.mjs";
import { s as supabase } from "./client-CnZ5ZYEz.mjs";
import { C as CATEGORIES } from "./queries-DZhlCR6s.mjs";
import { c as cn, L as Logo, a as categoryOf, C as CategoryIcon, b as categoryMeta, m as mediaOf, W as WhatsAppIcon, T as TOOL_PRESETS, t as toolOf, d as ToolIcon } from "./router-732psu8j.mjs";
import { b as createServerFn } from "./server-mj7_r2Hk.mjs";
import { r as requireSupabaseAuth } from "./auth-middleware--qtBPlxn.mjs";
import "../_libs/seroval.mjs";
import { c as LoaderCircle, d as Lock, e as LogOut, E as Eye, f as EyeOff, g as Star, I as Inbox, F as FolderKanban, M as Mail, h as Search, X, i as Plus, j as ExternalLink, k as Pencil, l as Trash2, C as Copy, m as Tag, G as Globe, R as Reply, n as MailOpen, A as Archive, o as Check } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__react-router.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
import "../_libs/radix-ui__primitive.mjs";
import "../_libs/radix-ui__react-compose-refs.mjs";
import "../_libs/radix-ui__react-context.mjs";
import "../_libs/radix-ui__react-id.mjs";
import "../_libs/@radix-ui/react-use-layout-effect+[...].mjs";
import "../_libs/@radix-ui/react-use-controllable-state+[...].mjs";
import "../_libs/@radix-ui/react-dismissable-layer+[...].mjs";
import "../_libs/radix-ui__react-primitive.mjs";
import "../_libs/radix-ui__react-slot.mjs";
import "../_libs/@radix-ui/react-use-callback-ref+[...].mjs";
import "../_libs/@radix-ui/react-use-escape-keydown+[...].mjs";
import "../_libs/radix-ui__react-focus-scope.mjs";
import "../_libs/radix-ui__react-portal.mjs";
import "../_libs/radix-ui__react-presence.mjs";
import "../_libs/radix-ui__react-focus-guards.mjs";
import "../_libs/react-remove-scroll.mjs";
import "tslib";
import "../_libs/react-remove-scroll-bar.mjs";
import "../_libs/react-style-singleton.mjs";
import "../_libs/get-nonce.mjs";
import "../_libs/use-sidecar.mjs";
import "../_libs/use-callback-ref.mjs";
import "../_libs/aria-hidden.mjs";
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "../_libs/supabase__functions-js.mjs";
import "../_libs/tanstack__react-query.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/gsap.mjs";
import "../_libs/clsx.mjs";
import "../_libs/tailwind-merge.mjs";
import "./contact-info-Dx9-bdZ9.mjs";
import "node:async_hooks";
import "../_libs/h3-v2.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";
const bootstrapAdmin = createServerFn({
  method: "POST"
}).handler(createSsrRpc("8b5e87060261a59e92bcd5e92ce4cf6afa0ee8e3737aa66e7c16f0be951897c6"));
const isCurrentUserAdmin = createServerFn({
  method: "GET"
}).middleware([requireSupabaseAuth]).handler(createSsrRpc("a45e00ad593665a6a088648f7fc61e2ccc9c10c96e673c43a1b3b060a647427c"));
const adminListMessages = createServerFn({
  method: "GET"
}).middleware([requireSupabaseAuth]).handler(createSsrRpc("a93dcca664db7845b2d7a9b6c8f0b0f7cb52a62972f962422ce68f8dd2e3fd1e"));
const adminListProjects = createServerFn({
  method: "GET"
}).middleware([requireSupabaseAuth]).handler(createSsrRpc("c1e1fa87bcc42b5c2652d7c620939713b1375d749ab51c57539827bb68302f93"));
const adminMarkMessageRead = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator((data) => data).handler(createSsrRpc("50c3f987dda75dc536ed58f6d0c7e2f238cf546b9a6aea849246d061a3dce4df"));
const adminSetMessageStatus = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator((data) => data).handler(createSsrRpc("112ed03c035eed5a23b6440a3e2be2cd3a8e4340206a2b04526ca2ce135527ae"));
const adminDeleteMessage = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator((data) => data).handler(createSsrRpc("8eec2cf3796c533b3105ae32ffff41f9d081738ea9252d35057f78d72160727a"));
const BUCKET = "project-media";
const MAX_SIZE = 50 * 1024 * 1024;
const MAX_GALLERY = 20;
const MAX_WIDTH = 2560;
const ALLOWED_IMAGE_MIME = /* @__PURE__ */ new Set([
  "image/jpeg",
  "image/png",
  "image/webp"
]);
const ALLOWED_DOC_MIME = /* @__PURE__ */ new Set([
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation"
]);
const MAGIC_BYTES = [
  { mime: "image/jpeg", bytes: [255, 216, 255] },
  { mime: "image/png", bytes: [137, 80, 78, 71] },
  { mime: "image/webp", bytes: [82, 73, 70, 70] },
  // RIFF (verify WEBP at offset 8)
  { mime: "application/pdf", bytes: [37, 80, 68, 70] }
];
async function detectMime(file) {
  const head = new Uint8Array(await file.slice(0, 16).arrayBuffer());
  for (const sig of MAGIC_BYTES) {
    if (sig.bytes.every((b, i) => head[i] === b)) {
      if (sig.mime === "image/webp") {
        const tag = String.fromCharCode(head[8], head[9], head[10], head[11]);
        if (tag !== "WEBP") continue;
      }
      return sig.mime;
    }
  }
  if (file.type === "application/vnd.openxmlformats-officedocument.presentationml.presentation") {
    return file.type;
  }
  return null;
}
function hasSuspiciousName(name) {
  const lower = name.toLowerCase();
  if (/\.(exe|sh|bat|cmd|com|js|mjs|cjs|php|py|rb|jar|msi|dll|svg|html?)$/.test(lower)) return true;
  const parts = lower.split(".");
  if (parts.length > 2) {
    const inner = parts[parts.length - 2];
    if (["jpg", "jpeg", "png", "webp", "pdf"].includes(inner)) return true;
  }
  return false;
}
async function compressImageToWebP(file) {
  const bitmap = await createImageBitmap(file);
  let { width, height } = bitmap;
  if (width > MAX_WIDTH) {
    height = Math.round(MAX_WIDTH / width * height);
    width = MAX_WIDTH;
  }
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  ctx.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();
  return await new Promise((resolve, reject) => {
    canvas.toBlob(
      (b) => b ? resolve(b) : reject(new Error("Compression échouée")),
      "image/webp",
      0.85
    );
  });
}
function uuid() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}
async function uploadOne(file, slugHint, kind, index) {
  if (file.size > MAX_SIZE) throw new Error(`${file.name} dépasse 50 Mo`);
  if (hasSuspiciousName(file.name)) throw new Error(`Nom de fichier refusé : ${file.name}`);
  const realMime = await detectMime(file);
  if (!realMime) throw new Error(`Format non reconnu : ${file.name}`);
  const isImage = ALLOWED_IMAGE_MIME.has(realMime);
  const isDoc = ALLOWED_DOC_MIME.has(realMime);
  if (!isImage && !isDoc) throw new Error(`Type non autorisé : ${realMime}`);
  let uploadBlob = file;
  let ext = realMime === "application/pdf" ? "pdf" : realMime === "application/vnd.openxmlformats-officedocument.presentationml.presentation" ? "pptx" : "webp";
  let contentType = realMime;
  if (isImage) {
    uploadBlob = await compressImageToWebP(file);
    contentType = "image/webp";
    ext = "webp";
  }
  const safeSlug = (slugHint || "projet").replace(/[^a-z0-9-]/gi, "-").toLowerCase();
  const name = kind === "cover" ? `${safeSlug}-cover-${uuid().slice(0, 8)}.${ext}` : `${safeSlug}-gallery-${String((index ?? 0) + 1).padStart(2, "0")}-${uuid().slice(0, 8)}.${ext}`;
  const path = `${safeSlug}/${name}`;
  const { error } = await supabase.storage.from(BUCKET).upload(path, uploadBlob, { contentType, upsert: false });
  if (error) throw new Error(error.message);
  const TEN_YEARS = 60 * 60 * 24 * 365 * 10;
  const { data, error: signErr } = await supabase.storage.from(BUCKET).createSignedUrl(path, TEN_YEARS);
  if (signErr || !data?.signedUrl) throw new Error(signErr?.message ?? "Impossible de générer l'URL");
  return data.signedUrl;
}
function extractPath(url) {
  for (const marker of [`/storage/v1/object/sign/${BUCKET}/`, `/storage/v1/object/public/${BUCKET}/`]) {
    const i = url.indexOf(marker);
    if (i !== -1) {
      const rest = url.slice(i + marker.length);
      const q = rest.indexOf("?");
      return q === -1 ? rest : rest.slice(0, q);
    }
  }
  return null;
}
async function removeFromStorage(url) {
  const path = extractPath(url);
  if (!path) return;
  await supabase.storage.from(BUCKET).remove([path]);
}
function CoverUploader({
  value,
  onChange,
  slugHint
}) {
  const [busy, setBusy] = reactExports.useState(false);
  const [err, setErr] = reactExports.useState(null);
  const [drag, setDrag] = reactExports.useState(false);
  const inputRef = reactExports.useRef(null);
  const handleFiles = reactExports.useCallback(
    async (files) => {
      const file = Array.from(files)[0];
      if (!file) return;
      setBusy(true);
      setErr(null);
      try {
        if (value) await removeFromStorage(value).catch(() => {
        });
        const url = await uploadOne(file, slugHint, "cover");
        onChange(url);
      } catch (e) {
        setErr(e.message);
      } finally {
        setBusy(false);
      }
    },
    [onChange, slugHint, value]
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        onDragOver: (e) => {
          e.preventDefault();
          setDrag(true);
        },
        onDragLeave: () => setDrag(false),
        onDrop: (e) => {
          e.preventDefault();
          setDrag(false);
          handleFiles(e.dataTransfer.files);
        },
        onClick: () => inputRef.current?.click(),
        className: `cursor-pointer rounded-lg border-2 border-dashed p-6 text-center transition ${drag ? "bg-muted" : ""}`,
        style: { borderColor: "var(--color-border)" },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", children: busy ? "Upload en cours…" : "Déposez une image ici ou cliquez pour choisir" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground mt-1", children: "JPG, PNG, WEBP, PDF · max 50 Mo · auto-converti en WebP" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              ref: inputRef,
              type: "file",
              accept: "image/jpeg,image/png,image/webp,application/pdf",
              className: "hidden",
              onChange: (e) => e.target.files && handleFiles(e.target.files)
            }
          )
        ]
      }
    ),
    err && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-red-500", children: err }),
    value && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative inline-block", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: value, alt: "", className: "max-h-40 rounded-lg" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: async () => {
            if (!confirm("Supprimer cette image ?")) return;
            await removeFromStorage(value).catch(() => {
            });
            onChange("");
          },
          className: "absolute top-1 right-1 rounded-full bg-black/70 text-white text-[10px] px-2 py-0.5",
          children: "✕"
        }
      )
    ] })
  ] });
}
function GalleryUploader({
  value,
  onChange,
  slugHint
}) {
  const [busy, setBusy] = reactExports.useState(false);
  const [err, setErr] = reactExports.useState(null);
  const [drag, setDrag] = reactExports.useState(false);
  const [dragIdx, setDragIdx] = reactExports.useState(null);
  const inputRef = reactExports.useRef(null);
  const handleFiles = reactExports.useCallback(
    async (files) => {
      const arr = Array.from(files);
      if (!arr.length) return;
      if (value.length + arr.length > MAX_GALLERY) {
        setErr(`Maximum ${MAX_GALLERY} images dans la galerie`);
        return;
      }
      setBusy(true);
      setErr(null);
      const next = [...value];
      try {
        for (let i = 0; i < arr.length; i++) {
          const url = await uploadOne(arr[i], slugHint, "gallery", value.length + i);
          next.push(url);
          onChange([...next]);
        }
      } catch (e) {
        setErr(e.message);
      } finally {
        setBusy(false);
      }
    },
    [onChange, slugHint, value]
  );
  async function removeAt(i) {
    if (!confirm("Supprimer cette image ?")) return;
    const url = value[i];
    await removeFromStorage(url).catch(() => {
    });
    onChange(value.filter((_, j) => j !== i));
  }
  function reorder(from, to) {
    if (from === to) return;
    const next = [...value];
    const [m] = next.splice(from, 1);
    next.splice(to, 0, m);
    onChange(next);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        onDragOver: (e) => {
          e.preventDefault();
          setDrag(true);
        },
        onDragLeave: () => setDrag(false),
        onDrop: (e) => {
          e.preventDefault();
          setDrag(false);
          if (e.dataTransfer.files.length) handleFiles(e.dataTransfer.files);
        },
        onClick: () => inputRef.current?.click(),
        className: `cursor-pointer rounded-lg border-2 border-dashed p-6 text-center transition ${drag ? "bg-muted" : ""}`,
        style: { borderColor: "var(--color-border)" },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", children: busy ? "Upload en cours…" : `Déposez plusieurs images ou cliquez pour ajouter (${value.length}/${MAX_GALLERY})` }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground mt-1", children: "Sélection multiple · auto-compression WebP" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              ref: inputRef,
              type: "file",
              multiple: true,
              accept: "image/jpeg,image/png,image/webp,application/pdf",
              className: "hidden",
              onChange: (e) => e.target.files && handleFiles(e.target.files)
            }
          )
        ]
      }
    ),
    err && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-red-500", children: err }),
    value.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2", children: value.map((url, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        draggable: true,
        onDragStart: () => setDragIdx(i),
        onDragOver: (e) => e.preventDefault(),
        onDrop: (e) => {
          e.preventDefault();
          if (dragIdx !== null) reorder(dragIdx, i);
          setDragIdx(null);
        },
        className: "relative group aspect-square rounded-lg overflow-hidden border cursor-move",
        style: { borderColor: "var(--color-border)" },
        title: "Glisser pour réorganiser",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: url, alt: "", className: "h-full w-full object-cover" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-x-0 top-0 flex justify-between p-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bg-black/70 text-white text-[10px] px-1.5 rounded", children: i + 1 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => removeAt(i),
                className: "bg-black/70 text-white text-[10px] px-1.5 rounded opacity-0 group-hover:opacity-100",
                children: "✕"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: url,
              target: "_blank",
              rel: "noopener noreferrer",
              className: "absolute inset-x-0 bottom-0 bg-black/70 text-white text-[10px] py-0.5 text-center opacity-0 group-hover:opacity-100",
              children: "Aperçu"
            }
          )
        ]
      },
      url + i
    )) })
  ] });
}
const Toaster = ({ ...props }) => {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Toaster$1,
    {
      className: "toaster group",
      toastOptions: {
        classNames: {
          toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
          description: "group-[.toast]:text-muted-foreground",
          actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
          cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
        }
      },
      ...props
    }
  );
};
const STATUS = {
  new: {
    label: "Nouveau",
    color: "var(--ms-royal)"
  },
  read: {
    label: "Lu",
    color: "#94a3b8"
  },
  in_progress: {
    label: "En cours",
    color: "#f59e0b"
  },
  replied: {
    label: "Répondu",
    color: "#16a34a"
  },
  archived: {
    label: "Archivé",
    color: "#6b7280"
  }
};
const STATUS_KEYS = Object.keys(STATUS);
const EMPTY_PROJECT = {
  title: "",
  slug: "",
  category: CATEGORIES[0].slug,
  description: "",
  cover_image: "",
  cover_position: "50% 50%",
  gallery_images: [],
  client: "",
  year: (/* @__PURE__ */ new Date()).getFullYear(),
  tools: [],
  tags: [],
  is_published: true,
  is_featured: false,
  sort_order: 0
};
function slugify(s) {
  return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}
const projectsTable = () => supabase.from("projects");
const fold = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const rtf = typeof Intl !== "undefined" ? new Intl.RelativeTimeFormat("fr", {
  numeric: "auto"
}) : null;
function ago(iso) {
  const d = (new Date(iso).getTime() - Date.now()) / 1e3;
  const steps = [[60, "second"], [60, "minute"], [24, "hour"], [7, "day"], [4.35, "week"], [12, "month"], [Infinity, "year"]];
  let v = d;
  for (const [n, unit] of steps) {
    if (Math.abs(v) < n) return rtf ? rtf.format(Math.round(v), unit) : new Date(iso).toLocaleDateString("fr-FR");
    v /= n;
  }
  return new Date(iso).toLocaleDateString("fr-FR");
}
function AdminPage() {
  const [session, setSession] = reactExports.useState(null);
  const [isAdmin, setIsAdmin] = reactExports.useState(null);
  const [tab, setTab] = reactExports.useState("projects");
  const [messages, setMessages] = reactExports.useState([]);
  const [projects, setProjects] = reactExports.useState([]);
  const [loaded, setLoaded] = reactExports.useState(false);
  const [editing, setEditing] = reactExports.useState(null);
  const [saving, setSaving] = reactExports.useState(false);
  const checkAdmin = useServerFn(isCurrentUserAdmin);
  const listMessages = useServerFn(adminListMessages);
  const listProjects = useServerFn(adminListProjects);
  const markRead = useServerFn(adminMarkMessageRead);
  const setStatus = useServerFn(adminSetMessageStatus);
  const delMsg = useServerFn(adminDeleteMessage);
  const bootstrap = useServerFn(bootstrapAdmin);
  reactExports.useEffect(() => {
    bootstrap().catch((e) => console.error("bootstrap admin failed", e));
  }, [bootstrap]);
  reactExports.useEffect(() => {
    supabase.auth.getSession().then(({
      data
    }) => setSession(!!data.session));
    const {
      data: sub
    } = supabase.auth.onAuthStateChange((_e, s) => setSession(!!s));
    return () => sub.subscription.unsubscribe();
  }, []);
  reactExports.useEffect(() => {
    if (!session) {
      setIsAdmin(session === false ? false : null);
      setMessages([]);
      setProjects([]);
      setLoaded(false);
      return;
    }
    (async () => {
      try {
        const {
          isAdmin: isAdmin2
        } = await checkAdmin();
        setIsAdmin(isAdmin2);
        if (isAdmin2) {
          const [msgs] = await Promise.all([listMessages(), refreshProjects()]);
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
      const data = await listProjects();
      setProjects(data ?? []);
    } catch (e) {
      console.error("refreshProjects failed:", e);
      setProjects([]);
    }
  }
  async function refreshMessages() {
    try {
      setMessages(await listMessages() ?? []);
    } catch (e) {
      console.error(e);
    }
  }
  function patchMessage(id, patch) {
    setMessages((list) => list.map((m) => m.id === id ? {
      ...m,
      ...patch
    } : m));
  }
  async function toggleRead(m) {
    const isRead = !m.is_read;
    patchMessage(m.id, {
      is_read: isRead,
      status: isRead ? "read" : "new"
    });
    try {
      await markRead({
        data: {
          id: m.id,
          isRead
        }
      });
    } catch {
      toast.error("Le message n'a pas pu être mis à jour.");
      refreshMessages();
    }
  }
  async function changeStatus(m, status) {
    patchMessage(m.id, {
      status,
      is_read: status !== "new"
    });
    try {
      await setStatus({
        data: {
          id: m.id,
          status
        }
      });
      if (status === "archived") toast.success("Message archivé");
    } catch {
      toast.error("Le statut n'a pas pu être changé.");
      refreshMessages();
    }
  }
  async function removeMessage(m) {
    if (!confirm(`Supprimer le message de ${m.name} ?`)) return;
    setMessages((list) => list.filter((x) => x.id !== m.id));
    try {
      await delMsg({
        data: {
          id: m.id
        }
      });
      toast.success("Message supprimé");
    } catch {
      toast.error("Le message n'a pas pu être supprimé.");
      refreshMessages();
    }
  }
  async function patchProject(p, patch) {
    setProjects((list) => list.map((x) => x.id === p.id ? {
      ...x,
      ...patch
    } : x));
    const {
      error
    } = await projectsTable().update(patch).eq("id", p.id);
    if (error) {
      setProjects((list) => list.map((x) => x.id === p.id ? p : x));
      toast.error("Erreur : " + error.message);
      return;
    }
    if ("is_published" in patch) toast.success(patch.is_published ? "Projet publié" : "Projet passé en brouillon");
    if ("is_featured" in patch) toast.success(patch.is_featured ? "Projet mis en vedette" : "Retiré de la vedette");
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
      sort_order: Number(editing.sort_order) || 0
    };
    setSaving(true);
    const res = editing.id ? await projectsTable().update(payload).eq("id", editing.id) : await projectsTable().insert(payload);
    setSaving(false);
    if (res.error) {
      toast.error("Erreur : " + res.error.message);
      return;
    }
    toast.success(editing.id ? "Projet enregistré" : "Projet créé");
    setEditing(null);
    await refreshProjects();
  }
  async function deleteProject(p) {
    if (!confirm(`Supprimer « ${p.title} » ? Cette action est définitive.`)) return;
    setProjects((list) => list.filter((x) => x.id !== p.id));
    const {
      error
    } = await projectsTable().delete().eq("id", p.id);
    if (error) {
      toast.error("Erreur : " + error.message);
      refreshProjects();
      return;
    }
    toast.success("Projet supprimé");
  }
  if (session === null || session && isAdmin === null) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Shell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-[50vh] items-center justify-center text-[var(--ms-ardoise)]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-6 w-6 animate-spin", "aria-label": "Chargement" }) }) });
  }
  if (!session) return /* @__PURE__ */ jsxRuntimeExports.jsx(Login, {});
  if (!isAdmin) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Shell, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-md space-y-4 py-20 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "mx-auto h-8 w-8 text-[var(--ms-royal)]", "aria-hidden": true }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "t-h3", children: "Accès refusé" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-[var(--ms-ardoise)]", children: "Ce compte n'a pas les droits administrateur." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => supabase.auth.signOut(), className: "adm-btn mx-auto", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "h-4 w-4", "aria-hidden": true }),
        " Se déconnecter"
      ] })
    ] }) });
  }
  const unread = messages.filter((m) => !m.is_read).length;
  const published = projects.filter((p) => p.is_published).length;
  const featured = projects.filter((p) => p.is_featured).length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Shell, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Toaster, { position: "top-center", richColors: true, closeButton: true }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "flex flex-wrap items-end justify-between gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "eyebrow text-[var(--ms-royal)]", children: "Administration" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "t-h2 mt-2", children: "Tableau de bord" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => supabase.auth.signOut(), className: "adm-btn", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "h-4 w-4", "aria-hidden": true }),
        " Se déconnecter"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "h-4 w-4" }), label: "Publiés", value: published, onClick: () => setTab("projects") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { className: "h-4 w-4" }), label: "Brouillons", value: projects.length - published, onClick: () => setTab("projects") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "h-4 w-4" }), label: "En vedette", value: featured, onClick: () => setTab("projects") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Inbox, { className: "h-4 w-4" }), label: "Messages non lus", value: unread, accent: unread > 0, onClick: () => setTab("messages") })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { role: "tablist", "aria-label": "Sections", className: "adm-tabs mt-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { role: "tab", "aria-selected": tab === "projects", onClick: () => setTab("projects"), className: "adm-tab", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(FolderKanban, { className: "h-4 w-4", "aria-hidden": true }),
        " Projets",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "adm-count", children: projects.length })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { role: "tab", "aria-selected": tab === "messages", onClick: () => setTab("messages"), className: "adm-tab", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Inbox, { className: "h-4 w-4", "aria-hidden": true }),
        " Messages",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: cn("adm-count", unread > 0 && "adm-count-hot"), children: unread > 0 ? `${unread} nouveau${unread > 1 ? "x" : ""}` : messages.length })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "adm-panel mt-6", children: !loaded ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: Array.from({
      length: 4
    }, (_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "skeleton h-20 rounded-xl" }, i)) }) : tab === "projects" ? /* @__PURE__ */ jsxRuntimeExports.jsx(ProjectsPanel, { projects, onNew: () => setEditing({
      ...EMPTY_PROJECT
    }), onEdit: (p) => setEditing(p), onPatch: patchProject, onDelete: deleteProject }) : /* @__PURE__ */ jsxRuntimeExports.jsx(MessagesPanel, { messages, onToggleRead: toggleRead, onStatus: changeStatus, onDelete: removeMessage }) }, tab),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ProjectEditor, { value: editing, saving, onChange: setEditing, onSave: saveProject, onCancel: () => setEditing(null) })
  ] });
}
function Shell({
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-surface": "papier", className: "adm min-h-screen bg-[var(--ms-papier)] pb-20 pt-[calc(var(--header-h)+2.5rem)]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-6xl px-4 md:px-8", children }) });
}
function Stat({
  icon,
  label,
  value,
  accent,
  onClick
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick, className: cn("adm-stat", accent && "adm-stat-accent"), children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "adm-stat-icon", "aria-hidden": true, children: icon }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-left", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block font-display text-3xl font-bold leading-none tabular-nums", children: value }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mt-1 block text-xs text-current opacity-75", children: label })
    ] })
  ] });
}
function Login() {
  const [email, setEmail] = reactExports.useState("");
  const [password, setPassword] = reactExports.useState("");
  const [loading, setLoading] = reactExports.useState(false);
  const [error, setError] = reactExports.useState(null);
  async function handleLogin(e) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const {
      error: error2
    } = await supabase.auth.signInWithPassword({
      email,
      password
    });
    setLoading(false);
    if (error2) setError(error2.message === "Invalid login credentials" ? "E-mail ou mot de passe incorrect." : error2.message);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Shell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-[70vh] items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleLogin, className: "adm-card adm-pop w-full max-w-sm space-y-5 p-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Logo, { surface: "papier", height: 26 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "t-h3 mt-6", children: "Connexion" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-[var(--ms-ardoise)]", children: "Espace réservé à l'administration du site." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block space-y-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "adm-label", children: "E-mail" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "adm-input-wrap", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "h-4 w-4", "aria-hidden": true }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "email", autoComplete: "email", value: email, onChange: (e) => setEmail(e.target.value), required: true, className: "adm-input pl-9" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block space-y-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "adm-label", children: "Mot de passe" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "adm-input-wrap", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "h-4 w-4", "aria-hidden": true }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "password", autoComplete: "current-password", value: password, onChange: (e) => setPassword(e.target.value), required: true, className: "adm-input pl-9" })
      ] })
    ] }),
    error && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { role: "alert", className: "text-sm text-red-600", children: error }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "submit", disabled: loading, className: "adm-btn adm-btn-primary w-full justify-center", children: [
      loading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin", "aria-hidden": true }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "h-4 w-4", "aria-hidden": true }),
      loading ? "Connexion…" : "Se connecter"
    ] })
  ] }) }) });
}
function ProjectsPanel({
  projects,
  onNew,
  onEdit,
  onPatch,
  onDelete
}) {
  const [q, setQ] = reactExports.useState("");
  const [cat, setCat] = reactExports.useState("tout");
  const [view, setView] = reactExports.useState("all");
  const counts = reactExports.useMemo(() => {
    const c = {};
    for (const p of projects) c[categoryOf(p)] = (c[categoryOf(p)] ?? 0) + 1;
    return c;
  }, [projects]);
  const list = reactExports.useMemo(() => {
    const needle = fold(q.trim());
    return projects.filter((p) => (cat === "tout" || categoryOf(p) === cat) && (view === "all" || view === "published" && p.is_published || view === "draft" && !p.is_published || view === "featured" && p.is_featured) && (!needle || fold(`${p.title} ${p.client ?? ""} ${p.slug} ${p.year ?? ""}`).includes(needle)));
  }, [projects, q, cat, view]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "adm-input-wrap min-w-[14rem] flex-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "h-4 w-4", "aria-hidden": true }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sr-only", children: "Rechercher un projet" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: q, onChange: (e) => setQ(e.target.value), placeholder: "Rechercher un titre, un client, une année…", className: "adm-input pl-9" }),
        q && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setQ(""), className: "adm-input-clear", "aria-label": "Effacer la recherche", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3.5 w-3.5" }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: view, onChange: (e) => setView(e.target.value), className: "adm-input w-auto", "aria-label": "Filtrer par état", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "all", children: "Tous les états" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "published", children: "Publiés" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "draft", children: "Brouillons" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "featured", children: "En vedette" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: onNew, className: "adm-btn adm-btn-primary", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4", "aria-hidden": true }),
        " Nouveau projet"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "-mx-1 flex gap-2 overflow-x-auto px-1 pb-1", role: "group", "aria-label": "Filtrer par catégorie", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "chip", "aria-pressed": cat === "tout", onClick: () => setCat("tout"), children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CategoryIcon, { slug: "tout" }),
        " Tout ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "chip-count", children: projects.length })
      ] }),
      CATEGORIES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "chip whitespace-nowrap", "aria-pressed": cat === c.slug, onClick: () => setCat(c.slug), children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CategoryIcon, { slug: c.slug }),
        " ",
        c.label,
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "chip-count", children: counts[c.slug] ?? 0 })
      ] }, c.slug))
    ] }),
    list.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "adm-card py-14 text-center text-sm text-[var(--ms-ardoise)]", children: projects.length === 0 ? "Aucun projet. Cliquez sur « Nouveau projet » pour en ajouter." : "Aucun projet ne correspond à ces filtres." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "m-0 grid list-none grid-cols-1 gap-2 p-0", children: list.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(ProjectRow, { p, onEdit, onPatch, onDelete }, p.id)) })
  ] });
}
function ProjectRow({
  p,
  onEdit,
  onPatch,
  onDelete
}) {
  const slug = categoryOf(p);
  const cat = categoryMeta(slug);
  const media = mediaOf(p);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: cn("adm-row flex-wrap sm:flex-nowrap", !p.is_published && "adm-row-draft"), children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => onEdit(p), className: "adm-thumb", "aria-label": `Éditer ${p.title}`, children: media ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: media.src, srcSet: media.srcSet, sizes: "64px", alt: "", loading: "lazy", decoding: "async", style: {
      objectPosition: p.cover_position
    } }) : /* @__PURE__ */ jsxRuntimeExports.jsx(CategoryIcon, { slug, className: "h-5 w-5 text-white" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1 basis-[11rem]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => onEdit(p), className: "min-w-0 max-w-full truncate text-left font-semibold hover:text-[var(--ms-royal)]", children: p.title }),
        !p.is_published && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "adm-badge", children: "Brouillon" }),
        p.is_featured && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "adm-badge adm-badge-royal", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "h-3 w-3", "aria-hidden": true }),
          " Vedette"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-0.5 flex min-w-0 items-center gap-1.5 truncate text-xs text-[var(--ms-ardoise)]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CategoryIcon, { slug, className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "truncate", children: [
          cat.label,
          p.year ? ` · ${p.year}` : "",
          p.client ? ` · ${p.client}` : ""
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ml-auto flex shrink-0 items-center gap-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(IconBtn, { label: p.is_published ? "Publié : passer en brouillon" : "Brouillon : publier", active: p.is_published, onClick: () => onPatch(p, {
        is_published: !p.is_published
      }), children: p.is_published ? /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "h-4 w-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { className: "h-4 w-4" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(IconBtn, { label: p.is_featured ? "Retirer de la vedette" : "Mettre en vedette", active: p.is_featured, tone: "star", onClick: () => onPatch(p, {
        is_featured: !p.is_featured
      }), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "h-4 w-4", fill: p.is_featured ? "currentColor" : "none" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: `/portfolio/${p.slug}`, target: "_blank", rel: "noopener noreferrer", className: "adm-icon hidden sm:inline-flex", title: "Voir sur le site", "aria-label": "Voir sur le site", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "h-4 w-4" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(IconBtn, { label: "Éditer", onClick: () => onEdit(p), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "h-4 w-4" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(IconBtn, { label: "Supprimer", tone: "danger", onClick: () => onDelete(p), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-4 w-4" }) })
    ] })
  ] });
}
function IconBtn({
  label,
  onClick,
  children,
  active,
  tone
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick, title: label, "aria-label": label, "aria-pressed": active, className: cn("adm-icon", active && "adm-icon-on", tone === "danger" && "adm-icon-danger", tone === "star" && "adm-icon-star"), children });
}
function MessagesPanel({
  messages,
  onToggleRead,
  onStatus,
  onDelete
}) {
  const [filter, setFilter] = reactExports.useState("all");
  const counts = reactExports.useMemo(() => {
    const c = {};
    for (const m of messages) c[m.status] = (c[m.status] ?? 0) + 1;
    return c;
  }, [messages]);
  const list = filter === "all" ? messages.filter((m) => m.status !== "archived") : messages.filter((m) => m.status === filter);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "-mx-1 flex gap-2 overflow-x-auto px-1 pb-1", role: "group", "aria-label": "Filtrer par statut", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "chip", "aria-pressed": filter === "all", onClick: () => setFilter("all"), children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Inbox, { className: "h-4 w-4", "aria-hidden": true }),
        " Boîte de réception",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "chip-count", children: messages.length - (counts.archived ?? 0) })
      ] }),
      STATUS_KEYS.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "chip whitespace-nowrap", "aria-pressed": filter === s, onClick: () => setFilter(s), children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-2 w-2 rounded-full", style: {
          background: STATUS[s].color
        }, "aria-hidden": true }),
        STATUS[s].label,
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "chip-count", children: counts[s] ?? 0 })
      ] }, s))
    ] }),
    list.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "adm-card py-14 text-center text-sm text-[var(--ms-ardoise)]", children: messages.length === 0 ? "Aucun message pour le moment." : "Aucun message dans cette vue." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "m-0 grid list-none grid-cols-1 gap-3 p-0", children: list.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCard, { m, onToggleRead, onStatus, onDelete }, m.id)) })
  ] });
}
function MessageCard({
  m,
  onToggleRead,
  onStatus,
  onDelete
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
  return /* @__PURE__ */ jsxRuntimeExports.jsx("li", { className: cn("adm-card adm-msg", !m.is_read && "adm-msg-unread", m.status === "archived" && "opacity-70"), children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "adm-avatar", "aria-hidden": true, children: m.name.trim().charAt(0).toUpperCase() || "?" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "m-0 font-sans text-base font-semibold normal-case tracking-normal", children: m.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "adm-status", style: {
          ["--c"]: STATUS[m.status].color
        }, children: STATUS[m.status].label }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("time", { className: "ml-auto text-xs text-[var(--ms-ardoise)]", dateTime: m.created_at, title: new Date(m.created_at).toLocaleString("fr-FR"), children: ago(m.created_at) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[var(--ms-ardoise)]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: `mailto:${m.email}`, className: "inline-flex items-center gap-1.5 hover:text-[var(--ms-royal)]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "h-3.5 w-3.5", "aria-hidden": true }),
          " ",
          m.email
        ] }),
        m.whatsapp && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(WhatsAppIcon, { className: "h-3.5 w-3.5 text-[#16a34a]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: `https://wa.me/${wa}`, target: "_blank", rel: "noopener noreferrer", className: "hover:text-[#16a34a]", children: m.whatsapp }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: copy, className: "adm-mini", title: "Copier le numéro", "aria-label": "Copier le numéro", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "h-3 w-3" }) })
        ] }),
        m.project_type && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { className: "h-3.5 w-3.5", "aria-hidden": true }),
          " ",
          m.project_type
        ] }),
        m.source_page && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { className: "h-3.5 w-3.5", "aria-hidden": true }),
          " ",
          m.source_page
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 whitespace-pre-wrap text-sm leading-relaxed", children: m.message }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex flex-wrap items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: `mailto:${m.email}?subject=${encodeURIComponent("Re: votre message")}`, className: "adm-btn adm-btn-sm adm-btn-primary", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Reply, { className: "h-4 w-4", "aria-hidden": true }),
          " Répondre"
        ] }),
        m.whatsapp && /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: `https://wa.me/${wa}?text=${encodeURIComponent(`Bonjour ${first}, merci pour votre message…`)}`, target: "_blank", rel: "noopener noreferrer", className: "adm-btn adm-btn-sm adm-btn-wa", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(WhatsAppIcon, {}),
          " WhatsApp"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: m.status, onChange: (e) => onStatus(m, e.target.value), className: "adm-input adm-input-sm w-auto", "aria-label": "Statut du message", children: STATUS_KEYS.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: s, children: STATUS[s].label }, s)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-auto flex items-center gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(IconBtn, { label: m.is_read ? "Marquer comme non lu" : "Marquer comme lu", onClick: () => onToggleRead(m), children: m.is_read ? /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "h-4 w-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(MailOpen, { className: "h-4 w-4" }) }),
          m.status !== "archived" && /* @__PURE__ */ jsxRuntimeExports.jsx(IconBtn, { label: "Archiver", onClick: () => onStatus(m, "archived"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Archive, { className: "h-4 w-4" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(IconBtn, { label: "Supprimer", tone: "danger", onClick: () => onDelete(m), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-4 w-4" }) })
        ] })
      ] })
    ] })
  ] }) });
}
function ProjectEditor({
  value,
  saving,
  onChange,
  onSave,
  onCancel
}) {
  const last = reactExports.useRef(null);
  if (value) last.current = value;
  const v = value ?? last.current;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: value !== null, onOpenChange: (o) => !o && onCancel(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogPortal, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogOverlay, { className: "adm-overlay" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogContent, { className: "adm-sheet", onKeyDown: (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        onSave();
      }
    }, children: v && /* @__PURE__ */ jsxRuntimeExports.jsx(EditorBody, { value: v, saving, onChange, onSave }, v.id ?? "new") })
  ] }) });
}
function EditorBody({
  value,
  saving,
  onChange,
  onSave
}) {
  const set = (patch) => onChange({
    ...value,
    ...patch
  });
  const isNew = !value.id;
  const current = categoryOf(value);
  const slugHint = value.slug || slugify(value.title || "");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-4 border-b border-[var(--ms-trait)] px-6 py-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "eyebrow text-[var(--ms-royal)]", children: isNew ? "Nouveau projet" : "Éditer le projet" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "mt-1 truncate font-sans text-xl font-semibold normal-case tracking-normal", children: value.title || "Sans titre" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogDescription, { className: "sr-only", children: "Formulaire du projet. Ctrl+S pour enregistrer." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogClose, { className: "adm-icon", "aria-label": "Fermer", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-8 overflow-y-auto px-6 py-6", style: {
      overscrollBehavior: "contain"
    }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Section, { title: "Essentiel", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Titre *", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { autoFocus: isNew, required: true, value: value.title, onChange: (e) => set({
          title: e.target.value
        }), className: "adm-input" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Adresse de la fiche", hint: "Laisser vide pour la générer depuis le titre.", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "adm-input-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "pointer-events-none absolute left-3 text-xs text-[var(--ms-ardoise)]", children: "/portfolio/" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: value.slug, onChange: (e) => set({
            slug: e.target.value
          }), placeholder: slugify(value.title || "") || "mon-projet", className: "adm-input pl-[5.4rem] font-mono text-[0.85rem]" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Catégorie *", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 gap-2 sm:grid-cols-2", children: CATEGORIES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", "aria-pressed": current === c.slug, onClick: () => set({
          category: c.slug
        }), className: "adm-choice", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CategoryIcon, { slug: c.slug }),
          c.label,
          current === c.slug && /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "ml-auto h-4 w-4", "aria-hidden": true })
        ] }, c.slug)) }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Section, { title: "Images", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Couverture", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CoverUploader, { value: value.cover_image ?? "", onChange: (url) => set({
          cover_image: url
        }), slugHint }) }),
        value.cover_image && /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Cadrage de la couverture", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CoverPositionEditor, { src: value.cover_image, value: value.cover_position || "50% 50%", onChange: (pos) => set({
          cover_position: pos
        }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Galerie", children: /* @__PURE__ */ jsxRuntimeExports.jsx(GalleryUploader, { value: value.gallery_images || [], onChange: (urls) => set({
          gallery_images: urls
        }), slugHint }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Section, { title: "Détails", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Description", children: /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { rows: 4, value: value.description ?? "", onChange: (e) => set({
          description: e.target.value
        }), className: "adm-input min-h-[7rem]" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 gap-4 sm:grid-cols-[1fr_8rem]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Client", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: value.client ?? "", onChange: (e) => set({
            client: e.target.value
          }), className: "adm-input" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Année", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", inputMode: "numeric", value: value.year ?? "", onChange: (e) => set({
            year: e.target.value ? Number(e.target.value) : null
          }), className: "adm-input" }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ToolsField, { tools: value.tools || [], onChange: (tools) => set({
          tools
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ListField, { label: "Tags", hint: "Séparés par des virgules.", values: value.tags || [], onChange: (tags) => set({
          tags
        }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Section, { title: "Publication", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-2 sm:grid-cols-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Toggle, { checked: value.is_published, onChange: (b) => set({
            is_published: b
          }), icon: value.is_published ? /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "h-4 w-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { className: "h-4 w-4" }), label: "Publié", hint: "Visible dans l'archive" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Toggle, { checked: value.is_featured, onChange: (b) => set({
            is_featured: b
          }), icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "h-4 w-4" }), label: "En vedette", hint: "Proposé sur l'accueil" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Ordre de tri", hint: "Les plus petits nombres passent en premier.", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", value: value.sort_order ?? 0, onChange: (e) => set({
          sort_order: Number(e.target.value)
        }), className: "adm-input w-32" }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3 border-t border-[var(--ms-trait)] bg-white px-6 py-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden text-xs text-[var(--ms-ardoise)] sm:block", children: "Ctrl + S pour enregistrer" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ml-auto flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogClose, { className: "adm-btn", children: "Annuler" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: onSave, disabled: !value.title.trim() || saving, className: "adm-btn adm-btn-primary", children: [
          saving ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin", "aria-hidden": true }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-4 w-4", "aria-hidden": true }),
          saving ? "Enregistrement…" : "Enregistrer"
        ] })
      ] })
    ] })
  ] });
}
function Section({
  title,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "adm-section-title", children: title }),
    children
  ] });
}
function Field({
  label,
  hint,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "adm-label", children: label }),
    children,
    hint && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-[var(--ms-ardoise)]", children: hint })
  ] });
}
function Toggle({
  checked,
  onChange,
  icon,
  label,
  hint
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", role: "switch", "aria-checked": checked, onClick: () => onChange(!checked), className: "adm-toggle", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "adm-toggle-icon", "aria-hidden": true, children: icon }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "min-w-0 flex-1 text-left", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block text-sm font-semibold", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block text-xs text-[var(--ms-ardoise)]", children: hint })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "adm-switch", "aria-hidden": true })
  ] });
}
function ListField({
  label,
  hint,
  values,
  onChange
}) {
  const [text, setText] = reactExports.useState(values.join(", "));
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label, hint, children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: text, onChange: (e) => {
    setText(e.target.value);
    onChange(e.target.value.split(",").map((s) => s.trim()).filter(Boolean));
  }, className: "adm-input" }) });
}
function ToolsField({
  tools,
  onChange
}) {
  const presetLabels = TOOL_PRESETS.map((p) => toolOf(p).label);
  const isPreset = (t) => presetLabels.includes(toolOf(t).label);
  const [text, setText] = reactExports.useState(tools.filter((t) => !isPreset(t)).join(", "));
  const chosen = new Set(tools.filter(isPreset).map((t) => toolOf(t).label));
  const parse = (s) => s.split(",").map((x) => x.trim()).filter(Boolean);
  const toggle = (preset) => {
    const label = toolOf(preset).label;
    const next = chosen.has(label) ? tools.filter((t) => toolOf(t).label !== label) : [...tools, preset];
    onChange(next);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Field, { label: "Outils", hint: "Cliquez sur les outils utilisés ; ajoutez les autres séparés par des virgules.", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: TOOL_PRESETS.map((t) => {
      const on = chosen.has(toolOf(t).label);
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", "aria-pressed": on, onClick: () => toggle(t), className: "adm-tool", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ToolIcon, { name: t }),
        toolOf(t).label,
        on && /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-3.5 w-3.5", "aria-hidden": true })
      ] }, t);
    }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: text, onChange: (e) => {
      setText(e.target.value);
      onChange([...tools.filter(isPreset), ...parse(e.target.value)]);
    }, placeholder: "Autres outils : Figma, Illustrator…", className: "adm-input mt-2" })
  ] });
}
function CoverPositionEditor({
  src,
  value,
  onChange
}) {
  const parsed = (() => {
    const [x, y] = (value || "50% 50%").split(" ").map((s) => parseFloat(s));
    return {
      x: isNaN(x) ? 50 : x,
      y: isNaN(y) ? 50 : y
    };
  })();
  const dragging = reactExports.useRef(false);
  const update = (x, y) => onChange(`${Math.round(x)}% ${Math.round(y)}%`);
  const fromPointer = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width * 100;
    const y = (e.clientY - r.top) / r.height * 100;
    update(Math.max(0, Math.min(100, x)), Math.max(0, Math.min(100, y)));
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-full cursor-crosshair touch-none overflow-hidden rounded-lg border border-[var(--ms-trait)]", style: {
      aspectRatio: "16 / 9"
    }, onPointerDown: (e) => {
      dragging.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      fromPointer(e);
    }, onPointerMove: (e) => dragging.current && fromPointer(e), onPointerUp: () => dragging.current = false, onPointerCancel: () => dragging.current = false, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src, alt: "Aperçu du cadrage", draggable: false, className: "absolute inset-0 h-full w-full select-none object-cover", style: {
        objectPosition: `${parsed.x}% ${parsed.y}%`
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none absolute -ml-2 -mt-2 h-4 w-4 rounded-full border-2 border-white shadow-lg", style: {
        left: `${parsed.x}%`,
        top: `${parsed.y}%`,
        background: "var(--ms-royal)"
      } })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3 text-xs", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "adm-label", children: [
          "Horizontal · ",
          Math.round(parsed.x),
          "%"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "range", min: 0, max: 100, value: parsed.x, onChange: (e) => update(Number(e.target.value), parsed.y), className: "w-full accent-[var(--ms-royal)]" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "adm-label", children: [
          "Vertical · ",
          Math.round(parsed.y),
          "%"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "range", min: 0, max: 100, value: parsed.y, onChange: (e) => update(parsed.x, Number(e.target.value)), className: "w-full accent-[var(--ms-royal)]" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-[var(--ms-ardoise)]", children: "Cliquez ou faites glisser sur l'image pour choisir la zone visible." })
  ] });
}
export {
  AdminPage as component
};

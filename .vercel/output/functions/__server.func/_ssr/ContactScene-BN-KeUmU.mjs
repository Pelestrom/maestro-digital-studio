import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { u as useServerFn, c as createSsrRpc } from "./createSsrRpc-BKlk6Tuq.mjs";
import { b as createServerFn } from "./server-mj7_r2Hk.mjs";
import { u as useScene, M as MailIcon, W as WhatsAppIcon, P as Pixels, N as NotchMark, c as cn, i as CATEGORIES } from "./router-732psu8j.mjs";
import { C as CONTACT } from "./contact-info-Dx9-bdZ9.mjs";
import { g as gsapWithCSS } from "../_libs/gsap.mjs";
import { o as objectType, s as stringType } from "../_libs/zod.mjs";
const ContactSchema = objectType({
  name: stringType().trim().min(2, "Indiquez votre nom.").max(120, "Nom trop long (120 caractères maximum)."),
  email: stringType().trim().email("Indiquez une adresse e-mail valide, par exemple nom@domaine.com.").max(255),
  projectType: stringType().trim().min(1).max(80),
  message: stringType().trim().min(10, "Décrivez votre projet en quelques mots (10 caractères minimum).").max(4e3, "Message trop long (4 000 caractères maximum)."),
  whatsapp: stringType().trim().regex(/^\+[1-9]\d{7,14}$/, "Indiquez un numéro WhatsApp valide pour le pays choisi.").max(20),
  countryCode: stringType().trim().min(2).max(3),
  sourcePage: stringType().trim().max(200).optional()
});
const submitContact = createServerFn({
  method: "POST"
}).validator((input) => ContactSchema.parse(input)).handler(createSsrRpc("1ac20e83585a55e943670fa4670b07889b610801a7a21f28dc367c19f92e50fd"));
const COUNTRIES = [
  { code: "MA", name: "Maroc", dial: "+212", flag: "🇲🇦" },
  { code: "FR", name: "France", dial: "+33", flag: "🇫🇷" },
  { code: "CI", name: "Côte d'Ivoire", dial: "+225", flag: "🇨🇮" },
  { code: "SN", name: "Sénégal", dial: "+221", flag: "🇸🇳" },
  { code: "CM", name: "Cameroun", dial: "+237", flag: "🇨🇲" },
  { code: "BJ", name: "Bénin", dial: "+229", flag: "🇧🇯" },
  { code: "TG", name: "Togo", dial: "+228", flag: "🇹🇬" },
  { code: "BF", name: "Burkina Faso", dial: "+226", flag: "🇧🇫" },
  { code: "ML", name: "Mali", dial: "+223", flag: "🇲🇱" },
  { code: "GN", name: "Guinée", dial: "+224", flag: "🇬🇳" },
  { code: "GA", name: "Gabon", dial: "+241", flag: "🇬🇦" },
  { code: "CG", name: "Congo", dial: "+242", flag: "🇨🇬" },
  { code: "CD", name: "RD Congo", dial: "+243", flag: "🇨🇩" },
  { code: "DZ", name: "Algérie", dial: "+213", flag: "🇩🇿" },
  { code: "TN", name: "Tunisie", dial: "+216", flag: "🇹🇳" },
  { code: "EG", name: "Égypte", dial: "+20", flag: "🇪🇬" },
  { code: "BE", name: "Belgique", dial: "+32", flag: "🇧🇪" },
  { code: "CH", name: "Suisse", dial: "+41", flag: "🇨🇭" },
  { code: "LU", name: "Luxembourg", dial: "+352", flag: "🇱🇺" },
  { code: "CA", name: "Canada", dial: "+1", flag: "🇨🇦" },
  { code: "US", name: "États-Unis", dial: "+1", flag: "🇺🇸" },
  { code: "GB", name: "Royaume-Uni", dial: "+44", flag: "🇬🇧" },
  { code: "ES", name: "Espagne", dial: "+34", flag: "🇪🇸" },
  { code: "PT", name: "Portugal", dial: "+351", flag: "🇵🇹" },
  { code: "IT", name: "Italie", dial: "+39", flag: "🇮🇹" },
  { code: "DE", name: "Allemagne", dial: "+49", flag: "🇩🇪" },
  { code: "NL", name: "Pays-Bas", dial: "+31", flag: "🇳🇱" },
  { code: "AE", name: "Émirats arabes unis", dial: "+971", flag: "🇦🇪" },
  { code: "SA", name: "Arabie saoudite", dial: "+966", flag: "🇸🇦" },
  { code: "QA", name: "Qatar", dial: "+974", flag: "🇶🇦" },
  { code: "TR", name: "Turquie", dial: "+90", flag: "🇹🇷" },
  { code: "BR", name: "Brésil", dial: "+55", flag: "🇧🇷" },
  { code: "MX", name: "Mexique", dial: "+52", flag: "🇲🇽" },
  { code: "AR", name: "Argentine", dial: "+54", flag: "🇦🇷" },
  { code: "ZA", name: "Afrique du Sud", dial: "+27", flag: "🇿🇦" },
  { code: "NG", name: "Nigéria", dial: "+234", flag: "🇳🇬" },
  { code: "KE", name: "Kenya", dial: "+254", flag: "🇰🇪" },
  { code: "CN", name: "Chine", dial: "+86", flag: "🇨🇳" },
  { code: "JP", name: "Japon", dial: "+81", flag: "🇯🇵" },
  { code: "IN", name: "Inde", dial: "+91", flag: "🇮🇳" },
  { code: "AU", name: "Australie", dial: "+61", flag: "🇦🇺" }
];
const DEFAULT_COUNTRY = COUNTRIES[0];
function findCountryByCode(code) {
  if (!code) return DEFAULT_COUNTRY;
  return COUNTRIES.find((c) => c.code === code) ?? DEFAULT_COUNTRY;
}
function toE164(dial, local) {
  const digits = local.replace(/\D/g, "").replace(/^0+/, "");
  return `${dial}${digits}`;
}
function PhoneInput({ countryCode, localNumber, onChange, id, invalid, describedBy }) {
  const country = findCountryByCode(countryCode) ?? DEFAULT_COUNTRY;
  const [open, setOpen] = reactExports.useState(false);
  const [query, setQuery] = reactExports.useState("");
  const ref = reactExports.useRef(null);
  reactExports.useEffect(() => {
    const onDoc = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);
  const filtered = reactExports.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COUNTRIES;
    return COUNTRIES.filter(
      (c) => c.name.toLowerCase().includes(q) || c.dial.includes(q) || c.code.toLowerCase().includes(q)
    );
  }, [query]);
  function select(c) {
    onChange({ countryCode: c.code, localNumber });
    setOpen(false);
    setQuery("");
  }
  function onNumber(e) {
    const cleaned = e.target.value.replace(/[^\d\s]/g, "");
    onChange({ countryCode, localNumber: cleaned });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", ref, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-stretch rounded-xl bg-white text-[var(--ms-nuit)] transition-shadow focus-within:shadow-[inset_0_0_0_2px_var(--ms-nuit),0_0_0_3px_var(--ms-jaune)]",
        style: invalid ? { boxShadow: "inset 0 0 0 2px #c2261d" } : void 0,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => setOpen((o) => !o),
              className: "flex min-h-[3.25rem] items-center gap-2 pl-4 pr-3 text-base shrink-0 border-r border-[var(--ms-trait)]",
              "aria-label": `Indicatif du pays : ${country.name} ${country.dial}. Changer`,
              "aria-expanded": open,
              "aria-haspopup": "listbox",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl leading-none", "aria-hidden": true, children: country.flag }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm tabular-nums text-[var(--ms-ardoise)]", children: country.dial }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { width: "10", height: "6", viewBox: "0 0 10 6", fill: "none", className: "text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M1 1l4 4 4-4", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round" }) })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              id,
              type: "tel",
              inputMode: "tel",
              value: localNumber,
              onChange: onNumber,
              placeholder: "612 345 678",
              autoComplete: "tel-national",
              "aria-invalid": invalid || void 0,
              "aria-describedby": describedBy,
              className: "min-w-0 flex-1 bg-transparent px-4 py-3 text-base focus:outline-none placeholder:text-[#7b7f92]"
            }
          )
        ]
      }
    ),
    open && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "absolute z-50 mt-2 w-full max-w-sm rounded-xl border bg-white text-[var(--ms-nuit)] shadow-xl overflow-hidden",
        style: { borderColor: "var(--color-border)" },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-2 border-b", style: { borderColor: "var(--color-border)" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              autoFocus: true,
              "aria-label": "Rechercher un pays",
              onKeyDown: (e) => {
                if (e.key === "Escape") setOpen(false);
              },
              value: query,
              onChange: (e) => setQuery(e.target.value),
              placeholder: "Rechercher un pays…",
              className: "w-full rounded-md px-3 py-2 text-sm bg-transparent focus:outline-none border",
              style: { borderColor: "var(--color-border)" }
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "max-h-64 overflow-y-auto", role: "listbox", "aria-label": "Pays", "data-lenis-prevent": true, children: [
            filtered.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                role: "option",
                "aria-selected": c.code === country.code,
                onClick: () => select(c),
                className: `w-full flex items-center gap-3 px-3 py-2 text-sm hover:bg-muted text-left ${c.code === country.code ? "bg-muted" : ""}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg", children: c.flag }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 truncate", children: c.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs text-muted-foreground", children: c.dial })
                ]
              }
            ) }, c.code)),
            filtered.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("li", { className: "px-3 py-4 text-sm text-muted-foreground text-center", children: "Aucun pays trouvé." })
          ] })
        ]
      }
    )
  ] });
}
const PROJECT_TYPES = [...CATEGORIES.map((c) => c.label), "Autre"];
const EMPTY = {
  name: "",
  email: "",
  projectType: "",
  message: "",
  countryCode: DEFAULT_COUNTRY.code,
  localNumber: ""
};
function ContactScene({ from = "nuit", headingLevel = 2 }) {
  const root = reactExports.useRef(null);
  const send = useServerFn(submitContact);
  const [form, setForm] = reactExports.useState(EMPTY);
  const [errors, setErrors] = reactExports.useState({});
  const [state, setState] = reactExports.useState("idle");
  const [errorMsg, setErrorMsg] = reactExports.useState("");
  const uid = reactExports.useId();
  const H = headingLevel === 1 ? "h1" : "h2";
  const id = (k) => `${uid}-${k}`;
  useScene(root, ({ desktop, mobile }, el) => {
    if (!desktop && !mobile) return;
    const surface = el.querySelector("[data-contact-surface]");
    gsapWithCSS.fromTo(
      surface,
      { clipPath: desktop ? "inset(18% 20% 22% 20%)" : "inset(6% 5% 0% 5%)" },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        ease: "power2.inOut",
        scrollTrigger: { trigger: el, start: "top bottom", end: desktop ? "top 10%" : "top 40%", scrub: 0.6 }
      }
    );
    gsapWithCSS.from(el.querySelectorAll("[data-contact-intro] > *"), {
      opacity: 0,
      y: 32,
      stagger: 0.07,
      duration: 0.7,
      scrollTrigger: { trigger: el, start: "top 35%" }
    });
  });
  const set = (k, v) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => ({ ...e, [k]: void 0 }));
  };
  const onSubmit = async (e) => {
    e.preventDefault();
    const country = findCountryByCode(form.countryCode);
    const payload = {
      name: form.name,
      email: form.email,
      projectType: form.projectType || "Non précisé",
      message: form.message,
      whatsapp: toE164(country.dial, form.localNumber),
      countryCode: form.countryCode,
      sourcePage: typeof window !== "undefined" ? window.location.pathname : void 0
    };
    const parsed = ContactSchema.safeParse(payload);
    const fieldErrors = {};
    if (!form.projectType) fieldErrors.projectType = "Choisissez un type de projet.";
    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        const k = issue.path[0];
        const key = k === "whatsapp" ? "localNumber" : k;
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      }
    }
    if (Object.keys(fieldErrors).length || !parsed.success) {
      setErrors(fieldErrors);
      const first = ["name", "email", "localNumber", "projectType", "message"].find((k) => fieldErrors[k]);
      if (first) document.getElementById(id(first))?.focus();
      return;
    }
    setState("loading");
    setErrorMsg("");
    try {
      await send({ data: parsed.data });
      setState("success");
      setForm(EMPTY);
    } catch (err2) {
      console.error(err2);
      setState("error");
      const msg = err2 instanceof Error ? err2.message : "";
      setErrorMsg(
        msg && !/fetch|network|internal/i.test(msg) ? msg : "L'envoi n'a pas abouti. Vos informations sont conservées : réessayez, ou écrivez directement par e-mail."
      );
    }
  };
  const err = (k) => errors[k] ? /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { id: id(`${k}-err`), className: "mt-2 inline-flex items-center gap-2 rounded-md bg-white px-2.5 py-1 text-sm font-medium text-[#a3130c]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, children: "!" }),
    " ",
    errors[k]
  ] }) : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "section",
    {
      ref: root,
      id: "contact",
      "data-surface": from,
      className: cn(from === "nuit" ? "bg-[var(--ms-nuit)]" : "bg-[var(--ms-papier)]"),
      "aria-labelledby": id("title"),
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-contact-surface": true, "data-surface": "royal", className: "bg-[var(--ms-royal)] text-white", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container-x grid-12 gap-y-14 pt-[calc(var(--header-h)+4rem)] pb-24 lg:pb-32", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-contact-intro": true, className: "col-span-12 lg:col-span-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "eyebrow text-white/80", children: "Contact" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(H, { id: id("title"), className: "t-hero mt-5", style: { fontSize: "clamp(3rem, 6.4vw, 6.25rem)" }, children: "Donnons forme à votre prochain projet." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 max-w-md text-white/90", children: "Décrivez votre besoin en quelques lignes : type de support, public, échéance. Vous recevez une réponse par e-mail ou sur WhatsApp." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "mt-10 space-y-4 text-white", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "contact-line", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "contact-ico", "aria-hidden": true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(MailIcon, { className: "h-[1.15rem] w-[1.15rem]" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "eyebrow block text-white/70", children: "E-mail" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: `mailto:${CONTACT.email}`, className: "story-link mt-1 break-all text-lg", children: CONTACT.email })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "contact-line", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "contact-ico", "aria-hidden": true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(WhatsAppIcon, { className: "h-[1.15rem] w-[1.15rem]" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "eyebrow block text-white/70", children: "WhatsApp" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: CONTACT.whatsappUrl, target: "_blank", rel: "noopener noreferrer", className: "story-link mt-1 text-lg", children: CONTACT.whatsappDisplay })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Pixels, { size: 14, className: "mt-12" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "col-span-12 lg:col-span-6 lg:col-start-7", children: state === "success" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative bg-white p-8 text-[var(--ms-nuit)] sm:p-12", role: "status", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(NotchMark, { n: 26 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "eyebrow text-[var(--ms-royal)]", children: "Message envoyé" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "t-h3 mt-4", children: "Merci, votre demande est bien reçue." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-[var(--ms-ardoise)]", children: "Le studio vous répond par e-mail ou sur WhatsApp, aux coordonnées que vous avez indiquées." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setState("idle"), className: "btn btn-sm mt-8", children: "Envoyer un autre message" })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit, noValidate: true, className: "grid gap-6", "aria-describedby": state === "error" ? id("form-err") : void 0, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 sm:grid-cols-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: id("name"), className: "mb-2 block font-medium", children: "Nom complet" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  id: id("name"),
                  className: "field-input",
                  autoComplete: "name",
                  value: form.name,
                  onChange: (e) => set("name", e.target.value),
                  "aria-invalid": !!errors.name || void 0,
                  "aria-describedby": errors.name ? id("name-err") : void 0
                }
              ),
              err("name")
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: id("email"), className: "mb-2 block font-medium", children: "E-mail" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  id: id("email"),
                  type: "email",
                  className: "field-input",
                  autoComplete: "email",
                  value: form.email,
                  onChange: (e) => set("email", e.target.value),
                  "aria-invalid": !!errors.email || void 0,
                  "aria-describedby": errors.email ? id("email-err") : void 0
                }
              ),
              err("email")
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: id("localNumber"), className: "mb-2 block font-medium", children: "Numéro WhatsApp" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              PhoneInput,
              {
                id: id("localNumber"),
                countryCode: form.countryCode,
                localNumber: form.localNumber,
                invalid: !!errors.localNumber,
                describedBy: errors.localNumber ? id("localNumber-err") : void 0,
                onChange: ({ countryCode, localNumber }) => {
                  setForm((f) => ({ ...f, countryCode, localNumber }));
                  setErrors((e) => ({ ...e, localNumber: void 0 }));
                }
              }
            ),
            err("localNumber")
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("fieldset", { className: "m-0 border-0 p-0", "aria-describedby": errors.projectType ? id("projectType-err") : void 0, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("legend", { className: "mb-3 font-medium", children: "Type de projet" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", id: id("projectType"), tabIndex: -1, children: PROJECT_TYPES.map((t) => {
              const on = form.projectType === t;
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "label",
                {
                  className: cn(
                    "cursor-pointer rounded-full px-4 py-2.5 text-[0.95rem] font-medium transition-colors focus-within:outline focus-within:outline-3 focus-within:outline-[var(--ms-jaune)] focus-within:outline-offset-2",
                    on ? "bg-white text-[var(--ms-nuit)]" : "bg-white/10 text-white shadow-[inset_0_0_0_1.5px_rgba(255,255,255,0.55)] hover:bg-white/20"
                  ),
                  style: { transitionDuration: "var(--d-micro)" },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "input",
                      {
                        type: "radio",
                        name: id("type"),
                        value: t,
                        checked: on,
                        onChange: () => set("projectType", t),
                        className: "sr-only"
                      }
                    ),
                    on && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, className: "mr-2 inline-block h-2 w-2 bg-[var(--ms-jaune)] align-middle" }),
                    t
                  ]
                },
                t
              );
            }) }),
            err("projectType")
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: id("message"), className: "mb-2 block font-medium", children: "Votre projet" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "textarea",
              {
                id: id("message"),
                rows: 6,
                className: "field-input min-h-[10rem] resize-y",
                placeholder: "Le support, le public visé, l'échéance…",
                value: form.message,
                onChange: (e) => set("message", e.target.value),
                "aria-invalid": !!errors.message || void 0,
                "aria-describedby": errors.message ? id("message-err") : void 0
              }
            ),
            err("message")
          ] }),
          state === "error" && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { id: id("form-err"), role: "alert", className: "rounded-xl bg-white p-4 font-medium text-[#a3130c]", children: errorMsg }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "submit", className: "btn btn-light", disabled: state === "loading", "aria-busy": state === "loading", children: [
              state === "loading" ? "Envoi en cours…" : "Envoyer le message",
              state !== "loading" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "btn-arrow", "aria-hidden": true, children: "→" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-white/75", children: "Tous les champs sont requis." })
          ] })
        ] }) })
      ] }) })
    }
  );
}
export {
  ContactScene as C
};

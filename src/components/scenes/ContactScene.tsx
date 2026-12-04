import { useId, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { submitContact, ContactSchema, type ContactInput } from "@/lib/contact.functions";
import { CATEGORIES } from "@/lib/studio";
import { CONTACT } from "@/lib/contact-info";
import { PhoneInput } from "@/components/ui/PhoneInput";
import { DEFAULT_COUNTRY, findCountryByCode, toE164 } from "@/lib/countries";
import { NotchMark, Pixels } from "@/components/brand/Brand";
import { MailIcon, WhatsAppIcon } from "@/components/brand/Icons";
import { gsap, useScene } from "@/lib/motion";
import { cn } from "@/lib/utils";

const PROJECT_TYPES = [...CATEGORIES.map((c) => c.label), "Autre"];

type LocalForm = {
  name: string;
  email: string;
  projectType: string;
  message: string;
  countryCode: string;
  localNumber: string;
};
type FieldKey = "name" | "email" | "projectType" | "message" | "localNumber";
type State = "idle" | "loading" | "success" | "error";

const EMPTY: LocalForm = {
  name: "",
  email: "",
  projectType: "",
  message: "",
  countryCode: DEFAULT_COUNTRY.code,
  localNumber: "",
};

/**
 * Final scene: a royal surface opens from a frame until it fills the screen,
 * then the form stays still. Entries are kept when sending fails; the success
 * message only appears after the server has answered.
 */
export function ContactScene({ from = "nuit", headingLevel = 2 }: { from?: "nuit" | "papier"; headingLevel?: 1 | 2 }) {
  const root = useRef<HTMLElement>(null);
  const send = useServerFn(submitContact);
  const [form, setForm] = useState<LocalForm>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<FieldKey, string>>>({});
  const [state, setState] = useState<State>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const uid = useId();
  const H = headingLevel === 1 ? "h1" : "h2";
  const id = (k: string) => `${uid}-${k}`;

  useScene(root, ({ desktop, mobile }, el) => {
    if (!desktop && !mobile) return;
    const surface = el.querySelector<HTMLElement>("[data-contact-surface]")!;
    gsap.fromTo(
      surface,
      { clipPath: desktop ? "inset(18% 20% 22% 20%)" : "inset(6% 5% 0% 5%)" },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        ease: "power2.inOut",
        scrollTrigger: { trigger: el, start: "top bottom", end: desktop ? "top 10%" : "top 40%", scrub: 0.6 },
      },
    );
    gsap.from(el.querySelectorAll("[data-contact-intro] > *"), {
      opacity: 0,
      y: 32,
      stagger: 0.07,
      duration: 0.7,
      scrollTrigger: { trigger: el, start: "top 35%" },
    });
  });

  const set = <K extends keyof LocalForm>(k: K, v: LocalForm[K]) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const country = findCountryByCode(form.countryCode);
    const payload: ContactInput = {
      name: form.name,
      email: form.email,
      projectType: form.projectType || "Non précisé",
      message: form.message,
      whatsapp: toE164(country.dial, form.localNumber),
      countryCode: form.countryCode,
      sourcePage: typeof window !== "undefined" ? window.location.pathname : undefined,
    };
    const parsed = ContactSchema.safeParse(payload);
    const fieldErrors: Partial<Record<FieldKey, string>> = {};
    if (!form.projectType) fieldErrors.projectType = "Choisissez un type de projet.";
    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        const k = issue.path[0] as string;
        const key = (k === "whatsapp" ? "localNumber" : k) as FieldKey;
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      }
    }
    if (Object.keys(fieldErrors).length || !parsed.success) {
      setErrors(fieldErrors);
      const first = (["name", "email", "localNumber", "projectType", "message"] as FieldKey[]).find((k) => fieldErrors[k]);
      if (first) document.getElementById(id(first))?.focus();
      return;
    }
    setState("loading");
    setErrorMsg("");
    try {
      await send({ data: parsed.data });
      setState("success");
      setForm(EMPTY);
    } catch (err: unknown) {
      console.error(err);
      setState("error");
      const msg = err instanceof Error ? err.message : "";
      setErrorMsg(
        msg && !/fetch|network|internal/i.test(msg)
          ? msg
           : "L'envoi n'a pas abouti. Vos informations sont conservées : réessayez, ou écrivez directement par e-mail.",
      );
    }
  };

  const err = (k: FieldKey) =>
    errors[k] ? (
      <p id={id(`${k}-err`)} className="mt-2 inline-flex items-center gap-2 rounded-md bg-white px-2.5 py-1 text-sm font-medium text-[#a3130c]">
        <span aria-hidden>!</span> {errors[k]}
      </p>
    ) : null;

  return (
    <section
      ref={root}
      id="contact"
      data-surface={from}
      className={cn(from === "nuit" ? "bg-[var(--ms-nuit)]" : "bg-[var(--ms-papier)]")}
      aria-labelledby={id("title")}
    >
      <div data-contact-surface data-surface="royal" className="bg-[var(--ms-royal)] text-white">
        <div className="container-x grid-12 gap-y-14 pt-[calc(var(--header-h)+4rem)] pb-24 lg:pb-32">
          <div data-contact-intro className="col-span-12 lg:col-span-5">
            <p className="eyebrow text-white/80">Contact</p>
            <H id={id("title")} className="t-hero mt-5" style={{ fontSize: "clamp(3rem, 6.4vw, 6.25rem)" }}>
              Donnons forme à votre prochain projet.
            </H>
            <p className="mt-6 max-w-md text-white/90">
              Décrivez votre besoin en quelques lignes&nbsp;: type de support, public, échéance. Vous recevez une réponse
              par e-mail ou sur WhatsApp.
            </p>
            <ul className="mt-10 space-y-4 text-white">
              <li className="contact-line">
                <span className="contact-ico" aria-hidden><MailIcon className="h-[1.15rem] w-[1.15rem]" /></span>
                <span className="min-w-0">
                  <span className="eyebrow block text-white/70">E-mail</span>
                  <a href={`mailto:${CONTACT.email}`} className="story-link mt-1 break-all text-lg">{CONTACT.email}</a>
                </span>
              </li>
              <li className="contact-line">
                <span className="contact-ico" aria-hidden><WhatsAppIcon className="h-[1.15rem] w-[1.15rem]" /></span>
                <span className="min-w-0">
                  <span className="eyebrow block text-white/70">WhatsApp</span>
                  <a href={CONTACT.whatsappUrl} target="_blank" rel="noopener noreferrer" className="story-link mt-1 text-lg">
                    {CONTACT.whatsappDisplay}
                  </a>
                </span>
              </li>
            </ul>
            <Pixels size={14} className="mt-12" />
          </div>

          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            {state === "success" ? (
              <div className="relative bg-white p-8 text-[var(--ms-nuit)] sm:p-12" role="status">
                <NotchMark n={26} />
                <p className="eyebrow text-[var(--ms-royal)]">Message envoyé</p>
                <p className="t-h3 mt-4">Merci, votre demande est bien reçue.</p>
                <p className="mt-4 text-[var(--ms-ardoise)]">
                  Le studio vous répond par e-mail ou sur WhatsApp, aux coordonnées que vous avez indiquées.
                </p>
                <button type="button" onClick={() => setState("idle")} className="btn btn-sm mt-8">
                  Envoyer un autre message
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="grid gap-6" aria-describedby={state === "error" ? id("form-err") : undefined}>
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor={id("name")} className="mb-2 block font-medium">Nom complet</label>
                    <input
                      id={id("name")}
                      className="field-input"
                      autoComplete="name"
                      value={form.name}
                      onChange={(e) => set("name", e.target.value)}
                      aria-invalid={!!errors.name || undefined}
                      aria-describedby={errors.name ? id("name-err") : undefined}
                    />
                    {err("name")}
                  </div>
                  <div>
                    <label htmlFor={id("email")} className="mb-2 block font-medium">E-mail</label>
                    <input
                      id={id("email")}
                      type="email"
                      className="field-input"
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) => set("email", e.target.value)}
                      aria-invalid={!!errors.email || undefined}
                      aria-describedby={errors.email ? id("email-err") : undefined}
                    />
                    {err("email")}
                  </div>
                </div>

                <div>
                  <label htmlFor={id("localNumber")} className="mb-2 block font-medium">Numéro WhatsApp</label>
                  <PhoneInput
                    id={id("localNumber")}
                    countryCode={form.countryCode}
                    localNumber={form.localNumber}
                    invalid={!!errors.localNumber}
                    describedBy={errors.localNumber ? id("localNumber-err") : undefined}
                    onChange={({ countryCode, localNumber }) => {
                      setForm((f) => ({ ...f, countryCode, localNumber }));
                      setErrors((e) => ({ ...e, localNumber: undefined }));
                    }}
                  />
                  {err("localNumber")}
                </div>

                <fieldset className="m-0 border-0 p-0" aria-describedby={errors.projectType ? id("projectType-err") : undefined}>
                  <legend className="mb-3 font-medium">Type de projet</legend>
                  <div className="flex flex-wrap gap-2" id={id("projectType")} tabIndex={-1}>
                    {PROJECT_TYPES.map((t) => {
                      const on = form.projectType === t;
                      return (
                        <label
                          key={t}
                          className={cn(
                            "cursor-pointer rounded-full px-4 py-2.5 text-[0.95rem] font-medium transition-colors focus-within:outline focus-within:outline-3 focus-within:outline-[var(--ms-jaune)] focus-within:outline-offset-2",
                            on ? "bg-white text-[var(--ms-nuit)]" : "bg-white/10 text-white shadow-[inset_0_0_0_1.5px_rgba(255,255,255,0.55)] hover:bg-white/20",
                          )}
                          style={{ transitionDuration: "var(--d-micro)" }}
                        >
                          <input
                            type="radio"
                            name={id("type")}
                            value={t}
                            checked={on}
                            onChange={() => set("projectType", t)}
                            className="sr-only"
                          />
                          {on && <span aria-hidden className="mr-2 inline-block h-2 w-2 bg-[var(--ms-jaune)] align-middle" />}
                          {t}
                        </label>
                      );
                    })}
                  </div>
                  {err("projectType")}
                </fieldset>

                <div>
                  <label htmlFor={id("message")} className="mb-2 block font-medium">Votre projet</label>
                  <textarea
                    id={id("message")}
                    rows={6}
                    className="field-input min-h-[10rem] resize-y"
                    placeholder="Le support, le public visé, l'échéance…"
                    value={form.message}
                    onChange={(e) => set("message", e.target.value)}
                    aria-invalid={!!errors.message || undefined}
                    aria-describedby={errors.message ? id("message-err") : undefined}
                  />
                  {err("message")}
                </div>

                {state === "error" && (
                  <p id={id("form-err")} role="alert" className="rounded-xl bg-white p-4 font-medium text-[#a3130c]">
                    {errorMsg}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-4">
                  <button type="submit" className="btn btn-light" disabled={state === "loading"} aria-busy={state === "loading"}>
                    {state === "loading" ? "Envoi en cours…" : "Envoyer le message"}
                    {state !== "loading" && <span className="btn-arrow" aria-hidden>→</span>}
                  </button>
                  <span className="text-sm text-white/75">Tous les champs sont requis.</span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

import { createServerFn } from "@tanstack/react-start";
import { getRequestHeader } from "@tanstack/react-start/server";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { CONTACT } from "@/lib/contact-info";

export const ContactSchema = z.object({
  name: z.string().trim().min(2, "Indiquez votre nom.").max(120, "Nom trop long (120 caractères maximum)."),
  email: z.string().trim().email("Indiquez une adresse e-mail valide, par exemple nom@domaine.com.").max(255),
  projectType: z.string().trim().min(1).max(80),
  message: z.string().trim().min(10, "Décrivez votre projet en quelques mots (10 caractères minimum).").max(4000, "Message trop long (4 000 caractères maximum)."),
  whatsapp: z
    .string()
    .trim()
    .regex(/^\+[1-9]\d{7,14}$/, "Indiquez un numéro WhatsApp valide pour le pays choisi.")
    .max(20),
  countryCode: z.string().trim().min(2).max(3),
  sourcePage: z.string().trim().max(200).optional(),
});

export type ContactInput = z.infer<typeof ContactSchema>;


const siteUrl = () => (process.env.SITE_URL || "https://maestro-digital-studio.vercel.app").replace(/\/+$/, "");
const logoUrl = () => `${siteUrl()}/brand/maestro-studio-email.png`;

// Naive in-memory rate limiter (per worker instance). Best-effort anti-spam.
const RATE = new Map<string, { count: number; reset: number }>();
function rateLimit(key: string, limit = 5, windowMs = 60_000): boolean {
  const now = Date.now();
  const rec = RATE.get(key);
  if (!rec || rec.reset < now) {
    RATE.set(key, { count: 1, reset: now + windowMs });
    return true;
  }
  if (rec.count >= limit) return false;
  rec.count += 1;
  return true;
}

export const submitContact = createServerFn({ method: "POST" })
  .validator((input: unknown) => ContactSchema.parse(input))
  .handler(async ({ data }) => {
    // Capture IP & rate-limit
    let ip = "";
    try {
      ip =
        getRequestHeader("cf-connecting-ip") ||
        getRequestHeader("x-forwarded-for")?.split(",")[0]?.trim() ||
        getRequestHeader("x-real-ip") ||
        "";
    } catch {
      ip = "";
    }

    const rlKey = ip || data.email.toLowerCase();
    if (!rateLimit(rlKey)) {
      throw new Error("Trop de tentatives. Veuillez réessayer dans une minute.");
    }

    const { error: insertError } = await supabase.from("messages" as any).insert({
      name: data.name,
      email: data.email,
      project_type: data.projectType,
      message: data.message,
      whatsapp: data.whatsapp,
      country_code: data.countryCode,
      source_page: data.sourcePage || null,
      ip_address: ip || null,
      status: "new",
      is_read: false,
    });

    if (insertError) {
      console.error("[contact] insert failed", insertError);
      throw new Error("Impossible d'enregistrer votre message.");
    }

    // Best-effort emails via Resend. Server-only variable: never prefix it with VITE_.
    const resendKey = process.env.RESEND_API_KEY;
    let emailSent = false;

    if (resendKey) {
      // The test sender onboarding@resend.dev only delivers to the Resend
      // account's own address. Once a domain is verified in Resend, set
      // RESEND_FROM (e.g. "Maestro Studio <contact@your-domain>") on Vercel.
      const from = process.env.RESEND_FROM || "Maestro Studio <onboarding@resend.dev>";
      const send = async (label: string, payload: Record<string, unknown>) => {
        try {
          const res = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: { "Content-Type": "application/json", Authorization: `Bearer ${resendKey}` },
            body: JSON.stringify({ from, ...payload }),
          });
          if (!res.ok) {
            console.error(`[contact] resend refused the ${label} (${res.status})`, await res.text());
            return false;
          }
          return true;
        } catch (e) {
          console.error(`[contact] resend ${label} failed`, e);
          return false;
        }
      };

      const firstName = data.name.split(" ")[0];
      await send("notification", {
        to: [CONTACT.email],
        reply_to: data.email,
        subject: `Nouveau message de ${data.name} — Maestro Studio`,
        html: notificationHtml(data, ip),
      });
      emailSent = await send("auto-reply", {
        to: [data.email],
        subject: "Merci pour votre message — Maestro Studio",
        html: autoReplyHtml(firstName, siteUrl()),
      });
    }

    return { ok: true, emailSent };
  });

function notificationHtml(d: ContactInput, ip: string) {
  return `<!doctype html><html><body style="font-family:Arial,sans-serif;background:#f7f9fc;padding:24px;color:#2C2C35">
    <div style="max-width:600px;margin:auto;background:#fff;border:1px solid #e2e2e6;border-radius:0;overflow:hidden">
      <div style="background:#0A0B14;color:#fff;padding:24px;text-align:center">
        <img src="${logoUrl()}" alt="Maestro Studio" width="240" style="display:block;margin:0 auto"/>
      </div>
      <div style="padding:28px">
        <h2 style="margin:0 0 16px;color:#2B4BFF">Nouveau message</h2>
        <p><strong>Nom :</strong> ${esc(d.name)}</p>
        <p><strong>Email :</strong> <a href="mailto:${esc(d.email)}" style="color:#2B4BFF">${esc(d.email)}</a></p>
        <p><strong>WhatsApp :</strong> <a href="https://wa.me/${esc(d.whatsapp.replace(/\D/g, ""))}" style="color:#2B4BFF">${esc(d.whatsapp)}</a></p>
        <p><strong>Type de projet :</strong> ${esc(d.projectType)}</p>
        ${d.sourcePage ? `<p><strong>Source :</strong> ${esc(d.sourcePage)}</p>` : ""}
        ${ip ? `<p style="color:#999;font-size:12px"><strong>IP :</strong> ${esc(ip)}</p>` : ""}
        <hr style="border:none;border-top:1px solid #e2e2e6;margin:16px 0"/>
        <p style="white-space:pre-wrap;line-height:1.6">${esc(d.message)}</p>
      </div>
    </div></body></html>`;
}

function autoReplyHtml(firstName: string, url: string) {
  return `<!doctype html><html><body style="font-family:Arial,sans-serif;background:#f7f9fc;padding:24px;color:#2C2C35;margin:0">
    <div style="max-width:600px;margin:auto;background:#fff;border-radius:12px;overflow:hidden;border:1px solid #e2e2e6">
      <div style="background:#0A0B14;padding:36px 24px;text-align:center">
        <img src="${logoUrl()}" alt="Maestro Studio" width="240" style="display:block;margin:0 auto"/>
      </div>
      <div style="padding:32px 28px">
        <p style="margin:0 0 16px;font-size:16px">Bonjour ${esc(firstName)},</p>
        <p style="line-height:1.7">Merci d'avoir pris le temps de me contacter.</p>
        <p style="line-height:1.7">Votre demande a bien été reçue et sera examinée avec attention. Je reviendrai vers vous dans les meilleurs délais afin d'échanger sur votre projet et vos besoins.</p>
        <p style="line-height:1.7">En attendant, je vous remercie pour votre confiance.</p>
        <p style="margin:24px 0 0;line-height:1.7">Cordialement,<br/><strong>Pélé Ouattara — Maestro Studio</strong></p>
        <div style="text-align:center;margin:28px 0">
          <a href="${url}/portfolio" style="display:inline-block;background:#2B4BFF;color:#fff;padding:12px 24px;border-radius:999px;text-decoration:none;font-size:14px;font-weight:600">Voir les projets</a>
        </div>
      </div>
      <div style="background:#0A0B14;color:#C9CBD6;padding:20px 28px;font-size:12px;line-height:1.7;text-align:center">
        <div style="font-size:14px;font-weight:700;letter-spacing:2px;color:#fff;margin-bottom:6px">MAESTRO STUDIO</div>
        Identités visuelles, campagnes, affiches et supports imprimés<br/>
        <a href="mailto:${CONTACT.email}" style="color:#3EE7FF">${CONTACT.email}</a> ·
        <a href="https://wa.me/${CONTACT.whatsappE164.replace("+", "")}" style="color:#3EE7FF">WhatsApp ${CONTACT.whatsappDisplay}</a>
      </div>
    </div></body></html>`;
}

function esc(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
import { c as createServerRpc } from "./createServerRpc-B3syptra.mjs";
import { b as createServerFn, g as getRequestHeader } from "./server-mj7_r2Hk.mjs";
import { s as supabase } from "./client-CnZ5ZYEz.mjs";
import { C as CONTACT } from "./contact-info-Dx9-bdZ9.mjs";
import "../_libs/seroval.mjs";
import "../_libs/react.mjs";
import { o as objectType, s as stringType } from "../_libs/zod.mjs";
import "node:async_hooks";
import "../_libs/h3-v2.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";
import "node:stream";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "../_libs/tanstack__react-router.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "tslib";
import "../_libs/supabase__functions-js.mjs";
const ContactSchema = objectType({
  name: stringType().trim().min(2, "Indiquez votre nom.").max(120, "Nom trop long (120 caractères maximum)."),
  email: stringType().trim().email("Indiquez une adresse e-mail valide, par exemple nom@domaine.com.").max(255),
  projectType: stringType().trim().min(1).max(80),
  message: stringType().trim().min(10, "Décrivez votre projet en quelques mots (10 caractères minimum).").max(4e3, "Message trop long (4 000 caractères maximum)."),
  whatsapp: stringType().trim().regex(/^\+[1-9]\d{7,14}$/, "Indiquez un numéro WhatsApp valide pour le pays choisi.").max(20),
  countryCode: stringType().trim().min(2).max(3),
  sourcePage: stringType().trim().max(200).optional()
});
const siteUrl = () => (process.env.SITE_URL || "https://maestro-digital-studio.vercel.app").replace(/\/+$/, "");
const logoUrl = () => `${siteUrl()}/brand/maestro-studio-email.png`;
const RATE = /* @__PURE__ */ new Map();
function rateLimit(key, limit = 5, windowMs = 6e4) {
  const now = Date.now();
  const rec = RATE.get(key);
  if (!rec || rec.reset < now) {
    RATE.set(key, {
      count: 1,
      reset: now + windowMs
    });
    return true;
  }
  if (rec.count >= limit) return false;
  rec.count += 1;
  return true;
}
const submitContact_createServerFn_handler = createServerRpc({
  id: "1ac20e83585a55e943670fa4670b07889b610801a7a21f28dc367c19f92e50fd",
  name: "submitContact",
  filename: "src/lib/contact.functions.ts"
}, (opts) => submitContact.__executeServer(opts));
const submitContact = createServerFn({
  method: "POST"
}).validator((input) => ContactSchema.parse(input)).handler(submitContact_createServerFn_handler, async ({
  data
}) => {
  let ip = "";
  try {
    ip = getRequestHeader("cf-connecting-ip") || getRequestHeader("x-forwarded-for")?.split(",")[0]?.trim() || getRequestHeader("x-real-ip") || "";
  } catch {
    ip = "";
  }
  const rlKey = ip || data.email.toLowerCase();
  if (!rateLimit(rlKey)) {
    throw new Error("Trop de tentatives. Veuillez réessayer dans une minute.");
  }
  const {
    error: insertError
  } = await supabase.from("messages").insert({
    name: data.name,
    email: data.email,
    project_type: data.projectType,
    message: data.message,
    whatsapp: data.whatsapp,
    country_code: data.countryCode,
    source_page: data.sourcePage || null,
    ip_address: ip || null,
    status: "new",
    is_read: false
  });
  if (insertError) {
    console.error("[contact] insert failed", insertError);
    throw new Error("Impossible d'enregistrer votre message.");
  }
  const resendKey = process.env.RESEND_API_KEY;
  let emailSent = false;
  if (resendKey) {
    try {
      const designerEmail = CONTACT.email;
      const firstName = data.name.split(" ")[0];
      const portfolioUrl = siteUrl();
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${resendKey}`
        },
        body: JSON.stringify({
          from: "Maestro Studio <onboarding@resend.dev>",
          to: [designerEmail],
          reply_to: data.email,
          subject: `Nouveau message de ${data.name} — Maestro Studio`,
          html: notificationHtml(data, ip)
        })
      });
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${resendKey}`
        },
        body: JSON.stringify({
          from: "Maestro Studio <onboarding@resend.dev>",
          to: [data.email],
          subject: "Merci pour votre message — Maestro Studio",
          html: autoReplyHtml(firstName, portfolioUrl)
        })
      });
      emailSent = true;
    } catch (e) {
      console.error("[contact] resend send failed", e);
    }
  }
  return {
    ok: true,
    emailSent
  };
});
function notificationHtml(d, ip) {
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
function autoReplyHtml(firstName, url) {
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
function esc(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
export {
  submitContact_createServerFn_handler
};

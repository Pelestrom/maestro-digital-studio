/**
 * Public contact details, shared by the header, footer, contact scene and e-mails.
 *
 * The previous site linked to wa.me/2120777657432: the national trunk "0" after the
 * +212 country code makes that number invalid in international format. The number
 * below is the same line written in E.164 (+212 7 77 65 74 32). To be confirmed.
 */
export const CONTACT = {
  email: "le.maestro.du.digital@gmail.com",
  whatsappE164: "+212777657432",
  whatsappDisplay: "+212 7 77 65 74 32",
  whatsappUrl:
    "https://wa.me/212777657432?text=" +
    encodeURIComponent("Bonjour Maestro Studio, j'aimerais parler d'un projet."),
} as const;

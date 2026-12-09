// Email designs. Pure functions (no server imports) so the admin composer can render the
// live preview in the browser with exactly the HTML that will be sent.
// Table layout + inline styles: that is what Gmail, Outlook and Apple Mail render reliably.

import type { Lang } from "../i18n/config";

/** Fixed texts of the designs, per language (the e-mail's lang picks them). */
const FT: Record<Lang, { team: string; unsub: string; why: string; forPartners: string; questions: string; important: string; was: string; there: string }> = {
  es: { team: "El equipo de Vengapass", unsub: "Darme de baja", why: "Recibes este email porque aceptaste recibir novedades de Vengapass.", forPartners: "Para negocios colaboradores", questions: "¿Dudas? Responde a este email y te contestamos.", important: "Aviso importante", was: "antes", there: "" },
  en: { team: "The Vengapass team", unsub: "Unsubscribe", why: "You get this email because you agreed to receive news from Vengapass.", forPartners: "For partner businesses", questions: "Questions? Just reply to this email.", important: "Important", was: "was", there: "there" },
  fr: { team: "L'équipe Vengapass", unsub: "Se désabonner", why: "Vous recevez cet e-mail car vous avez accepté de recevoir les actualités de Vengapass.", forPartners: "Pour les établissements partenaires", questions: "Une question ? Répondez simplement à cet e-mail.", important: "Information importante", was: "au lieu de", there: "" },
  de: { team: "Ihr Vengapass-Team", unsub: "Abmelden", why: "Sie erhalten diese E-Mail, weil Sie Neuigkeiten von Vengapass abonniert haben.", forPartners: "Für Partnerbetriebe", questions: "Fragen? Antworten Sie einfach auf diese E-Mail.", important: "Wichtiger Hinweis", was: "statt", there: "" },
  it: { team: "Il team di Vengapass", unsub: "Annulla l'iscrizione", why: "Ricevi questa e-mail perché hai accettato di ricevere le novità di Vengapass.", forPartners: "Per le attività partner", questions: "Domande? Rispondi pure a questa e-mail.", important: "Avviso importante", was: "invece di", there: "" },
  ru: { team: "Команда Vengapass", unsub: "Отписаться", why: "Вы получили это письмо, потому что согласились получать новости Vengapass.", forPartners: "Для компаний-партнёров", questions: "Есть вопросы? Просто ответьте на это письмо.", important: "Важное уведомление", was: "вместо", there: "" },
};

/** Above this many recipients the composer warns about spam complaints and asks for confirmation. */
export const BULK_WARN = 50;
export const HARD_LIMIT = 1000;

export type TemplateId = "sencillo" | "oferta" | "boletin" | "negocios" | "aviso";

export interface EmailContent {
  subject: string;
  preheader?: string;
  heading: string;
  body: string; // plain text; blank line = new paragraph; {{nombre}} = recipient's first name
  ctaLabel?: string;
  ctaUrl?: string;
  image?: string;
  price?: string; // "oferta": e.g. "39 €"
  oldPrice?: string;
  lang?: Lang;
}

export interface RenderOpts {
  name?: string;
  unsubUrl?: string; // present on commercial mailings
  siteUrl: string;
}

export const TEMPLATES: { id: TemplateId; name: string; hint: string; fields: (keyof EmailContent)[] }[] = [
  { id: "sencillo", name: "Carta sencilla", hint: "Parece un email personal. El que mejor llega a la bandeja de entrada.", fields: ["ctaLabel", "ctaUrl"] },
  { id: "oferta", name: "Oferta destacada", hint: "Foto grande, precio y botón de compra. Para promocionar un bono.", fields: ["image", "price", "oldPrice", "ctaLabel", "ctaUrl"] },
  { id: "boletin", name: "Boletín", hint: "Cabecera de marca y varias secciones. Separa secciones con una línea “---”.", fields: ["image", "ctaLabel", "ctaUrl"] },
  { id: "negocios", name: "Para negocios", hint: "Tono profesional para restaurantes y negocios colaboradores.", fields: ["ctaLabel", "ctaUrl"] },
  { id: "aviso", name: "Aviso importante", hint: "Cambios de condiciones, cierres, incidencias. Sin adornos.", fields: ["ctaLabel", "ctaUrl"] },
];

const BRAND = "#6d4ae0";
const PINK = "#e0338a";
const INK = "#1d1530";
const FONT = "font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const safeUrl = (u?: string) => (u && /^(https?:\/\/|mailto:)/i.test(u.trim()) ? esc(u.trim()) : "");

export function firstName(name?: string) {
  return (name ?? "").trim().split(/\s+/)[0] ?? "";
}

/** {{nombre}} → first name (or a neutral greeting word if unknown). */
export function merge(text: string, name: string | undefined, lang: Lang = "es") {
  const n = firstName(name);
  return text.replace(/\{\{\s*nombre\s*\}\}/gi, n || (FT[lang] ?? FT.es).there)
    .replace(/(Hola|Hi|Bonjour|Hallo|Ciao) ,/g, "$1,")
    .replace(/(Hola|Hi|Bonjour|Hallo|Ciao) +([,!])/g, "$1$2")
    .replace(/(Здравствуйте), +!/g, "$1!");
}

function paragraphs(text: string, color = "#3b3450") {
  return text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p) => `<p style="margin:0 0 16px;${FONT}font-size:16px;line-height:1.6;color:${color};">${esc(p).replace(/\n/g, "<br>")}</p>`)
    .join("");
}

function button(label?: string, url?: string, bg = BRAND) {
  const href = safeUrl(url);
  if (!label || !href) return "";
  return `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:8px 0 8px;"><tr><td style="border-radius:999px;background:${bg};">
<a href="${href}" style="display:inline-block;padding:14px 28px;${FONT}font-size:16px;font-weight:700;color:#ffffff;text-decoration:none;border-radius:999px;">${esc(label)}</a></td></tr></table>`;
}

function footer(o: RenderOpts, lang: Lang, dark = false) {
  const c = dark ? "rgba(255,255,255,.6)" : "#8a8499";
  const site = esc(o.siteUrl.replace(/^https?:\/\//, ""));
  const unsub = o.unsubUrl
    ? `<br><a href="${esc(o.unsubUrl)}" style="color:${c};text-decoration:underline;">${FT[lang].unsub}</a> · ${FT[lang].why}`
    : "";
  return `<p style="margin:24px 0 0;${FONT}font-size:12px;line-height:1.6;color:${c};text-align:center;">Vengapass · Tenerife · <a href="${esc(o.siteUrl)}" style="color:${c};">${site}</a>${unsub}</p>`;
}

function shell(c: EmailContent, inner: string, bg = "#f4f1fe") {
  const pre = c.preheader ? `<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${esc(c.preheader)}</div>` : "";
  return `<!DOCTYPE html><html lang="${langOf(c.lang)}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>${esc(c.subject)}</title></head>
<body style="margin:0;padding:0;background:${bg};">${pre}<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${bg};"><tr><td align="center" style="padding:28px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;">${inner}</table></td></tr></table></body></html>`;
}

const logo = (o: RenderOpts, light = false) =>
  `<img src="${esc(o.siteUrl)}/logo.png" width="140" alt="Vengapass" style="display:block;border:0;width:140px;height:auto;${light ? "filter:brightness(0) invert(1);" : ""}">`;

const langOf = (l?: string): Lang => (l && l in FT ? (l as Lang) : "es");

export function renderEmail(id: TemplateId, raw: EmailContent, o: RenderOpts): { html: string; text: string; subject: string } {
  const lang = langOf(raw.lang);
  const c: EmailContent = { ...raw, subject: merge(raw.subject, o.name, lang), heading: merge(raw.heading, o.name, lang), body: merge(raw.body, o.name, lang) };
  const img = safeUrl(c.image);
  let inner = "";

  switch (id) {
    case "sencillo":
      inner = `<tr><td style="background:#ffffff;border-radius:16px;padding:36px 32px;">
${c.heading ? `<p style="margin:0 0 18px;${FONT}font-size:18px;font-weight:700;color:${INK};">${esc(c.heading)}</p>` : ""}
${paragraphs(c.body)}${button(c.ctaLabel, c.ctaUrl)}
<p style="margin:20px 0 0;${FONT}font-size:15px;color:#3b3450;">${FT[lang].team}</p></td></tr>
<tr><td>${footer(o, lang)}</td></tr>`;
      return { html: shell(c, inner, "#f6f6f8"), text: toText(c, o), subject: c.subject };

    case "oferta":
      inner = `<tr><td style="padding:0 0 16px;" align="center">${logo(o)}</td></tr>
<tr><td style="background:#ffffff;border-radius:24px;overflow:hidden;">
${img ? `<img src="${img}" width="600" alt="" style="display:block;width:100%;height:auto;border:0;border-radius:24px 24px 0 0;">` : `<div style="height:8px;background:linear-gradient(90deg,${BRAND},${PINK});border-radius:24px 24px 0 0;"></div>`}
<div style="padding:28px 32px 32px;">
<h1 style="margin:0 0 12px;${FONT}font-size:28px;line-height:1.2;color:${INK};">${esc(c.heading)}</h1>
${c.price ? `<p style="margin:0 0 18px;${FONT}"><span style="font-size:30px;font-weight:800;color:${BRAND};">${esc(c.price)}</span>${c.oldPrice ? ` <span style="font-size:18px;color:#9a94a8;text-decoration:line-through;">${esc(c.oldPrice)}</span>` : ""}</p>` : ""}
${paragraphs(c.body)}${button(c.ctaLabel, c.ctaUrl, PINK)}</div></td></tr>
<tr><td>${footer(o, lang)}</td></tr>`;
      return { html: shell(c, inner), text: toText(c, o), subject: c.subject };

    case "boletin": {
      const sections = c.body.split(/\n\s*-{3,}\s*\n/).map((s) => s.trim()).filter(Boolean);
      const blocks = sections
        .map((s) => {
          const [first, ...rest] = s.split("\n");
          const title = rest.length ? first : "";
          const txt = rest.length ? rest.join("\n") : first;
          return `<tr><td style="background:#ffffff;border-radius:16px;padding:24px 28px;">${title ? `<h2 style="margin:0 0 10px;${FONT}font-size:19px;color:${INK};">${esc(title)}</h2>` : ""}${paragraphs(txt)}</td></tr><tr><td style="height:12px;"></td></tr>`;
        })
        .join("");
      inner = `<tr><td style="background:linear-gradient(135deg,${BRAND},${PINK});background-color:${BRAND};border-radius:24px;padding:32px;">
${logo(o, true)}<h1 style="margin:22px 0 0;${FONT}font-size:28px;line-height:1.2;color:#ffffff;">${esc(c.heading)}</h1></td></tr>
<tr><td style="height:12px;"></td></tr>
${img ? `<tr><td><img src="${img}" width="600" alt="" style="display:block;width:100%;height:auto;border:0;border-radius:16px;"></td></tr><tr><td style="height:12px;"></td></tr>` : ""}
${blocks}${c.ctaLabel ? `<tr><td align="center" style="padding:8px 0;">${button(c.ctaLabel, c.ctaUrl)}</td></tr>` : ""}
<tr><td>${footer(o, lang)}</td></tr>`;
      return { html: shell(c, inner), text: toText(c, o), subject: c.subject };
    }

    case "negocios":
      inner = `<tr><td style="background:${INK};border-radius:20px 20px 0 0;padding:24px 32px;">${logo(o, true)}<p style="margin:10px 0 0;${FONT}font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:rgba(255,255,255,.6);">${FT[lang].forPartners}</p></td></tr>
<tr><td style="background:#ffffff;border-radius:0 0 20px 20px;padding:32px;border-top:4px solid ${BRAND};">
<h1 style="margin:0 0 16px;${FONT}font-size:24px;line-height:1.25;color:${INK};">${esc(c.heading)}</h1>
${paragraphs(c.body)}${button(c.ctaLabel, c.ctaUrl, INK)}
<p style="margin:22px 0 0;padding-top:16px;border-top:1px solid #eee;${FONT}font-size:14px;color:#6b6480;">${FT[lang].questions}</p></td></tr>
<tr><td>${footer(o, lang)}</td></tr>`;
      return { html: shell(c, inner, "#eef0f4"), text: toText(c, o), subject: c.subject };

    case "aviso":
      inner = `<tr><td style="padding:0 0 16px;">${logo(o)}</td></tr>
<tr><td style="background:#ffffff;border-radius:12px;border-left:6px solid #f59e0b;padding:28px 30px;">
<p style="margin:0 0 8px;${FONT}font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#b45309;">${FT[lang].important}</p>
<h1 style="margin:0 0 16px;${FONT}font-size:22px;line-height:1.3;color:${INK};">${esc(c.heading)}</h1>
${paragraphs(c.body)}${button(c.ctaLabel, c.ctaUrl, INK)}</td></tr>
<tr><td>${footer(o, lang)}</td></tr>`;
      return { html: shell(c, inner, "#f6f6f8"), text: toText(c, o), subject: c.subject };
  }
}

function toText(c: EmailContent, o: RenderOpts) {
  const lang = langOf(c.lang);
  return [
    c.heading,
    c.price ? `${c.price}${c.oldPrice ? ` (${FT[lang].was} ${c.oldPrice})` : ""}` : "",
    c.body.replace(/\n\s*-{3,}\s*\n/g, "\n\n"),
    c.ctaLabel && c.ctaUrl ? `${c.ctaLabel}: ${c.ctaUrl}` : "",
    "—",
    `Vengapass · ${o.siteUrl}`,
    o.unsubUrl ? `${FT[lang].unsub}: ${o.unsubUrl}` : "",
  ]
    .filter(Boolean)
    .join("\n\n");
}

/** Example content per design, used when the admin picks a template. */
export const EXAMPLES: Record<TemplateId, Omit<EmailContent, "lang">> = {
  sencillo: {
    subject: "Una idea para este fin de semana",
    preheader: "Tres planes en Tenerife con descuento",
    heading: "Hola {{nombre}},",
    body: "Te escribimos porque esta semana han entrado planes nuevos en Vengapass: una cata en una bodega de La Orotava, un tour en moto al Teide y un circuito de spa en Costa Adeje.\n\nSi te apetece alguno, los tienes con descuento hasta el domingo.",
    ctaLabel: "Ver los planes",
    ctaUrl: "https://vengapass.com/tienda",
  },
  oferta: {
    subject: "Tour en moto al Teide: 189 € en vez de 219 €",
    preheader: "Grupo reducido, guía local, salida desde Costa Adeje",
    heading: "Sube al Teide en moto con un guía local",
    body: "Salida desde Costa Adeje, ruta por el Parque Nacional y vuelta por la costa. Grupos pequeños y moto incluida.\n\nCompras el bono online y reservas la fecha que te venga bien.",
    image: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1200&q=70",
    price: "189 €",
    oldPrice: "219 €",
    ctaLabel: "Comprar el bono",
    ctaUrl: "https://vengapass.com/producto/tour-guiado-en-moto-al-teide-la-experiencia-definitiva-en-tenerife",
  },
  boletin: {
    subject: "Novedades de diciembre en Vengapass",
    preheader: "Planes nuevos, guía de guachinches y regalos de Navidad",
    heading: "Lo nuevo de diciembre",
    body: "Planes nuevos\nHan entrado cinco negocios en el sur y dos en La Laguna.\n---\nGuía: guachinches\nQué son, cuándo abren y cuáles merecen la visita.\n---\nRegalos de Navidad\nUn bono se envía por email en un minuto. Sin envíos ni esperas.",
    image: "",
    ctaLabel: "Ver todos los planes",
    ctaUrl: "https://vengapass.com/tienda",
  },
  negocios: {
    subject: "Novedades para negocios colaboradores",
    preheader: "Nuevo panel de validación y pagos mensuales",
    heading: "Hola {{nombre}}, tenemos novedades en el panel",
    body: "Desde este mes puedes validar los bonos con la cámara del móvil, sin instalar nada.\n\nLos pagos se liquidan hasta el día 15 de cada mes y en el panel ves el detalle de cada bono canjeado.",
    ctaLabel: "Entrar al panel",
    ctaUrl: "https://vengapass.com/panel",
  },
  aviso: {
    subject: "Cambio en las condiciones de uso",
    preheader: "Entra en vigor el 1 de enero",
    heading: "Actualizamos las condiciones de uso",
    body: "Hola {{nombre}},\n\nA partir del 1 de enero cambian algunos puntos de las condiciones de uso de Vengapass. El cambio principal: los bonos tendrán una validez de 90 días desde la compra.\n\nNo tienes que hacer nada. Si tienes dudas, responde a este email.",
    ctaLabel: "Leer las condiciones",
    ctaUrl: "https://vengapass.com/condiciones-generales",
  },
};

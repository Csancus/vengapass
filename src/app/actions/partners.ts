"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { getUser } from "@/lib/auth";
import { categories, offers, vendors } from "@/lib/data/catalog";
import { refreshCatalog } from "@/lib/data/catalog-db";
import { users } from "@/lib/data/ops";
import { notify, notifyAdmin } from "@/lib/email/notify";
import { contractText, CONTRACT_VERSION, DEFAULT_COMMISSION, hashText, maskIban, normalizeIban, validIban, validTaxId } from "@/lib/partners/contract";
import { findApplicationByToken, get, insert, list, newId, newToken, update, type Feedback, type OfferFields, type OfferSubmission, type PartnerApplication } from "@/lib/partners/store";
import { MAX_OFFER_IMAGES, applyOfferFields, findOffer, findVendor, linkExpired, offerFields, offerImages, offerSections, partnerContact, setOfferLiveStatus, vendorCanSell } from "@/lib/partners/lifecycle";
import { fmtDate, todayCanary, unoptimizedSrc } from "@/lib/format";
import { logActivity } from "@/lib/activity";
import { passwordProblem, setPreviewPassword } from "@/lib/passwords";
import { contractFileName, signedContractPdf } from "@/lib/partners/contract-pdf";
import { storeOriginalContract } from "@/lib/partners/contract-file";
import { isLang, pickLang, type Lang } from "@/lib/i18n/config";
import { lp } from "@/lib/i18n/paths";
import { SITE, onSale } from "@/lib/queries";
import { applyRatings } from "@/lib/reviews";
import { createAdminClient, supabaseEnabled } from "@/lib/supabase/server";
import type { CategorySlug, Offer, Vendor } from "@/lib/types";

export type FormState = { status: "idle" | "ok" | "error"; message?: string; field?: string; values?: Record<string, string> };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const s = (fd: FormData, k: string, max = 300) => String(fd.get(k) ?? "").trim().slice(0, max);
const CATS = new Set(categories.map((c) => c.slug as string));
const recent = new Map<string, number[]>();

async function clientInfo() {
  const h = await headers();
  return { ip: h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local", ua: (h.get("user-agent") ?? "").slice(0, 300) };
}
function limited(key: string, max: number, windowMs: number) {
  const now = Date.now();
  const hits = (recent.get(key) ?? []).filter((t) => now - t < windowMs);
  if (hits.length >= max) return true;
  recent.set(key, [...hits, now]);
  return false;
}
async function requireRoleIn(roles: string[]) {
  const u = await getUser();
  // An admin viewing a partner panel ("Ver su panel") is still an admin for staff actions.
  if (!u || !roles.includes(u.impersonating ? "admin" : u.role)) throw new Error("forbidden");
  return u;
}
const requireAdmin = () => requireRoleIn(["admin"]);
const requireStaff = () => requireRoleIn(["admin", "editor"]); // editors moderate offers and reviews
type Mail = { subject: string; heading: string; body: string; ctaLabel?: string };
/** Email to a business owner in their language (application lang, Spanish by default). */
// The partner dashboard is Spanish only: these mails exist in ES/EN; other languages get English.
async function mailPartner(vendorSlug: string, m: { es: Mail; en: Mail }, ctaPath?: string, fallbackEmail?: string) {
  const c = await partnerContact(vendorSlug);
  const to = c?.email ?? fallbackEmail;
  if (!to) return;
  const lang: Lang = isLang(c?.lang) ? c.lang : "es";
  const x = pickLang(m, lang);
  await notify(to, "negocios", { lang, ...x, ctaUrl: ctaPath ? `${SITE.url}${ctaPath}` : undefined }, c?.name);
}
const formLang = (fd: FormData): Lang => {
  const l = String(fd.get("lang") ?? "");
  return isLang(l) ? l : "es";
};
const slugify = (t: string) =>
  t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 80);

// ---------------------------------------------------------------- 1. application

export async function submitApplication(_p: FormState, fd: FormData): Promise<FormState> {
  const v = {
    firstName: s(fd, "firstName", 80), lastName: s(fd, "lastName", 120), company: s(fd, "company", 160),
    email: s(fd, "email", 200).toLowerCase(), phone: s(fd, "phone", 40), sector: s(fd, "sector", 30),
    address: s(fd, "address", 200), city: s(fd, "city", 80), state: s(fd, "state", 80), zip: s(fd, "zip", 12), country: s(fd, "country", 60) || "España",
    web: s(fd, "web", 200), instagram: s(fd, "instagram", 200), facebook: s(fd, "facebook", 200), description: s(fd, "description", 2000),
  };
  if (fd.get("website")) return { status: "ok" }; // honeypot
  // Links end up on the public partner page once approved: http(s) only (a bare domain gets https://).
  for (const k of ["web", "instagram", "facebook"] as const) {
    const x = v[k];
    if (x && !/^https?:\/\//i.test(x)) v[k] = /^[^\s/@:]+\.[a-z]{2,}(\/\S*)?$/i.test(x) ? `https://${x}` : "";
  }
  if (v.firstName.length < 2 || v.company.length < 2 || !EMAIL_RE.test(v.email) || v.phone.length < 6 || !CATS.has(v.sector) || v.city.length < 2 || v.description.length < 10)
    return { status: "error", message: "invalid", values: v };
  const { ip } = await clientInfo();
  if (limited(`app:${ip}`, 5, 60 * 60_000)) return { status: "error", message: "rate", values: v };

  const existing = (await list("application")).find((a) => a.email === v.email && a.status !== "rechazada");
  if (existing) return { status: "ok" }; // already in the queue: don't duplicate, don't reveal

  const app: PartnerApplication = { id: newId("app"), createdAt: new Date().toISOString(), status: "nueva", lang: formLang(fd), ...v, sector: v.sector as CategorySlug };
  await insert("application", app);
  await notifyAdmin(
    `Nueva solicitud de negocio: ${app.company}`,
    `${app.firstName} ${app.lastName} (${app.email}, ${app.phone}) quiere unirse a Vengapass.\n\nSector: ${app.sector} · ${app.city}\n\n${app.description}`,
    "Revisar la solicitud",
    `${SITE.url}/admin/solicitudes`,
  );
  return { status: "ok" };
}

// ---------------------------------------------------------------- 2. approval

const contractLink = (a: PartnerApplication) => `${SITE.url}${lp(a.lang, "/finalizar-registro")}?t=${a.token}`;
const appLang = (a: PartnerApplication): Lang => (isLang(a.lang) ? a.lang : "es");

/** E-mails to a business that applied from the public form, in the language of the form. */
const APP_MAIL: Record<
  Lang,
  {
    approvedSubject: string; approvedPre: string; approvedHeading: string; approvedBody: (company: string) => string; approvedCta: string;
    rejectSubject: string; rejectHeading: string; rejectBody: (company: string) => string; rejectQuestions: string;
    welcomeSubject: string; welcomeHeading: string; welcomeBody: (x: { company: string; email: string; iban: boolean }) => string; welcomeCta: string;
  }
> = {
  es: {
    approvedSubject: "Finalizar el registro en VENGA!PASS",
    approvedPre: "¡Tu negocio ha sido aprobado!",
    approvedHeading: "¡Tu negocio ha sido aprobado! 🎉",
    approvedBody: (company) => `Hola {{nombre}},\n\nNos alegra informarte de que, tras revisar tu solicitud, ${company} ha sido aprobado para formar parte de VENGA!PASS. Solo queda un último paso para activar tu cuenta:\n\n1. Completa tus datos fiscales.\n2. Revisa el contrato de colaboración, donde encontrarás las condiciones acordadas para tu negocio.\n3. Firma el contrato digitalmente.\n\nUna vez firmado, tu cuenta quedará activada y podrás publicar tu primera oferta. El enlace es personal: no lo reenvíes.\n\nSi tienes cualquier duda, simplemente responde a este correo.`,
    approvedCta: "Completar y firmar contrato",
    rejectSubject: "Sobre tu solicitud en Vengapass",
    rejectHeading: "Hola {{nombre}},",
    rejectBody: (company) => `Gracias por tu interés en Vengapass. Por ahora no podemos incorporar ${company} a la plataforma.`,
    rejectQuestions: "Si tienes dudas, responde a este email.",
    welcomeSubject: "✅ ¡Contrato confirmado y cuenta activada en VENGA!PASS",
    welcomeHeading: "¡Bienvenido oficialmente a VENGA!PASS, {{nombre}}! ❤️",
    welcomeBody: (x) => `Hemos recibido correctamente tu aceptación del Contrato de Colaboración Comercial de ${x.company} y te confirmamos que ha sido firmado digitalmente. Desde este momento tu cuenta está activa.\n\nEntra en vengapass.com/acceder con tu email (${x.email}) y la contraseña que has elegido al firmar. Si la olvidas, pide allí un enlace de acceso.\n\nYa puedes subir tu primera oferta con fotos, descripción, precios y condiciones. Nuestro equipo revisará tu publicación antes de hacerla visible al público.\n\nTienes una copia del contrato firmado en tu panel (Negocio › Contrato).${x.iban ? "" : " Recuerda añadir tu IBAN en Panel › Pagos para recibir las liquidaciones."}\n\nSi tienes cualquier duda: info@vengapass.com`,
    welcomeCta: "Entrar a mi panel",
  },
  en: {
    approvedSubject: "Complete your registration on VENGA!PASS",
    approvedPre: "Your business has been approved",
    approvedHeading: "Your business has been approved! 🎉",
    approvedBody: (company) => `Hi {{nombre}},\n\nWe are happy to let you know that, after reviewing your application, ${company} has been approved to join VENGA!PASS. Only one step is left to activate your account:\n\n1. Complete your tax details.\n2. Review the partnership agreement with the conditions agreed for your business.\n3. Sign the agreement digitally.\n\nOnce signed, your account is active and you can publish your first offer. The link is personal: please do not forward it.\n\nIf you have any questions, just reply to this email.`,
    approvedCta: "Complete and sign the agreement",
    rejectSubject: "About your Vengapass application",
    rejectHeading: "Hi {{nombre}},",
    rejectBody: (company) => `Thank you for your interest in Vengapass. For now we cannot add ${company} to the platform.`,
    rejectQuestions: "If you have questions, just reply to this email.",
    welcomeSubject: "✅ Agreement confirmed and account activated on VENGA!PASS",
    welcomeHeading: "Welcome to VENGA!PASS, {{nombre}}! ❤️",
    welcomeBody: (x) => `The agreement for ${x.company} is signed and your partner account is active.\n\nLog in at vengapass.com/acceder with your email (${x.email}) and the password you chose when signing. If you forget it, request a login link there. From your dashboard you can create your first offer, validate vouchers and see your payouts.\n\nYou can download the signed agreement from your dashboard (Business › Agreement).${x.iban ? "" : " Remember to add your IBAN under Dashboard › Payouts to receive your payments."}`,
    welcomeCta: "Go to my dashboard",
  },
  fr: {
    approvedSubject: "Finalisez votre inscription sur VENGA!PASS",
    approvedPre: "Votre établissement a été approuvé",
    approvedHeading: "Votre établissement a été approuvé ! 🎉",
    approvedBody: (company) => `Bonjour {{nombre}},\n\nNous avons le plaisir de vous informer qu'après examen de votre candidature, ${company} a été approuvé pour rejoindre VENGA!PASS. Il ne reste qu'une étape pour activer votre compte :\n\n1. Complétez vos informations fiscales.\n2. Lisez le contrat de partenariat, qui reprend les conditions convenues pour votre établissement.\n3. Signez le contrat électroniquement.\n\nUne fois le contrat signé, votre compte sera activé et vous pourrez publier votre première offre. Ce lien est personnel : merci de ne pas le transférer.\n\nPour toute question, il vous suffit de répondre à cet e-mail.`,
    approvedCta: "Compléter et signer le contrat",
    rejectSubject: "Votre candidature sur Vengapass",
    rejectHeading: "Bonjour {{nombre}},",
    rejectBody: (company) => `Merci de l'intérêt que vous portez à Vengapass. Pour le moment, nous ne sommes pas en mesure d'accueillir ${company} sur la plateforme.`,
    rejectQuestions: "Pour toute question, il vous suffit de répondre à cet e-mail.",
    welcomeSubject: "✅ Contrat confirmé et compte activé sur VENGA!PASS",
    welcomeHeading: "Bienvenue sur VENGA!PASS, {{nombre}} ! ❤️",
    welcomeBody: (x) => `Le contrat de ${x.company} est signé et votre compte partenaire est actif.\n\nConnectez-vous sur vengapass.com/acceder avec votre e-mail (${x.email}) et le mot de passe choisi lors de la signature. En cas d’oubli, demandez-y un lien de connexion. Depuis votre espace, vous pouvez créer votre première offre, valider des bons et suivre vos versements.\n\nVous pouvez télécharger le contrat signé depuis votre espace (Établissement › Contrat).${x.iban ? "" : " N'oubliez pas d'ajouter votre IBAN dans Espace › Versements pour recevoir vos paiements."}`,
    welcomeCta: "Accéder à mon espace",
  },
  de: {
    approvedSubject: "Schließen Sie Ihre Registrierung bei VENGA!PASS ab",
    approvedPre: "Ihr Betrieb wurde freigegeben",
    approvedHeading: "Ihr Betrieb wurde freigegeben! 🎉",
    approvedBody: (company) => `Hallo {{nombre}},\n\nwir freuen uns, Ihnen mitzuteilen, dass ${company} nach Prüfung Ihrer Bewerbung als Partner bei VENGA!PASS freigegeben wurde. Bis zur Aktivierung Ihres Kontos fehlt nur noch ein Schritt:\n\n1. Ergänzen Sie Ihre Steuerdaten.\n2. Prüfen Sie den Partnervertrag mit den für Ihren Betrieb vereinbarten Konditionen.\n3. Unterzeichnen Sie den Vertrag digital.\n\nSobald der Vertrag unterzeichnet ist, ist Ihr Konto aktiv und Sie können Ihr erstes Angebot veröffentlichen. Der Link ist persönlich: Bitte leiten Sie ihn nicht weiter.\n\nBei Fragen antworten Sie einfach auf diese E-Mail.`,
    approvedCta: "Vertrag ausfüllen und unterzeichnen",
    rejectSubject: "Zu Ihrer Bewerbung bei Vengapass",
    rejectHeading: "Hallo {{nombre}},",
    rejectBody: (company) => `vielen Dank für Ihr Interesse an Vengapass. Derzeit können wir ${company} leider nicht in die Plattform aufnehmen.`,
    rejectQuestions: "Bei Fragen antworten Sie einfach auf diese E-Mail.",
    welcomeSubject: "✅ Vertrag bestätigt und Konto bei VENGA!PASS aktiviert",
    welcomeHeading: "Willkommen bei VENGA!PASS, {{nombre}}! ❤️",
    welcomeBody: (x) => `Der Vertrag für ${x.company} ist unterzeichnet und Ihr Partnerkonto ist aktiv.\n\nMelden Sie sich unter vengapass.com/acceder mit Ihrer E-Mail-Adresse (${x.email}) und dem bei der Unterzeichnung gewählten Passwort an. Falls Sie es vergessen, fordern Sie dort einen Anmeldelink an. In Ihrem Partnerbereich können Sie Ihr erstes Angebot erstellen, Gutscheine einlösen und Ihre Auszahlungen einsehen.\n\nDen unterzeichneten Vertrag können Sie in Ihrem Partnerbereich herunterladen (Betrieb › Vertrag).${x.iban ? "" : " Denken Sie daran, Ihre IBAN unter Partnerbereich › Auszahlungen zu hinterlegen, damit wir Ihnen Ihre Zahlungen überweisen können."}`,
    welcomeCta: "Zu meinem Partnerbereich",
  },
  it: {
    approvedSubject: "Completa la registrazione su VENGA!PASS",
    approvedPre: "La tua attività è stata approvata",
    approvedHeading: "La tua attività è stata approvata! 🎉",
    approvedBody: (company) => `Ciao {{nombre}},\n\nsiamo lieti di comunicarti che, dopo aver esaminato la tua richiesta, ${company} è stata approvata per entrare in VENGA!PASS. Manca solo un ultimo passaggio per attivare il tuo account:\n\n1. Completa i tuoi dati fiscali.\n2. Leggi il contratto di collaborazione, con le condizioni concordate per la tua attività.\n3. Firma il contratto digitalmente.\n\nUna volta firmato, il tuo account sarà attivo e potrai pubblicare la tua prima offerta. Il link è personale: ti chiediamo di non inoltrarlo.\n\nPer qualsiasi domanda, rispondi pure a questa email.`,
    approvedCta: "Completa e firma il contratto",
    rejectSubject: "La tua richiesta su Vengapass",
    rejectHeading: "Ciao {{nombre}},",
    rejectBody: (company) => `grazie per l'interesse verso Vengapass. Al momento non possiamo inserire ${company} sulla piattaforma.`,
    rejectQuestions: "Per qualsiasi domanda, rispondi pure a questa email.",
    welcomeSubject: "✅ Contratto confermato e account attivato su VENGA!PASS",
    welcomeHeading: "Ti diamo il benvenuto in VENGA!PASS, {{nombre}}! ❤️",
    welcomeBody: (x) => `Il contratto di ${x.company} è firmato e il tuo account partner è attivo.\n\nAccedi su vengapass.com/acceder con la tua email (${x.email}) e la password scelta alla firma. Se la dimentichi, richiedi lì un link di accesso. Dal tuo pannello puoi creare la tua prima offerta, convalidare i buoni e consultare i pagamenti.\n\nPuoi scaricare il contratto firmato dal tuo pannello (Attività › Contratto).${x.iban ? "" : " Ricordati di aggiungere il tuo IBAN in Pannello › Pagamenti per ricevere i pagamenti."}`,
    welcomeCta: "Vai al mio pannello",
  },
  ru: {
    approvedSubject: "Завершите регистрацию в VENGA!PASS",
    approvedPre: "Ваше заведение одобрено",
    approvedHeading: "Ваше заведение одобрено! 🎉",
    approvedBody: (company) => `Здравствуйте, {{nombre}}!\n\nРады сообщить, что заявка ${company} на участие в VENGA!PASS одобрена. Чтобы активировать аккаунт, остался всего один шаг:\n\n1. Заполните налоговые реквизиты.\n2. Ознакомьтесь с договором о сотрудничестве и согласованными для вашего заведения условиями.\n3. Подпишите договор в электронном виде.\n\nПосле подписания ваш аккаунт будет активирован, и вы сможете опубликовать первое предложение. Ссылка персональная: пожалуйста, не пересылайте её.\n\nЕсли у вас есть вопросы, просто ответьте на это письмо.`,
    approvedCta: "Заполнить и подписать договор",
    rejectSubject: "О вашей заявке в Vengapass",
    rejectHeading: "Здравствуйте, {{nombre}}!",
    rejectBody: (company) => `Спасибо за интерес к Vengapass. К сожалению, сейчас мы не можем добавить ${company} на платформу.`,
    rejectQuestions: "Если у вас есть вопросы, просто ответьте на это письмо.",
    welcomeSubject: "✅ Договор подтверждён, аккаунт в VENGA!PASS активирован",
    welcomeHeading: "Добро пожаловать в VENGA!PASS, {{nombre}}! ❤️",
    welcomeBody: (x) => `Договор с ${x.company} подписан, ваш партнёрский аккаунт активен.\n\nВходите на vengapass.com/acceder с эл. почтой (${x.email}) и паролем, выбранным при подписании. Если забудете пароль, запросите там ссылку для входа. В личном кабинете вы можете создать первое предложение, погашать купоны и следить за выплатами.\n\nПодписанный договор можно скачать в личном кабинете (Заведение › Договор).${x.iban ? "" : " Не забудьте указать IBAN в разделе «Кабинет › Выплаты», чтобы получать платежи."}`,
    welcomeCta: "Перейти в личный кабинет",
  },
};

async function sendContractLink(a: PartnerApplication) {
  const t = APP_MAIL[appLang(a)];
  await notify(a.email, "negocios", {
    lang: appLang(a),
    subject: t.approvedSubject,
    preheader: t.approvedPre,
    heading: t.approvedHeading,
    body: t.approvedBody(a.company),
    ctaLabel: t.approvedCta,
    ctaUrl: contractLink(a),
  }, a.firstName);
}

export async function approveApplication(id: string): Promise<FormState> {
  const me = await requireAdmin();
  const a = await get("application", id);
  if (!a || a.status === "firmada") return { status: "error", message: "No se puede aprobar esta solicitud." };
  const now = new Date().toISOString();
  const next = await update("application", id, { status: "aprobada", approvedAt: now, token: newToken(), tokenIssuedAt: now });
  await sendContractLink(next!);
  await logActivity(me, "solicitud.aprobar", `Solicitud ${a.company} (${a.id})`, `Enlace enviado a ${a.email}`);
  revalidatePath("/admin/solicitudes");
  return { status: "ok", message: `Aprobada. Enlace de contrato enviado a ${a.email}.` };
}

/** Sends a fresh link: a new token (the old link stops working) valid for CONTRACT_LINK_TTL_DAYS. */
export async function resendContract(id: string): Promise<FormState> {
  const me = await requireAdmin();
  const a = await get("application", id);
  if (!a || a.status !== "aprobada") return { status: "error", message: "La solicitud no está pendiente de firma." };
  const next = await update("application", id, { token: newToken(), tokenIssuedAt: new Date().toISOString() });
  await sendContractLink(next!);
  await logActivity(me, "solicitud.reenviar_enlace", `Solicitud ${a.company} (${a.id})`, linkExpired(a) ? "El enlace anterior había caducado" : "Enlace renovado");
  revalidatePath("/admin/solicitudes");
  return { status: "ok", message: `Nuevo enlace enviado a ${a.email}.` };
}

export async function rejectApplication(id: string, reason: string): Promise<FormState> {
  const me = await requireAdmin();
  const a = await get("application", id);
  if (!a || a.status === "firmada") return { status: "error", message: "No se puede rechazar esta solicitud." };
  await update("application", id, { status: "rechazada", rejectedAt: new Date().toISOString(), token: undefined });
  await logActivity(me, "solicitud.rechazar", `Solicitud ${a.company} (${a.id})`, reason.trim().slice(0, 500) || undefined);
  const t = APP_MAIL[appLang(a)];
  await notify(a.email, "sencillo", {
    lang: appLang(a),
    subject: t.rejectSubject,
    heading: t.rejectHeading,
    body: t.rejectBody(a.company) + (reason.trim() ? `\n\n${reason.trim().slice(0, 1000)}` : "") + `\n\n${t.rejectQuestions}`,
  }, a.firstName, { partner: true });
  revalidatePath("/admin/solicitudes");
  return { status: "ok", message: "Solicitud rechazada y aviso enviado." };
}

// ---------------------------------------------------------------- 3. contract + activation

export async function signContract(_p: FormState, fd: FormData): Promise<FormState> {
  const token = s(fd, "t", 100);
  const a = await findApplicationByToken(token);
  if (!a || a.status !== "aprobada") return { status: "error", message: "link" };
  if (linkExpired(a)) return { status: "error", message: "expired" };
  const f = {
    empresa: s(fd, "legalName", 160), cif: s(fd, "taxId", 20).toUpperCase().replace(/[\s-]/g, ""), direccion: s(fd, "fiscalAddress", 250),
    representante: s(fd, "signerName", 120), dni: s(fd, "signerId", 20).toUpperCase().replace(/[\s-]/g, ""), iban: normalizeIban(s(fd, "iban", 40)),
  };
  const values = { ...f, iban: s(fd, "iban", 40) };
  if (f.empresa.length < 2) return { status: "error", field: "legalName", values };
  if (!validTaxId(f.cif)) return { status: "error", field: "taxId", values };
  if (f.direccion.length < 8) return { status: "error", field: "fiscalAddress", values };
  if (f.representante.length < 4) return { status: "error", field: "signerName", values };
  if (!validTaxId(f.dni)) return { status: "error", field: "signerId", values };
  if (f.iban && !validIban(f.iban)) return { status: "error", field: "iban", values }; // optional, as in the old contract (can be added later)
  const signature = String(fd.get("signature") ?? "");
  if (!/^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(signature) || signature.length < 1500 || signature.length > 400_000) return { status: "error", field: "signature", values };
  // The partner chooses the password of the account here (login: email + password; "link" login still works).
  const password = String(fd.get("password") ?? "");
  const pwProblem = passwordProblem(password, String(fd.get("password2") ?? ""));
  if (pwProblem) return { status: "error", field: pwProblem === "mismatch" ? "password2" : "password", message: pwProblem, values };
  if (fd.get("accept") !== "on") return { status: "error", field: "accept", values };

  const { ip, ua } = await clientInfo();
  if (limited(`sign:${ip}`, 10, 60 * 60_000)) return { status: "error", message: "rate", values };
  const text = await contractText(f, undefined, a.commission);
  const signedAt = new Date().toISOString();
  const contract = { version: CONTRACT_VERSION, textHash: hashText(text), text, legalName: f.empresa, taxId: f.cif, fiscalAddress: f.direccion, iban: f.iban, signerName: f.representante, signerId: f.dni, signature, ip, userAgent: ua, signedAt };

  const vendorSlug = await activatePartner(a, f.empresa, password);
  await update("application", a.id, { status: "firmada", contract, vendorSlug, token: undefined });
  await logActivity({ email: a.email, name: f.representante, role: "colaborador" }, "contrato.firmar", `Contrato ${a.company} (${a.id})`, { version: CONTRACT_VERSION, ip, comision: a.commission ?? DEFAULT_COMMISSION, negocio: vendorSlug });

  const t = APP_MAIL[appLang(a)];
  await notify(a.email, "negocios", {
    lang: appLang(a),
    subject: t.welcomeSubject,
    heading: t.welcomeHeading,
    body: t.welcomeBody({ company: a.company, email: a.email, iban: !!f.iban }),
    ctaLabel: t.welcomeCta,
    ctaUrl: `${SITE.url}${lp(appLang(a), "/acceder")}?next=%2Fpanel`,
  }, a.firstName);
  // The signed contract goes to the admin inbox as a PDF attachment (also downloadable in Admin › Solicitudes).
  let attachments: { filename: string; content: string }[] | undefined;
  try {
    attachments = [{ filename: contractFileName(a, contract), content: Buffer.from(await signedContractPdf(a, contract)).toString("base64") }];
  } catch (e) {
    console.error("[contract] PDF for the admin email failed:", e);
  }
  await notifyAdmin(
    `Contrato firmado: ${a.company}`,
    `${f.representante} (DNI ${f.dni}) ha firmado el contrato ${CONTRACT_VERSION} en nombre de ${f.empresa} (${f.cif}).\n\nLa cuenta del colaborador está activa.${attachments ? "\n\nTe adjuntamos el contrato firmado en PDF." : ""}`,
    "Ver el contrato",
    `${SITE.url}/admin/solicitudes/${a.id}`,
    attachments,
  );
  return { status: "ok" };
}

/** Creates the business + the owner's account. Returns the vendor slug. */
async function activatePartner(a: PartnerApplication, legalName: string, password: string): Promise<string> {
  let slug = slugify(a.company) || a.id;
  if (vendors.some((v) => v.slug === slug)) slug = `${slug}-${a.id.slice(-4)}`;
  const zone = guessZone(a.city);
  if (supabaseEnabled && process.env.SUPABASE_SERVICE_ROLE_KEY) {
    const db = createAdminClient();
    const { data: v, error } = await db
      .from("vendors")
      .insert({ slug, name: a.company, category: a.sector, zone, address: [a.address, a.zip, a.city].filter(Boolean).join(", "), phone: a.phone, web: a.web || null, instagram: a.instagram || null, facebook: a.facebook || null, description: a.description, status: "activo", commission: a.commission ?? DEFAULT_COMMISSION, tax_name: legalName })
      .select("id")
      .single();
    if (error) throw new Error(error.message);
    const { data: created } = await db.auth.admin.createUser({ email: a.email, password, email_confirm: true, user_metadata: { name: `${a.firstName} ${a.lastName}`.trim() } });
    let uid = created?.user?.id;
    if (!uid) {
      // Existing account (e.g. a customer): the contract link proves the inbox, so the chosen password is set on it.
      const { data: all } = await db.auth.admin.listUsers({ perPage: 1000 });
      uid = all?.users.find((u) => u.email?.toLowerCase() === a.email)?.id;
      if (uid) {
        const { error: pwErr } = await db.auth.admin.updateUserById(uid, { password });
        if (pwErr) console.error("[contract] setting the password failed:", pwErr.message);
      }
    }
    if (uid) await db.from("profiles").upsert({ id: uid, name: `${a.firstName} ${a.lastName}`.trim(), role: "colaborador", vendor_id: v.id, city: a.city });
    await refreshCatalog(true); // the new business is in the catalogue (panel, partner page) right away
    return slug;
  }
  // Preview: add to the in-memory catalogue so the demo login and the dashboard work right away.
  const vendor: Vendor = {
    slug, name: a.company, category: a.sector, zone, address: [a.address, a.zip, a.city].filter(Boolean).join(", "), phone: a.phone,
    web: a.web || undefined, instagram: a.instagram || undefined, facebook: a.facebook || undefined, description: a.description,
    rating: 0, reviews: 0, status: "activo", commission: a.commission ?? DEFAULT_COMMISSION, joined: new Date().toISOString().slice(0, 10), languages: ["Español"], hours: "",
  };
  vendors.push(vendor);
  setPreviewPassword(a.email, password);
  if (!users.some((u) => u.email === a.email)) users.push({ id: `u-${a.id}`, name: `${a.firstName} ${a.lastName}`.trim(), email: a.email, role: "colaborador", vendor: slug, createdAt: vendor.joined, city: a.city });
  return slug;
}

const ZONE_BY_CITY: [RegExp, string][] = [
  [/adeje|fañabé|duque|san eugenio|torviscas/i, "costa-adeje"], [/américas|americas|arona|cristianos/i, "playa-de-las-americas"],
  [/médano|medano|granadilla/i, "el-medano"], [/orotava/i, "la-orotava"], [/puerto de la cruz/i, "puerto-de-la-cruz"],
  [/laguna/i, "la-laguna"], [/santa cruz/i, "santa-cruz-de-tenerife"],
];
const guessZone = (city: string) => ZONE_BY_CITY.find(([re]) => re.test(city))?.[1] ?? "santa-cruz-de-tenerife";

// ---------------------------------------------------------------- 4. offers

const FIELD_KEYS = ["title", "summary", "price", "originalPrice", "validityDays", "category", "zone", "image", "images", "publishAt", "includes", "conditions", "days", "stock"] as const;
const pickFields = (o: OfferFields): OfferFields => Object.fromEntries(FIELD_KEYS.map((k) => [k, o[k]])) as unknown as OfferFields;

/**
 * New offer, edit of a live offer (form field "revisionOf": stored as a pending revision, the live offer
 * stays online unchanged until staff approves) or a fixed rejected submission ("resubmit": rechazada → pendiente).
 */
export async function submitOffer(_p: FormState, fd: FormData): Promise<FormState> {
  const u = await getUser();
  if (!u || u.role !== "colaborador" || !u.vendor) return { status: "error", message: "Solo el titular del negocio puede crear ofertas." };
  const vendor = vendors.find((v) => v.slug === u.vendor);
  if (!vendorCanSell(vendor)) return { status: "error", message: "Tu negocio está dado de baja: no se pueden enviar ofertas. Escríbenos a info@vengapass.com para reactivarlo." };
  const lines = (k: string) => s(fd, k, 3000).split("\n").map((x) => x.trim()).filter(Boolean).slice(0, 20);
  const rawImages = fd.getAll("images").map((x) => String(x).trim()).filter(Boolean);
  if (rawImages.length > MAX_OFFER_IMAGES) return { status: "error", message: `Máximo ${MAX_OFFER_IMAGES} fotos por oferta.` };
  // Only our own storage (uploads) and the known photo hosts: a foreign host would see every admin and customer who views it.
  if (rawImages.some((x) => x.length > 500 || !/^https:\/\/\S+$/.test(x) || unoptimizedSrc(x))) return { status: "error", message: "Sube las fotos desde tu equipo: no se admiten enlaces a otras webs." };
  const images = [...new Set(rawImages)];
  const publishRaw = s(fd, "publishAt", 10);
  const today = todayCanary();
  if (publishRaw && (!/^\d{4}-\d{2}-\d{2}$/.test(publishRaw) || Number.isNaN(Date.parse(publishRaw)))) return { status: "error", message: "La fecha de publicación no es válida." };
  if (publishRaw && publishRaw > todayCanary(new Date(Date.now() + 365 * 86_400_000))) return { status: "error", message: "Puedes programar una oferta como máximo con un año de antelación." };
  const f: OfferFields = {
    title: s(fd, "title", 110), summary: s(fd, "summary", 400), price: Number(fd.get("price")), originalPrice: Number(fd.get("originalPrice")),
    validityDays: Math.min(90, Math.max(7, Number(fd.get("validityDays")) || 90)) /* contract 3.2: max 3 months */, category: s(fd, "category", 30) as CategorySlug, zone: s(fd, "zone", 60),
    image: images[0] ?? "", images, publishAt: publishRaw && publishRaw > today ? publishRaw : undefined, includes: lines("includes"), conditions: lines("conditions"), days: fd.getAll("days").map(String).slice(0, 7),
    stock: Number(fd.get("stock")) > 0 ? Number(fd.get("stock")) : undefined,
  };
  if (f.title.length < 8 || f.summary.length < 10) return { status: "error", message: "Completa el título y el resumen." };
  if (!(f.price > 0) || !(f.originalPrice >= f.price)) return { status: "error", message: "El precio Vengapass debe ser mayor que 0 y no superar el precio normal." };
  if (!CATS.has(f.category)) return { status: "error", message: "Elige una categoría." };

  const revisionOf = Number(fd.get("revisionOf")) || undefined;
  const resubmit = s(fd, "resubmit", 60) || undefined;
  const all = await list("offer");
  let o: OfferSubmission;
  let kind: "nueva" | "cambios" | "reenvio";

  if (revisionOf) {
    const live = findOffer(revisionOf);
    if (!live || live.vendor !== u.vendor) return { status: "error", message: "No encontramos esa oferta." };
    if (live.status === "archivada") return { status: "error", message: "La oferta está archivada y no se puede editar." };
    // An offer that is already on sale cannot be pushed back to a later date (only offers not live yet are scheduled).
    if (f.publishAt && onSale(live)) return { status: "error", message: "Esta oferta ya está a la venta: no se puede programar para otra fecha. Si quieres retirarla, páusala." };
    const previous = offerFields(live);
    if (!f.images?.length) { f.images = previous.images; f.image = previous.image; } // no photos sent: keep the current ones
    if (FIELD_KEYS.every((k) => JSON.stringify(previous[k]) === JSON.stringify(f[k]))) return { status: "error", message: "No has cambiado nada." };
    // One open revision per offer: a new edit replaces the pending one.
    const open = all.find((x) => x.revisionOf === revisionOf && x.status === "pendiente");
    o = { ...(open ?? { id: newId("rev"), status: "pendiente" as const }), createdAt: new Date().toISOString(), vendorSlug: u.vendor, vendorName: vendor?.name ?? u.vendor, ownerEmail: u.email, ...f, revisionOf, previous, publishedSlug: live.slug, note: undefined };
    if (open) await update("offer", open.id, o);
    else await insert("offer", o);
    kind = "cambios";
  } else if (resubmit) {
    const prev = all.find((x) => x.id === resubmit);
    if (!prev || prev.vendorSlug !== u.vendor || prev.status !== "rechazada") return { status: "error", message: "Esta oferta ya no se puede reenviar." };
    const live = prev.revisionOf ? findOffer(prev.revisionOf) : undefined;
    if (prev.revisionOf && (!live || live.status === "archivada")) return { status: "error", message: "La oferta original ya no existe o está archivada." };
    o = (await update("offer", prev.id, { ...f, status: "pendiente", resubmittedAt: new Date().toISOString(), note: undefined, previous: live ? offerFields(live) : undefined }))!;
    kind = prev.revisionOf ? "cambios" : "reenvio";
  } else {
    o = { id: newId("off"), createdAt: new Date().toISOString(), status: "pendiente", vendorSlug: u.vendor, vendorName: vendor?.name ?? u.vendor, ownerEmail: u.email, ...f };
    await insert("offer", o);
    kind = "nueva";
  }

  const isChange = kind === "cambios";
  // An admin editing from the partner's panel is the reviewer too: publish straight away (the business gets
  // the usual "published" email with a note) instead of queueing it for review.
  if (u.impersonating) {
    const r = await reviewOffer(o.id, "publicada", "Cambios hechos por el equipo de Vengapass.");
    revalidatePath("/panel/ofertas");
    return r.status === "ok" ? { status: "ok", message: isChange ? "Cambios publicados (como administrador)." : "Oferta publicada (como administrador)." } : r;
  }
  await mailPartner(u.vendor, {
    es: {
      subject: isChange ? `Cambios recibidos: ${o.title}` : `Oferta recibida: ${o.title}`,
      heading: isChange ? "Hemos recibido los cambios de tu oferta" : "Hemos recibido tu oferta",
      body: isChange
        ? `Hola {{nombre}},\n\nLos cambios de «${o.title}» se han recibido correctamente y están pendientes de revisión. Mientras tanto la oferta sigue publicada tal y como estaba.\n\nTe avisaremos por email en cuanto los publiquemos.`
        : `Hola {{nombre}},\n\nTu oferta «${o.title}» se ha recibido correctamente y está pendiente de revisión. Normalmente la revisamos en un máximo de 24 horas hábiles.\n\nTe avisaremos por email en cuanto esté publicada.`,
      ctaLabel: "Ver mis ofertas",
    },
    en: {
      subject: isChange ? `Changes received: ${o.title}` : `Offer received: ${o.title}`,
      heading: isChange ? "We have received the changes to your offer" : "We have received your offer",
      body: isChange
        ? `Hi {{nombre}},\n\nThe changes to “${o.title}” have been received and are waiting for review. Meanwhile the offer stays online as it was.\n\nWe will email you as soon as they are published.`
        : `Hi {{nombre}},\n\nYour offer “${o.title}” has been received and is waiting for review. We usually review offers within 24 business hours.\n\nWe will email you as soon as it is published.`,
      ctaLabel: "See my offers",
    },
  }, "/panel/ofertas", u.email);
  await notifyAdmin(
    isChange ? `Cambios de oferta para revisar: ${o.title}` : `Oferta para revisar: ${o.title}`,
    isChange
      ? `${o.vendorName} ha editado una oferta publicada: ${o.title}\n\nLa versión actual sigue online hasta que publiques los cambios.`
      : `${o.vendorName} ha ${kind === "reenvio" ? "corregido y reenviado" : "enviado"} una oferta: ${o.title}\n\n${o.price} € (antes ${o.originalPrice} €), validez ${o.validityDays} días.`,
    "Revisar la oferta",
    `${SITE.url}/admin/ofertas`,
  );
  revalidatePath("/panel/ofertas");
  revalidatePath("/admin/ofertas");
  return {
    status: "ok",
    message: isChange
      ? "Cambios enviados a revisión. La oferta sigue publicada sin cambios hasta que los aprobemos."
      : "Oferta enviada a revisión. Te avisamos por email cuando esté publicada.",
  };
}

export async function reviewOffer(id: string, decision: "publicada" | "rechazada", note: string): Promise<FormState> {
  const me = await requireStaff();
  if (decision !== "publicada" && decision !== "rechazada") return { status: "error", message: "Decisión no válida." };
  const o = await get("offer", id);
  if (!o || o.status !== "pendiente") return { status: "error", message: "La oferta ya no está pendiente." };
  const n = note.trim().slice(0, 1000);
  const isChange = !!o.revisionOf;
  let publishedSlug = o.publishedSlug;
  if (decision === "publicada") {
    if (isChange) {
      const live = findOffer(o.revisionOf!);
      if (!live || live.status === "archivada") return { status: "error", message: "La oferta original ya no existe o está archivada." };
      await applyOfferFields(live, pickFields(o));
      publishedSlug = live.slug;
    } else {
      try {
        publishedSlug = await publishOffer(o);
      } catch (e) {
        return { status: "error", message: `No se pudo publicar la oferta: ${e instanceof Error ? e.message : "error de base de datos"}. La solicitud sigue pendiente.` };
      }
    }
  }
  await update("offer", id, { status: decision, note: n || undefined, publishedSlug, reviewedAt: new Date().toISOString() });
  await logActivity(me, `oferta.${isChange ? "cambios_" : ""}${decision === "publicada" ? "publicar" : "rechazar"}`, `Oferta «${o.title}» de ${o.vendorName} (${o.id})`, n || undefined);
  const noteEs = n ? `\n\nNota del equipo: ${n}` : "";
  const noteEn = n ? `\n\nNote from the team: ${n}` : "";
  const why = n ? `\n\nMotivo: ${n}` : "";
  const whyEn = n ? `\n\nReason: ${n}` : "";
  const scheduled = decision === "publicada" && !!o.publishAt && o.publishAt > todayCanary();
  const m =
    scheduled
      ? {
          es: { subject: `Oferta aprobada y programada: ${o.title}`, heading: "Tu oferta está aprobada y programada 🗓️", body: `Hemos revisado «${o.title}» y queda programada: se publicará en VENGA!PASS el ${fmtDate(o.publishAt!)} (hora de Canarias). Hasta ese día no se ve ni se puede comprar.${noteEs}`, ctaLabel: "Ver mis ofertas" },
          en: { subject: `Offer approved and scheduled: ${o.title}`, heading: "Your offer is approved and scheduled 🗓️", body: `We have reviewed “${o.title}” and it is scheduled: it goes live on VENGA!PASS on ${fmtDate(o.publishAt!, "en")} (Canary time). Until then it is not shown or sold.${noteEn}`, ctaLabel: "See my offers" },
        }
      : decision === "publicada"
      ? isChange
        ? {
            es: { subject: `Cambios publicados: ${o.title}`, heading: "Los cambios de tu oferta ya están publicados", body: `Hemos revisado los cambios de «${o.title}» y ya se ven en VENGA!PASS. Los bonos ya vendidos mantienen sus condiciones.${noteEs}`, ctaLabel: "Ver la oferta" },
            en: { subject: `Changes published: ${o.title}`, heading: "The changes to your offer are live", body: `We have reviewed the changes to “${o.title}” and they are now live on VENGA!PASS. Vouchers already sold keep their conditions.${noteEn}`, ctaLabel: "See the offer" },
          }
        : {
            es: { subject: `Oferta aprobada y publicada: ${o.title}`, heading: "¡Tu oferta ha sido revisada y publicada! 🌟", body: `Después de revisar «${o.title}», te confirmamos que está publicada en VENGA!PASS. Ya aparece en el mapa de ofertas y en el buscador.\n\n¡Esperamos que sea un éxito en ventas! Cuando un cliente la compre lo verás en tu panel.${noteEs}`, ctaLabel: "Ver la oferta" },
            en: { subject: `Offer approved and published: ${o.title}`, heading: "Your offer has been reviewed and published! 🌟", body: `We have reviewed “${o.title}” and it is now live on VENGA!PASS, on the offer map and in search.\n\nWe hope it sells well! You will see every purchase in your dashboard.${noteEn}`, ctaLabel: "See the offer" },
          }
      : isChange
        ? {
            es: { subject: `Cambios no publicados: ${o.title}`, heading: "Revisa los cambios de tu oferta", body: `Hemos revisado los cambios de «${o.title}» y por ahora no podemos publicarlos. La oferta sigue publicada como estaba.${why}\n\nPuedes corregirlos y reenviarlos desde tu panel.`, ctaLabel: "Ir a mis ofertas" },
            en: { subject: `Changes not published: ${o.title}`, heading: "Please review the changes to your offer", body: `We have reviewed the changes to “${o.title}” and cannot publish them for now. The offer stays online as it was.${whyEn}\n\nYou can fix them and send them again from your dashboard.`, ctaLabel: "Go to my offers" },
          }
        : {
            es: { subject: `Tu oferta necesita cambios: ${o.title}`, heading: "Revisa tu oferta", body: `Hemos revisado «${o.title}» y por ahora no podemos publicarla.${why}\n\nPuedes corregirla y reenviarla desde tu panel (Mis ofertas › Corregir y reenviar).`, ctaLabel: "Ir a mis ofertas" },
            en: { subject: `Your offer needs changes: ${o.title}`, heading: "Please review your offer", body: `We have reviewed “${o.title}” and cannot publish it for now.${whyEn}\n\nYou can fix it and send it again from your dashboard (My offers › Fix and resend).`, ctaLabel: "Go to my offers" },
          };
  await mailPartner(o.vendorSlug, m, decision === "publicada" && !scheduled ? `/producto/${publishedSlug}` : "/panel/ofertas", o.ownerEmail);
  revalidatePath("/admin/ofertas");
  revalidatePath("/panel/ofertas");
  if (decision === "publicada") revalidatePath("/[lang]", "layout"); // shop, category and zone listings
  const what = isChange ? "Cambios" : "Oferta";
  if (scheduled) return { status: "ok", message: `${what} aprobad${isChange ? "os" : "a"} y programad${isChange ? "os" : "a"} para el ${fmtDate(o.publishAt!)}. Negocio avisado.` };
  return { status: "ok", message: decision === "publicada" ? `${what} publicad${isChange ? "os" : "a"} y negocio avisado.` : `${what} rechazad${isChange ? "os" : "a"} y negocio avisado.` };
}

async function publishOffer(o: OfferSubmission): Promise<string> {
  let slug = slugify(o.title);
  if (offers.some((x) => x.slug === slug)) slug = `${slug}-${o.id.slice(-4)}`;
  const sections = offerSections(o);
  const gallery = offerImages(o);
  const images = gallery.length ? gallery : ["https://images.unsplash.com/photo-1519046904884-53103b34b206?w=1200&q=75&auto=format&fit=crop"];
  const publishAt = o.publishAt && o.publishAt > todayCanary() ? o.publishAt : undefined;
  if (supabaseEnabled && process.env.SUPABASE_SERVICE_ROLE_KEY) {
    const db = createAdminClient();
    const { data: v, error: vErr } = await db.from("vendors").select("id").eq("slug", o.vendorSlug).maybeSingle();
    if (vErr) throw new Error(vErr.message);
    if (!v?.id) throw new Error(`el negocio ${o.vendorSlug} no existe en la base de datos`);
    const row = { vendor_id: v.id, category: o.category, zones: [o.zone], title: o.title, short_title: o.title.slice(0, 60), summary: o.summary, sections, conditions: o.conditions, images, price: o.price, original_price: o.originalPrice, validity_days: o.validityDays, stock: o.stock ?? null, status: "publicada", ...(publishAt ? { publish_at: publishAt } : {}) };
    // The slug may already be taken by an offer that only exists in the database: retry with a suffix.
    for (const candidate of [slug, `${slugify(o.title)}-${o.id.slice(-4)}`, `${slugify(o.title)}-${Date.now().toString(36)}`]) {
      const { error } = await db.from("offers").insert({ ...row, slug: candidate });
      if (!error) {
        await refreshCatalog(true); // the shop and the offer page see it right away
        return candidate;
      }
      if (error.code !== "23505") throw new Error(error.message);
    }
    throw new Error("no hay un slug libre para la oferta");
  }
  const offer: Offer = {
    id: Math.max(...offers.map((x) => x.id)) + 1, slug, title: o.title, shortTitle: o.title.slice(0, 60), vendor: o.vendorSlug, category: o.category, zones: [o.zone],
    images, price: o.price, originalPrice: o.originalPrice, validityDays: o.validityDays, summary: o.summary, sections, conditions: o.conditions,
    tags: [], sold: 0, rating: 0, reviews: 0, stock: o.stock, status: "publicada", createdAt: new Date().toISOString().slice(0, 10), publishAt,
  };
  offers.push(offer);
  return slug;
}

/**
 * Pause / reactivate / archive a live offer, by its owner or by staff.
 * archivada (only from pausada): hidden everywhere; vouchers already sold stay valid and redeemable.
 * Staff can restore an archived offer to pausada. Reactivating needs an active business.
 */
export async function setOfferStatus(offerId: number, to: "publicada" | "pausada" | "archivada"): Promise<FormState> {
  const u = await getUser();
  const o = findOffer(offerId);
  if (!u || !o) return { status: "error", message: "Oferta no encontrada." };
  const isStaff = u.role === "admin" || u.role === "editor";
  if (!isStaff && !(u.role === "colaborador" && u.vendor === o.vendor)) return { status: "error", message: "No puedes cambiar esta oferta." };
  const from = o.status;
  const allowed =
    (to === "pausada" && (from === "publicada" || (isStaff && from === "archivada"))) ||
    (to === "publicada" && (from === "pausada" || (isStaff && (from === "pendiente" || from === "borrador")))) ||
    (to === "archivada" && from === "pausada");
  if (!allowed) return { status: "error", message: to === "archivada" ? "Solo se pueden archivar ofertas pausadas. Páusala primero." : "Ese cambio de estado no es posible." };
  if (to === "publicada" && !vendorCanSell(findVendor(o.vendor))) return { status: "error", message: "El negocio está dado de baja: sus ofertas no se pueden publicar." };
  await setOfferLiveStatus(o, to);
  if (isStaff || to === "archivada") await logActivity(u, to === "archivada" ? "oferta.archivar" : "oferta.estado", `Oferta «${o.shortTitle}» (${o.id})`, `${from} → ${to}${isStaff ? "" : " (por el negocio)"}`);
  revalidatePath("/panel/ofertas");
  revalidatePath("/admin/ofertas");
  revalidatePath("/[lang]", "layout");
  const msg = { publicada: "Oferta activada.", pausada: from === "archivada" ? "Oferta restaurada (pausada)." : "Oferta pausada.", archivada: "Oferta archivada. Los bonos vendidos siguen siendo válidos." };
  return { status: "ok", message: msg[to] };
}

// ---------------------------------------------------------------- 5. customer feedback

export async function submitFeedback(_p: FormState, fd: FormData): Promise<FormState> {
  const v = { vendorSlug: s(fd, "vendor", 120), orderId: s(fd, "orderId", 40), rating: Number(fd.get("rating")), comment: s(fd, "comment", 2000), name: s(fd, "name", 80), email: s(fd, "email", 200).toLowerCase() };
  if (fd.get("website")) return { status: "ok" };
  const values = { ...v, rating: String(v.rating) };
  if (!vendors.some((x) => x.slug === v.vendorSlug)) return { status: "error", field: "vendor", values };
  if (!(v.rating >= 1 && v.rating <= 5)) return { status: "error", field: "rating", values };
  if (v.comment.length < 10) return { status: "error", field: "comment", values };
  if (v.name.length < 2 || !EMAIL_RE.test(v.email)) return { status: "error", field: "email", values };
  const { ip } = await clientInfo();
  if (limited(`fb:${ip}`, 5, 60 * 60_000)) return { status: "error", message: "rate", values };
  const f: Feedback = { id: newId("fb"), createdAt: new Date().toISOString(), status: "nueva", lang: formLang(fd), ...v, orderId: v.orderId || undefined };
  await insert("feedback", f);
  const vname = vendors.find((x) => x.slug === v.vendorSlug)?.name;
  await notifyAdmin(`Nueva opinión (${v.rating}★): ${vname}`, `${v.name} (${v.email}) ha dejado una opinión sobre ${vname}:\n\n«${v.comment}»`, "Moderar opiniones", `${SITE.url}/admin/opiniones`);
  return { status: "ok" };
}

export async function moderateFeedback(id: string, status: "publicada" | "oculta"): Promise<FormState> {
  const me = await requireStaff();
  if (status !== "publicada" && status !== "oculta") return { status: "error", message: "Estado no válido." };
  const f = await update("feedback", id, { status });
  if (!f) return { status: "error", message: "No encontrada." };
  await logActivity(me, "opinion.moderar", `Opinión de ${f.name} sobre ${vendors.find((v) => v.slug === f.vendorSlug)?.name ?? f.vendorSlug} (${f.id})`, `${f.rating}★ → ${status}`);
  await applyRatings(true); // published opinions count for the vendor's rating
  revalidatePath("/admin/opiniones");
  revalidatePath("/[lang]", "layout");
  return { status: "ok", message: status === "publicada" ? "Opinión publicada." : "Opinión oculta." };
}

// ---------------------------------------------------------------- 6. payout IBAN (can be added after signing)

export async function savePayoutIban(_p: FormState, fd: FormData): Promise<FormState> {
  const u = await getUser();
  if (!u || u.role !== "colaborador" || !u.vendor) return { status: "error", message: "Solo el titular del negocio puede cambiar el IBAN." };
  const iban = normalizeIban(s(fd, "iban", 40));
  if (!validIban(iban)) return { status: "error", field: "iban", message: "El IBAN no es válido. Revisa los dígitos." };
  const a = (await list("application")).find((x) => x.vendorSlug === u.vendor);
  if (!a) return { status: "error", message: "No encontramos el contrato de tu negocio. Escríbenos a info@vengapass.com." };
  await update("application", a.id, { payoutIban: iban });
  await notifyAdmin(`IBAN actualizado: ${a.company}`, `${u.name} ha guardado un IBAN para las liquidaciones: ${maskIban(iban)}.`, "Ver la ficha", `${SITE.url}/admin/solicitudes/${a.id}`);
  revalidatePath("/panel/pagos");
  return { status: "ok", message: `IBAN guardado (${maskIban(iban)}).` };
}

// ---------------------------------------------------------------- 7. per-partner commission (contract clause 5: "libremente negociado")

export async function setApplicationCommission(id: string, _p: FormState, fd: FormData): Promise<FormState> {
  const me = await requireAdmin();
  const a = await get("application", id);
  if (!a) return { status: "error", message: "Solicitud no encontrada." };
  if (a.status === "firmada") return { status: "error", message: "El contrato ya está firmado con esta comisión. Para cambiarla hace falta un contrato nuevo." };
  const n = Number(String(fd.get("commission") ?? "").replace(",", "."));
  if (!Number.isFinite(n) || n < 0 || n > 100) return { status: "error", field: "commission", message: "Indica un porcentaje entre 0 y 100." };
  const commission = Math.round(n * 10) / 10;
  await update("application", id, { commission });
  await logActivity(me, "solicitud.comision", `Solicitud ${a.company} (${a.id})`, `${a.commission ?? DEFAULT_COMMISSION} % → ${commission} %`);
  revalidatePath(`/admin/solicitudes/${id}`);
  revalidatePath("/admin/solicitudes");
  return { status: "ok", message: `Comisión guardada: ${commission} %. Se aplicará en el contrato que firme el negocio.` };
}

// ---------------------------------------------------------------- original signed contract PDF

/** Admin: store the original signed contract PDF of an application (served instead of the generated one). */
export async function uploadContractPdf(id: string, _p: FormState, fd: FormData): Promise<FormState> {
  const me = await requireAdmin();
  const a = await get("application", id);
  if (!a?.contract) return { status: "error", message: "Esta solicitud no tiene contrato firmado." };
  const file = fd.get("file");
  if (!(file instanceof File) || !file.size) return { status: "error", message: "Elige el PDF." };
  if (file.size > 10 * 1024 * 1024) return { status: "error", message: "El PDF pesa más de 10 MB." };
  const buf = Buffer.from(await file.arrayBuffer());
  if (buf.subarray(0, 5).toString() !== "%PDF-") return { status: "error", message: "El archivo no es un PDF." };
  try {
    const { path, hash } = await storeOriginalContract(a.id, buf);
    await update("application", a.id, { contract: { ...a.contract, pdfPath: path, pdfHash: hash } });
    await logActivity(me, "contrato.pdf_original", `Contrato ${a.company} (${a.id})`, { sha256: hash, bytes: buf.length });
  } catch (e) {
    console.error("[contract] original upload:", e);
    return { status: "error", message: "No se pudo guardar el PDF. Inténtalo de nuevo." };
  }
  revalidatePath(`/admin/solicitudes/${id}`);
  return { status: "ok", message: "PDF original guardado. Las descargas del contrato entregan ahora este archivo." };
}

"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef, useState } from "react";
import { CheckCircle2, Eraser, FileSignature } from "lucide-react";
import { signContract, type FormState } from "@/app/actions/partners";
import { useLang } from "@/components/lang";
import { Markdown } from "@/components/md";
import { fillContract } from "@/lib/partners/contract-fill";

const T = {
  es: {
    h1: "Finalizar registro",
    intro: (c: string) => `Último paso para activar ${c}: completa los datos de facturación, revisa el contrato y fírmalo.`,
    data: "Datos de facturación",
    legalName: "Razón social o nombre del titular", taxId: "CIF / NIF", fiscalAddress: "Domicilio fiscal completo",
    signerName: "Nombre y apellidos de quien firma", signerId: "DNI / NIE de quien firma", iban: "IBAN para recibir los pagos (opcional)",
    legalNamePh: "Aventuras Teide S.L.", fiscalAddressPh: "Calle Castillo, 25, 38003 Santa Cruz de Tenerife", signerNamePh: "Ana García Pérez",
    ibanHint: "Puedes añadirlo ahora o más tarde desde tu panel (Pagos). Lo necesitamos para la liquidación mensual.",
    contract: "Contrato de colaboración", sign: "Firma", signHint: "Firma con el dedo o con el ratón dentro del recuadro.", clear: "Borrar",
    accept: "He leído el contrato y lo acepto. Firmo en nombre del negocio indicado.",
    submit: "Firmar y activar mi cuenta", sending: "Firmando…",
    err: {
      legalName: "Indica la razón social.", taxId: "El CIF/NIF no tiene un formato válido.", fiscalAddress: "Indica el domicilio fiscal completo.",
      signerName: "Indica el nombre y apellidos de quien firma.", signerId: "El DNI/NIE no tiene un formato válido.", iban: "El IBAN no es válido. Revisa los dígitos.",
      signature: "Falta la firma.", accept: "Tienes que aceptar el contrato.", link: "El enlace ya no es válido. Puede que el contrato ya esté firmado.", expired: "El enlace ha caducado. Pídenos uno nuevo en info@vengapass.com.", rate: "Demasiados intentos. Prueba más tarde.",
    } as Record<string, string>,
    doneH: "¡Cuenta activada!", doneP: (e: string) => `Hemos enviado a ${e} la confirmación. Entra con ese email para crear tu primera oferta.`, login: "Entrar a mi panel",
    legalNote: "El contrato se firma en español. Se guardan la fecha y hora, tu IP y una huella del texto firmado.",
  },
  en: {
    h1: "Complete registration",
    intro: (c: string) => `Last step to activate ${c}: add your billing details, review the agreement and sign it.`,
    data: "Billing details",
    legalName: "Legal name of the business or owner", taxId: "Tax ID (CIF / NIF)", fiscalAddress: "Full registered address",
    signerName: "Full name of the signatory", signerId: "Signatory's ID (DNI / NIE)", iban: "IBAN for your payouts (optional)",
    legalNamePh: "Aventuras Teide S.L.", fiscalAddressPh: "Calle Castillo, 25, 38003 Santa Cruz de Tenerife", signerNamePh: "Jane Smith",
    ibanHint: "Add it now or later from your dashboard (Payouts). We need it for the monthly payout.",
    contract: "Partnership agreement (Spanish)", sign: "Signature", signHint: "Sign with your finger or mouse inside the box.", clear: "Clear",
    accept: "I have read and accept the agreement. I sign on behalf of the business above.",
    submit: "Sign and activate my account", sending: "Signing…",
    err: {
      legalName: "Enter the legal name.", taxId: "The tax ID format is not valid.", fiscalAddress: "Enter the full registered address.",
      signerName: "Enter the signatory's full name.", signerId: "The ID format is not valid.", iban: "The IBAN is not valid. Check the digits.",
      signature: "Please sign.", accept: "You need to accept the agreement.", link: "This link is no longer valid. The agreement may already be signed.", expired: "This link has expired. Ask us for a new one at info@vengapass.com.", rate: "Too many attempts. Please try later.",
    } as Record<string, string>,
    doneH: "Account activated!", doneP: (e: string) => `We have sent a confirmation to ${e}. Log in with that email to create your first offer.`, login: "Go to my dashboard",
    legalNote: "The agreement is signed in Spanish. We store the date and time, your IP and a fingerprint of the signed text.",
  },
  fr: {
    h1: "Finaliser l'inscription",
    intro: (c: string) => `Dernière étape pour activer ${c} : complétez vos données de facturation, lisez le contrat et signez-le.`,
    data: "Données de facturation",
    legalName: "Raison sociale ou nom du titulaire", taxId: "Numéro fiscal (CIF / NIF)", fiscalAddress: "Adresse fiscale complète",
    signerName: "Nom et prénom du signataire", signerId: "Pièce d'identité du signataire (DNI / NIE)", iban: "IBAN pour recevoir les paiements (facultatif)",
    legalNamePh: "Aventuras Teide S.L.", fiscalAddressPh: "Calle Castillo, 25, 38003 Santa Cruz de Tenerife", signerNamePh: "Marie Dupont",
    ibanHint: "Vous pouvez l'ajouter maintenant ou plus tard depuis votre espace (Versements). Nous en avons besoin pour le versement mensuel.",
    contract: "Contrat de partenariat (en espagnol)", sign: "Signature", signHint: "Signez avec le doigt ou la souris dans le cadre.", clear: "Effacer",
    accept: "J'ai lu le contrat et je l'accepte. Je signe au nom de l'établissement indiqué.",
    submit: "Signer et activer mon compte", sending: "Signature en cours…",
    err: {
      legalName: "Indiquez la raison sociale.", taxId: "Le format du numéro fiscal n'est pas valide.", fiscalAddress: "Indiquez l'adresse fiscale complète.",
      signerName: "Indiquez le nom et le prénom du signataire.", signerId: "Le format de la pièce d'identité n'est pas valide.", iban: "L'IBAN n'est pas valide. Vérifiez les chiffres.",
      signature: "La signature est manquante.", accept: "Vous devez accepter le contrat.", link: "Ce lien n'est plus valide. Le contrat a peut-être déjà été signé.", expired: "Ce lien a expiré. Demandez-nous-en un nouveau à info@vengapass.com.", rate: "Trop de tentatives. Veuillez réessayer plus tard.",
    } as Record<string, string>,
    doneH: "Compte activé !", doneP: (e: string) => `Nous avons envoyé une confirmation à ${e}. Connectez-vous avec cette adresse pour créer votre première offre.`, login: "Accéder à mon espace",
    legalNote: "Le contrat est signé en espagnol. Nous enregistrons la date et l'heure, votre adresse IP et une empreinte du texte signé.",
  },
  de: {
    h1: "Registrierung abschließen",
    intro: (c: string) => `Letzter Schritt zur Aktivierung von ${c}: Ergänzen Sie Ihre Rechnungsdaten, prüfen Sie den Vertrag und unterzeichnen Sie ihn.`,
    data: "Rechnungsdaten",
    legalName: "Firmenname oder Name des Inhabers", taxId: "Steuernummer (CIF / NIF)", fiscalAddress: "Vollständige Geschäftsanschrift",
    signerName: "Vor- und Nachname des Unterzeichners", signerId: "Ausweisnummer des Unterzeichners (DNI / NIE)", iban: "IBAN für Ihre Auszahlungen (optional)",
    legalNamePh: "Aventuras Teide S.L.", fiscalAddressPh: "Calle Castillo, 25, 38003 Santa Cruz de Tenerife", signerNamePh: "Anna Müller",
    ibanHint: "Sie können sie jetzt oder später in Ihrem Partnerbereich (Auszahlungen) hinterlegen. Wir benötigen sie für die monatliche Auszahlung.",
    contract: "Partnervertrag (auf Spanisch)", sign: "Unterschrift", signHint: "Unterschreiben Sie mit dem Finger oder der Maus im Feld.", clear: "Löschen",
    accept: "Ich habe den Vertrag gelesen und akzeptiere ihn. Ich unterzeichne im Namen des angegebenen Betriebs.",
    submit: "Unterzeichnen und Konto aktivieren", sending: "Wird unterzeichnet…",
    err: {
      legalName: "Bitte geben Sie den Firmennamen an.", taxId: "Die Steuernummer hat kein gültiges Format.", fiscalAddress: "Bitte geben Sie die vollständige Geschäftsanschrift an.",
      signerName: "Bitte geben Sie den vollständigen Namen des Unterzeichners an.", signerId: "Die Ausweisnummer hat kein gültiges Format.", iban: "Die IBAN ist ungültig. Bitte prüfen Sie die Ziffern.",
      signature: "Die Unterschrift fehlt.", accept: "Sie müssen den Vertrag akzeptieren.", link: "Dieser Link ist nicht mehr gültig. Möglicherweise wurde der Vertrag bereits unterzeichnet.", expired: "Dieser Link ist abgelaufen. Fordern Sie unter info@vengapass.com einen neuen an.", rate: "Zu viele Versuche. Bitte versuchen Sie es später erneut.",
    } as Record<string, string>,
    doneH: "Konto aktiviert!", doneP: (e: string) => `Wir haben eine Bestätigung an ${e} gesendet. Melden Sie sich mit dieser E-Mail-Adresse an, um Ihr erstes Angebot zu erstellen.`, login: "Zu meinem Partnerbereich",
    legalNote: "Der Vertrag wird auf Spanisch unterzeichnet. Wir speichern Datum und Uhrzeit, Ihre IP-Adresse und einen Fingerabdruck (Hash) des unterzeichneten Textes.",
  },
  it: {
    h1: "Completa la registrazione",
    intro: (c: string) => `Ultimo passaggio per attivare ${c}: completa i dati di fatturazione, leggi il contratto e firmalo.`,
    data: "Dati di fatturazione",
    legalName: "Ragione sociale o nome del titolare", taxId: "Codice fiscale (CIF / NIF)", fiscalAddress: "Domicilio fiscale completo",
    signerName: "Nome e cognome del firmatario", signerId: "Documento d'identità del firmatario (DNI / NIE)", iban: "IBAN per ricevere i pagamenti (facoltativo)",
    legalNamePh: "Aventuras Teide S.L.", fiscalAddressPh: "Calle Castillo, 25, 38003 Santa Cruz de Tenerife", signerNamePh: "Giulia Rossi",
    ibanHint: "Puoi aggiungerlo ora o più tardi dal tuo pannello (Pagamenti). Ci serve per la liquidazione mensile.",
    contract: "Contratto di collaborazione (in spagnolo)", sign: "Firma", signHint: "Firma con il dito o con il mouse all'interno del riquadro.", clear: "Cancella",
    accept: "Ho letto il contratto e lo accetto. Firmo a nome dell'attività indicata.",
    submit: "Firma e attiva il mio account", sending: "Firma in corso…",
    err: {
      legalName: "Indica la ragione sociale.", taxId: "Il formato del codice fiscale non è valido.", fiscalAddress: "Indica il domicilio fiscale completo.",
      signerName: "Indica nome e cognome del firmatario.", signerId: "Il formato del documento d'identità non è valido.", iban: "L'IBAN non è valido. Controlla le cifre.",
      signature: "Manca la firma.", accept: "Devi accettare il contratto.", link: "Il link non è più valido. Forse il contratto è già stato firmato.", expired: "Il link è scaduto. Chiedicene uno nuovo a info@vengapass.com.", rate: "Troppi tentativi. Riprova più tardi.",
    } as Record<string, string>,
    doneH: "Account attivato!", doneP: (e: string) => `Abbiamo inviato la conferma a ${e}. Accedi con questa email per creare la tua prima offerta.`, login: "Vai al mio pannello",
    legalNote: "Il contratto si firma in spagnolo. Vengono registrati data e ora, il tuo IP e un'impronta del testo firmato.",
  },
  ru: {
    h1: "Завершение регистрации",
    intro: (c: string) => `Последний шаг для активации ${c}: заполните платёжные реквизиты, ознакомьтесь с договором и подпишите его.`,
    data: "Платёжные реквизиты",
    legalName: "Название компании или имя владельца", taxId: "Налоговый номер (CIF / NIF)", fiscalAddress: "Полный юридический адрес",
    signerName: "Имя и фамилия подписанта", signerId: "Номер документа подписанта (DNI / NIE)", iban: "IBAN для получения выплат (необязательно)",
    legalNamePh: "Aventuras Teide S.L.", fiscalAddressPh: "Calle Castillo, 25, 38003 Santa Cruz de Tenerife", signerNamePh: "Анна Иванова",
    ibanHint: "Его можно указать сейчас или позже в личном кабинете (раздел «Выплаты»). Он нужен для ежемесячной выплаты.",
    contract: "Договор о сотрудничестве (на испанском)", sign: "Подпись", signHint: "Распишитесь пальцем или мышью внутри рамки.", clear: "Стереть",
    accept: "Я прочитал(а) договор и принимаю его. Подписываю от имени указанного заведения.",
    submit: "Подписать и активировать аккаунт", sending: "Подписываем…",
    err: {
      legalName: "Укажите название компании.", taxId: "Неверный формат налогового номера.", fiscalAddress: "Укажите полный юридический адрес.",
      signerName: "Укажите имя и фамилию подписанта.", signerId: "Неверный формат номера документа.", iban: "Неверный IBAN. Проверьте цифры.",
      signature: "Нет подписи.", accept: "Необходимо принять договор.", link: "Ссылка больше недействительна. Возможно, договор уже подписан.", expired: "Срок действия ссылки истёк. Запросите новую по адресу info@vengapass.com.", rate: "Слишком много попыток. Попробуйте позже.",
    } as Record<string, string>,
    doneH: "Аккаунт активирован!", doneP: (e: string) => `Мы отправили подтверждение на ${e}. Войдите с этим адресом, чтобы создать первое предложение.`, login: "Перейти в личный кабинет",
    legalNote: "Договор подписывается на испанском языке. Мы сохраняем дату и время, ваш IP-адрес и цифровой отпечаток подписанного текста.",
  },
};

type Init = { legalName: string; fiscalAddress: string; signerName: string };

export function SignForm({ token, template, initial, company, email }: { token: string; template: string; initial: Init; company: string; email: string }) {
  const { lang, href } = useLang();
  const t = T[lang];
  const [state, action, pending] = useActionState<FormState, FormData>(signContract, { status: "idle" });
  const [f, setF] = useState({ legalName: initial.legalName, taxId: "", fiscalAddress: initial.fiscalAddress, signerName: initial.signerName, signerId: "", iban: "" });
  const [sig, setSig] = useState("");
  const [accepted, setAccepted] = useState(false); // controlled: React resets uncontrolled fields after a form action
  const canvas = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const strokes = useRef(0);

  useEffect(() => {
    if (state.values) setF((x) => ({ ...x, ...state.values }));
    if (state.status === "ok") window.scrollTo({ top: 0 });
  }, [state.values, state.status]);

  useEffect(() => {
    const c = canvas.current;
    if (!c) return;
    const ratio = window.devicePixelRatio || 1;
    c.width = c.offsetWidth * ratio;
    c.height = c.offsetHeight * ratio;
    const ctx = c.getContext("2d")!;
    ctx.scale(ratio, ratio);
    ctx.lineWidth = 2.2;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = "#1d1530";
  }, []);

  const pos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top] as const;
  };
  const down = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drawing.current = true;
    const ctx = e.currentTarget.getContext("2d")!;
    const [x, y] = pos(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
  };
  const move = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawing.current) return;
    const ctx = e.currentTarget.getContext("2d")!;
    const [x, y] = pos(e);
    ctx.lineTo(x, y);
    ctx.stroke();
    strokes.current++;
  };
  const up = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawing.current) return;
    drawing.current = false;
    if (strokes.current > 8) setSig(e.currentTarget.toDataURL("image/png"));
  };
  const clear = () => {
    const c = canvas.current!;
    c.getContext("2d")!.clearRect(0, 0, c.width, c.height);
    strokes.current = 0;
    setSig("");
  };

  if (state.status === "ok")
    return (
      <section className="container-x max-w-lg py-20 text-center">
        <CheckCircle2 className="mx-auto size-16 text-emerald-500" />
        <h1 className="mt-4 font-display text-3xl font-extrabold">{t.doneH}</h1>
        <p className="mt-3 text-black/60">{t.doneP(email)}</p>
        <Link href={`${href("/acceder")}?next=%2Fpanel`} className="btn-primary mt-6">{t.login}</Link>
      </section>
    );

  const err = state.status === "error" ? (state.field ?? state.message ?? "") : "";
  const input = (k: keyof typeof f, label: string, extra: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div>
      <label className="label" htmlFor={k}>{label}</label>
      <input id={k} name={k} className="input" value={f[k]} onChange={(e) => setF((x) => ({ ...x, [k]: e.target.value }))} aria-invalid={err === k} required {...extra} />
      {err === k && <p className="mt-1 text-xs font-semibold text-red-600">{t.err[k]}</p>}
    </div>
  );
  const text = fillContract(template, { empresa: f.legalName, cif: f.taxId, direccion: f.fiscalAddress, representante: f.signerName, dni: f.signerId, iban: f.iban });

  return (
    <form action={action} className="container-x grid gap-8 py-10 lg:grid-cols-[1fr_1.1fr]">
      <input type="hidden" name="t" value={token} />
      <input type="hidden" name="signature" value={sig} />
      <div>
        <h1 className="font-display text-3xl font-extrabold">{t.h1}</h1>
        <p className="mt-2 text-black/60">{t.intro(company)}</p>
        <div className="card mt-6 grid gap-4 p-6">
          <h2 className="font-display text-lg font-bold">{t.data}</h2>
          {input("legalName", t.legalName, { placeholder: t.legalNamePh })}
          {input("taxId", t.taxId, { placeholder: "B12345678", autoCapitalize: "characters" })}
          {input("fiscalAddress", t.fiscalAddress, { placeholder: t.fiscalAddressPh })}
          <div className="grid gap-4 sm:grid-cols-2">
            {input("signerName", t.signerName, { placeholder: t.signerNamePh })}
            {input("signerId", t.signerId, { placeholder: "12345678Z", autoCapitalize: "characters" })}
          </div>
          <div>
            {input("iban", t.iban, { placeholder: "ES00 0000 0000 0000 0000 0000", autoComplete: "off", inputMode: "text", required: false })}
            <p className="mt-1 text-xs text-black/45">{t.ibanHint}</p>
          </div>
        </div>
        <div className="card mt-6 p-6">
          <h2 className="flex items-center gap-2 font-display text-lg font-bold"><FileSignature className="size-5" /> {t.sign}</h2>
          <p className="mt-1 text-xs text-black/50">{t.signHint}</p>
          <canvas
            ref={canvas}
            aria-label={t.sign}
            data-testid="signature-pad"
            className="mt-3 h-40 w-full touch-none rounded-xl bg-mist ring-1 ring-black/10"
            onPointerDown={down}
            onPointerMove={move}
            onPointerUp={up}
            onPointerLeave={up}
          />
          <div className="mt-2 flex items-center justify-between">
            <button type="button" onClick={clear} className="flex items-center gap-1 text-xs font-semibold text-black/55 hover:text-black"><Eraser className="size-3.5" /> {t.clear}</button>
            {err === "signature" && <p className="text-xs font-semibold text-red-600">{t.err.signature}</p>}
          </div>
          <label className="mt-4 flex items-start gap-2 text-sm">
            <input type="checkbox" name="accept" required className="mt-1" checked={accepted} onChange={(e) => setAccepted(e.target.checked)} /> {t.accept}
          </label>
          {err === "accept" && <p className="mt-1 text-xs font-semibold text-red-600">{t.err.accept}</p>}
          {(err === "link" || err === "rate" || err === "expired") && <p role="alert" className="mt-3 rounded-xl bg-red-50 px-3 py-2 text-sm font-semibold text-red-700">{t.err[err]}</p>}
          <button disabled={pending} className="btn-primary mt-5 w-full py-3.5 text-base">{pending ? t.sending : t.submit}</button>
          <p className="mt-3 text-xs text-black/45">{t.legalNote}</p>
        </div>
      </div>
      <div className="lg:sticky lg:top-24 lg:self-start">
        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-black/45">{t.contract}</p>
        <article className="prose-vp max-h-[80vh] overflow-y-auto rounded-3xl bg-white p-6 text-sm shadow-card ring-1 ring-black/5" lang="es">
          <Markdown md={text} />
        </article>
      </div>
    </form>
  );
}

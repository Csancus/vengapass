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

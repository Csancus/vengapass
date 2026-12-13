"use client";

import { useActionState, useMemo, useState } from "react";
import { clsx } from "clsx";
import { AlertTriangle, CheckCircle2, Monitor, Send, Smartphone, FlaskConical } from "lucide-react";
import { sendCampaign, type SendState } from "@/app/actions/email";
import type { Contact } from "@/lib/email/audience";
import { BULK_WARN, EXAMPLES, HARD_LIMIT, renderEmail, TEMPLATES, type EmailContent, type TemplateId } from "@/lib/email/templates";

type Tab = "negocio" | "cliente" | "manual";
const EMAIL_RE = /^[^\s@,;<>]+@[^\s@,;<>]+\.[a-z]{2,}$/i;

export function Composer({ contacts, categories, zones, siteUrl, live }: { contacts: Contact[]; categories: Record<string, string>; zones: Record<string, string>; siteUrl: string; live: boolean }) {
  const [state, action, pending] = useActionState<SendState, FormData>(sendCampaign, { status: "idle" });
  const [tab, setTab] = useState<Tab>("negocio");
  const [picked, setPicked] = useState<Set<string>>(new Set());
  const [cat, setCat] = useState<string>("");
  const [q, setQ] = useState("");
  const [onlyConsent, setOnlyConsent] = useState(true);
  const [manual, setManual] = useState("");
  const [template, setTemplate] = useState<TemplateId>("sencillo");
  const [purpose, setPurpose] = useState<"comercial" | "servicio">("comercial");
  const [lang, setLang] = useState<"es" | "en">("es");
  const [c, setC] = useState<Omit<EmailContent, "lang">>(EXAMPLES.sencillo);
  const [device, setDevice] = useState<"desk" | "mob">("desk");
  const [confirmBulk, setConfirmBulk] = useState(false);

  const byEmail = useMemo(() => new Map(contacts.map((x) => [x.email.toLowerCase(), x])), [contacts]);
  const visible = contacts.filter(
    (x) =>
      x.kind === tab &&
      (!cat || x.category === cat) &&
      (tab !== "cliente" || !onlyConsent || x.marketing) &&
      (!q || `${x.name} ${x.email} ${x.business ?? ""}`.toLowerCase().includes(q.toLowerCase())),
  );
  const typed = manual.split(/[\s,;]+/).filter(Boolean);
  const typedBad = typed.filter((e) => !EMAIL_RE.test(e));
  const all = new Set([...picked, ...typed.filter((e) => EMAIL_RE.test(e)).map((e) => e.toLowerCase())]);
  const total = all.size;
  const noConsent = purpose === "comercial" ? [...all].filter((e) => byEmail.get(e)?.kind === "cliente" && !byEmail.get(e)?.marketing).length : 0;
  const nBiz = [...picked].filter((e) => byEmail.get(e)?.kind === "negocio").length;
  const nCli = [...picked].filter((e) => byEmail.get(e)?.kind === "cliente").length;

  const toggle = (email: string) =>
    setPicked((s) => {
      const n = new Set(s);
      if (n.has(email)) n.delete(email);
      else n.add(email);
      return n;
    });
  const allVisiblePicked = visible.length > 0 && visible.every((x) => picked.has(x.email.toLowerCase()));
  const toggleVisible = () =>
    setPicked((s) => {
      const n = new Set(s);
      for (const x of visible) {
        if (allVisiblePicked) n.delete(x.email.toLowerCase());
        else n.add(x.email.toLowerCase());
      }
      return n;
    });

  const chooseTemplate = (id: TemplateId) => {
    setTemplate(id);
    setC(EXAMPLES[id]);
    if (id === "negocios") setTab("negocio");
    if (id === "aviso") setPurpose("servicio");
  };
  const set = (k: keyof EmailContent) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setC((v) => ({ ...v, [k]: e.target.value }));

  const sampleName = [...picked].map((e) => byEmail.get(e)?.name).find(Boolean) ?? "Lucía";
  const preview = renderEmail(template, { ...c, lang }, { name: sampleName, siteUrl, unsubUrl: purpose === "comercial" ? `${siteUrl}/baja` : undefined }).html;
  const tpl = TEMPLATES.find((t) => t.id === template)!;
  const bulk = total > BULK_WARN;

  return (
    <form action={action} className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
      {[...picked].map((e) => <input key={e} type="hidden" name="to" value={e} />)}
      <input type="hidden" name="template" value={template} />
      <input type="hidden" name="purpose" value={purpose} />
      <input type="hidden" name="lang" value={lang} />
      <input type="hidden" name="manual" value={manual} />
      <input type="hidden" name="confirmBulk" value={confirmBulk ? "1" : ""} />

      {/* ---------- recipients ---------- */}
      <section className="card p-5">
        <h2 className="font-display text-lg font-bold">1. Destinatarios</h2>
        <div className="mt-3 flex gap-1 rounded-xl bg-mist p-1 text-sm font-semibold" role="tablist">
          {([["negocio", "Negocios"], ["cliente", "Clientes"], ["manual", "Otras direcciones"]] as [Tab, string][]).map(([k, l]) => (
            <button key={k} type="button" role="tab" aria-selected={tab === k} onClick={() => { setTab(k); setCat(""); }} className={clsx("flex-1 rounded-lg px-3 py-2", tab === k ? "bg-white shadow-sm" : "text-black/55 hover:text-black")}>
              {l}
            </button>
          ))}
        </div>

        {tab === "manual" ? (
          <div className="mt-4">
            <label className="label" htmlFor="manual-box">Cualquier dirección, separadas por coma, espacio o salto de línea</label>
            <textarea id="manual-box" className="input min-h-40 font-mono text-xs" value={manual} onChange={(e) => setManual(e.target.value)} placeholder={"ana@gmail.com, info@restaurante.es\njuan@hotmail.com"} />
            {typedBad.length > 0 && <p className="mt-2 text-xs font-semibold text-red-600">No válidas: {typedBad.slice(0, 4).join(", ")}{typedBad.length > 4 ? "…" : ""}</p>}
            {purpose === "comercial" && typed.length > 0 && (
              <p className="mt-2 text-xs text-black/55">Para un email comercial necesitas que estas personas hayan aceptado recibirlo. Llevará enlace de baja.</p>
            )}
          </div>
        ) : (
          <>
            <div className="mt-4 flex flex-wrap gap-2">
              <input className="input max-w-56 py-2" placeholder="Buscar nombre o email" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Buscar contacto" />
              {tab === "negocio" ? (
                <select className="input max-w-52 py-2" value={cat} onChange={(e) => setCat(e.target.value)} aria-label="Tipo de negocio">
                  <option value="">Todos los tipos</option>
                  {Object.entries(categories).map(([k, l]) => <option key={k} value={k}>{l}</option>)}
                </select>
              ) : (
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" checked={onlyConsent} onChange={(e) => setOnlyConsent(e.target.checked)} /> Solo con consentimiento comercial
                </label>
              )}
            </div>
            <div className="mt-3 flex items-center justify-between text-xs text-black/55">
              <span>{visible.length} contactos</span>
              <button type="button" onClick={toggleVisible} className="font-semibold text-brand-700 hover:underline" disabled={!visible.length}>
                {allVisiblePicked ? "Quitar todos" : "Seleccionar todos"}
              </button>
            </div>
            <ul className="mt-2 max-h-80 divide-y divide-black/5 overflow-y-auto rounded-xl ring-1 ring-black/5">
              {visible.map((x) => {
                const e = x.email.toLowerCase();
                return (
                  <li key={e}>
                    <label className="flex cursor-pointer items-center gap-3 px-3 py-2.5 text-sm hover:bg-mist">
                      <input type="checkbox" checked={picked.has(e)} onChange={() => toggle(e)} />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-medium">{x.business ?? x.name}{x.demo && <span className="ml-2 text-[10px] font-bold uppercase text-amber-700">demo</span>}</span>
                        <span className="block truncate text-xs text-black/50">{x.email}{x.kind === "negocio" && x.category ? ` · ${categories[x.category]}${x.zone ? `, ${zones[x.zone] ?? x.zone}` : ""}` : ""}</span>
                      </span>
                      {x.kind === "cliente" && (
                        <span className={clsx("chip shrink-0 px-2 py-0.5 text-[10px]", x.marketing ? "bg-emerald-100 text-emerald-800" : "bg-black/5 text-black/50")}>
                          {x.marketing ? "acepta" : "no acepta"}
                        </span>
                      )}
                    </label>
                  </li>
                );
              })}
              {!visible.length && <li className="px-3 py-6 text-center text-sm text-black/45">Nadie con estos filtros.</li>}
            </ul>
          </>
        )}

        <div className="mt-4 rounded-xl bg-mist px-4 py-3 text-sm">
          <b>{total}</b> destinatarios
          <span className="text-black/55"> · {nBiz} negocios · {nCli} clientes · {typed.length - typedBad.length} otras</span>
          {total > 0 && (
            <button type="button" className="ml-2 text-xs font-semibold text-brand-700 hover:underline" onClick={() => { setPicked(new Set()); setManual(""); }}>
              Vaciar
            </button>
          )}
          {noConsent > 0 && <p className="mt-1 text-xs text-amber-800">{noConsent} clientes sin consentimiento no recibirán este email comercial.</p>}
        </div>

        {bulk && (
          <div role="alert" className={clsx("mt-4 rounded-xl p-4 text-sm ring-1", total > HARD_LIMIT ? "bg-red-50 ring-red-200" : "bg-amber-50 ring-amber-200")}>
            <p className="flex items-center gap-2 font-bold text-amber-900"><AlertTriangle className="size-4" /> Riesgo de spam: {total} emails</p>
            <p className="mt-1.5 text-amber-900/85">
              Con más de {BULK_WARN} destinatarios sube el riesgo de que Gmail, Outlook o los propios destinatarios lo marquen como spam. Si muchos lo hacen,
              el dominio vengapass.com pierde reputación y después ni siquiera los bonos y las confirmaciones de compra llegarán a la bandeja de entrada.
            </p>
            <ul className="mt-2 list-disc space-y-0.5 pl-5 text-amber-900/85">
              <li>Envía solo a quien te conoce y ha aceptado recibir emails.</li>
              <li>Para campañas grandes usa un subdominio aparte (p. ej. noticias.vengapass.com) y empieza con pocos cientos al día.</li>
              <li>Envíate antes una prueba y revisa asunto y enlaces.</li>
            </ul>
            {total > HARD_LIMIT ? (
              <p className="mt-2 font-semibold text-red-700">Máximo {HARD_LIMIT} por envío. Divide la lista.</p>
            ) : (
              <label className="mt-3 flex items-start gap-2 font-semibold text-amber-950">
                <input type="checkbox" className="mt-1" checked={confirmBulk} onChange={(e) => setConfirmBulk(e.target.checked)} />
                Entiendo el riesgo y quiero enviar {total} emails.
              </label>
            )}
          </div>
        )}
      </section>

      {/* ---------- design + content ---------- */}
      <section className="card p-5">
        <h2 className="font-display text-lg font-bold">2. Diseño</h2>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-5" role="radiogroup" aria-label="Diseño del email">
          {TEMPLATES.map((t) => (
            <button
              key={t.id}
              type="button"
              role="radio"
              aria-checked={template === t.id}
              onClick={() => chooseTemplate(t.id)}
              className={clsx("overflow-hidden rounded-xl text-left ring-2 transition", template === t.id ? "ring-brand-500" : "ring-black/5 hover:ring-brand-200")}
            >
              <div className="pointer-events-none h-28 overflow-hidden bg-mist">
                <iframe
                  title={t.name}
                  tabIndex={-1}
                  aria-hidden="true"
                  sandbox=""
                  srcDoc={renderEmail(t.id, { ...EXAMPLES[t.id], lang }, { name: "Lucía", siteUrl }).html}
                  className="h-[700px] w-[640px] origin-top-left scale-[0.22] border-0"
                />
              </div>
              <span className="block px-2 py-1.5 text-xs font-semibold">{t.name}</span>
            </button>
          ))}
        </div>
        <p className="mt-2 text-xs text-black/55">{tpl.hint}</p>

        <h2 className="mt-6 font-display text-lg font-bold">3. Contenido</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="purpose">Tipo de envío</label>
            <select id="purpose" className="input" value={purpose} onChange={(e) => setPurpose(e.target.value as "comercial" | "servicio")}>
              <option value="comercial">Comercial (ofertas, novedades)</option>
              <option value="servicio">Informativo (cambios, avisos de servicio)</option>
            </select>
          </div>
          <div>
            <label className="label" htmlFor="lang">Idioma del diseño</label>
            <select id="lang" className="input" value={lang} onChange={(e) => setLang(e.target.value as "es" | "en")}>
              <option value="es">Español</option>
              <option value="en">English</option>
            </select>
          </div>
          <p className="text-xs text-black/50 sm:col-span-2">
            {purpose === "comercial"
              ? "Lleva enlace de baja y solo llega a clientes que han aceptado recibir ofertas."
              : "Sin publicidad: solo información necesaria sobre el servicio. Llega a todos los seleccionados."}
          </p>
          <div className="sm:col-span-2"><label className="label" htmlFor="subject">Asunto</label><input id="subject" name="subject" className="input" value={c.subject} onChange={set("subject")} placeholder="Nuevas experiencias en Tenerife con hasta un 40 % de descuento" required maxLength={150} /></div>
          <div className="sm:col-span-2"><label className="label" htmlFor="preheader">Texto de vista previa (lo que se ve tras el asunto)</label><input id="preheader" name="preheader" className="input" value={c.preheader ?? ""} onChange={set("preheader")} placeholder="Solo esta semana: Teide, avistamiento de cetáceos y más" maxLength={150} /></div>
          <div className="sm:col-span-2"><label className="label" htmlFor="heading">Título</label><input id="heading" name="heading" className="input" value={c.heading} onChange={set("heading")} placeholder="Este verano, vive Tenerife" maxLength={200} /></div>
          <div className="sm:col-span-2">
            <label className="label" htmlFor="body">Texto · {"{{nombre}}"} se cambia por el nombre de cada persona{template === "boletin" ? " · “---” en una línea separa secciones" : ""}</label>
            <textarea id="body" name="body" className="input min-h-44" value={c.body} onChange={set("body")} placeholder={"Hola {{nombre}}:\n\nTe traemos las ofertas de la semana…"} required />
          </div>
          {tpl.fields.includes("image") && <div className="sm:col-span-2"><label className="label" htmlFor="image">Imagen (URL)</label><input id="image" name="image" className="input" value={c.image ?? ""} onChange={set("image")} placeholder="https://…" /></div>}
          {tpl.fields.includes("price") && (
            <>
              <div><label className="label" htmlFor="price">Precio</label><input id="price" name="price" className="input" value={c.price ?? ""} onChange={set("price")} placeholder="29 €" /></div>
              <div><label className="label" htmlFor="oldPrice">Precio anterior</label><input id="oldPrice" name="oldPrice" className="input" value={c.oldPrice ?? ""} onChange={set("oldPrice")} placeholder="45 €" /></div>
            </>
          )}
          <div><label className="label" htmlFor="ctaLabel">Texto del botón</label><input id="ctaLabel" name="ctaLabel" className="input" value={c.ctaLabel ?? ""} onChange={set("ctaLabel")} placeholder="Ver ofertas" /></div>
          <div><label className="label" htmlFor="ctaUrl">Enlace del botón</label><input id="ctaUrl" name="ctaUrl" className="input" value={c.ctaUrl ?? ""} onChange={set("ctaUrl")} placeholder="https://…" /></div>
        </div>

        <div className="mt-6 flex items-center justify-between">
          <h2 className="font-display text-lg font-bold">Vista previa</h2>
          <div className="flex gap-1 rounded-lg bg-mist p-1">
            <button type="button" aria-label="Escritorio" aria-pressed={device === "desk"} onClick={() => setDevice("desk")} className={clsx("rounded-md p-1.5", device === "desk" && "bg-white shadow-sm")}><Monitor className="size-4" /></button>
            <button type="button" aria-label="Móvil" aria-pressed={device === "mob"} onClick={() => setDevice("mob")} className={clsx("rounded-md p-1.5", device === "mob" && "bg-white shadow-sm")}><Smartphone className="size-4" /></button>
          </div>
        </div>
        <div className="mt-2 rounded-xl bg-mist p-3">
          <p className="mb-2 truncate text-xs text-black/60"><b>{c.subject.replace(/\{\{\s*nombre\s*\}\}/gi, sampleName.split(" ")[0])}</b> · {c.preheader}</p>
          <iframe title="Vista previa del email" sandbox="" srcDoc={preview} className={clsx("mx-auto block h-[640px] rounded-lg border-0 bg-white", device === "desk" ? "w-full" : "w-[375px] max-w-full")} />
        </div>

        {state.status === "error" && <p role="alert" className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{state.message}</p>}
        {state.status === "ok" && state.result && (
          <div role="status" className="mt-4 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
            <p className="flex items-center gap-2 font-bold"><CheckCircle2 className="size-4" />
              {state.result.test ? "Prueba enviada a tu email" : `${state.result.sent} emails ${state.result.simulated ? "preparados" : "enviados"}`}
            </p>
            {state.result.simulated && <p className="mt-1 text-xs">Vista previa: todavía no hay proveedor de email conectado (Resend), así que no ha salido ningún email.</p>}
            {state.result.skipped.length > 0 && (
              <details className="mt-1 text-xs"><summary className="cursor-pointer">{state.result.skipped.length} omitidos</summary><ul className="mt-1 list-disc pl-5">{state.result.skipped.map((s) => <li key={s}>{s}</li>)}</ul></details>
            )}
          </div>
        )}

        <div className="mt-4 flex flex-wrap justify-end gap-2">
          <button type="submit" name="mode" value="test" disabled={pending} className="btn-ghost"><FlaskConical className="size-4" /> Enviarme una prueba</button>
          <button type="submit" name="mode" value="send" disabled={pending || total === 0 || total > HARD_LIMIT || (bulk && !confirmBulk) || typedBad.length > 0} className="btn-primary">
            <Send className="size-4" /> {pending ? "Enviando…" : `Enviar a ${total}`}
          </button>
        </div>
        {!live && <p className="mt-2 text-right text-xs text-black/45">Sin proveedor conectado: el envío se simula.</p>}
      </section>
    </form>
  );
}

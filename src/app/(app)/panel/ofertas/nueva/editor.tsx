"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useState, useTransition } from "react";
import { submitOffer, type FormState } from "@/app/actions/partners";
import { uploadOfferImage } from "@/app/actions/panel";
import { ArrowLeft, ArrowRight, CalendarClock, ImagePlus, MapPin, Plus, X } from "lucide-react";
import { demoToast, toast } from "@/components/toast";
import { eur, fmtDate, todayCanary, unoptimizedSrc } from "@/lib/format";

type Opt = { value: string; label: string };
interface Draft {
  title: string;
  summary: string;
  price: number;
  originalPrice: number;
  validityDays: number;
  category: string;
  zone: string;
  images: string[]; // gallery links, the first one is the cover
  publishAt?: string; // YYYY-MM-DD, empty = publish as soon as it is approved
  includes: string;
  conditions: string;
  days?: string[];
  stock?: number;
}

const PLACEHOLDER = "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=1200&q=75&auto=format&fit=crop";
const ACCEPT = "image/jpeg,image/png,image/webp,image/gif,image/avif";
const MAX_IMAGES = 10;
const isUrl = (x: string) => /^https:\/\/\S+$/.test(x.trim());

/** Big photos are scaled down in the browser (max 2400 px, WebP) so the upload stays under the hosting's request limit. GIF/AVIF go as they are. */
async function shrink(file: File): Promise<File> {
  if (file.size <= 3.5 * 1024 * 1024 || !/^image\/(jpeg|png|webp)$/.test(file.type)) return file;
  try {
    const bmp = await createImageBitmap(file);
    const k = Math.min(1, 2400 / Math.max(bmp.width, bmp.height));
    const c = document.createElement("canvas");
    c.width = Math.round(bmp.width * k);
    c.height = Math.round(bmp.height * k);
    c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
    const blob = await new Promise<Blob | null>((r) => c.toBlob(r, "image/webp", 0.85));
    return blob ? new File([blob], file.name.replace(/\.\w+$/, "") + ".webp", { type: "image/webp" }) : file;
  } catch {
    return file;
  }
}

export function OfferEditor({ vendorName, categories, zones, defaultCategory, defaultZone, initial, revisionOf, resubmit, uploads, canSchedule = true }: { vendorName: string; categories: Opt[]; zones: Opt[]; defaultCategory: string; defaultZone: string; initial?: Draft; revisionOf?: number; resubmit?: string; uploads?: boolean; canSchedule?: boolean }) {
  const router = useRouter();
  const [d, setD] = useState<Draft>(
    initial ?? {
      title: "",
      summary: "",
      price: 49,
      originalPrice: 69,
      validityDays: 90,
      category: defaultCategory,
      zone: defaultZone,
      images: [],
      includes: "",
      conditions: "Reserva previa obligatoria indicando el número de pedido.\nVálido 90 días desde la compra.",
    },
  );
  const [state, action, pending] = useActionState<FormState, FormData>(submitOffer, { status: "idle" });
  const [uploading, startUpload] = useTransition();
  const [uploadError, setUploadError] = useState("");
  // Several photos at once; each upload is added to the gallery (up to MAX_IMAGES).
  const upload = (files: File[]) => {
    if (!files.length) return;
    setUploadError("");
    const room = MAX_IMAGES - d.images.length;
    if (room <= 0) return setUploadError(`Máximo ${MAX_IMAGES} fotos por oferta.`);
    if (files.length > room) setUploadError(`Solo caben ${room} foto${room === 1 ? "" : "s"} más: se suben las primeras.`);
    startUpload(async () => {
      for (const file of files.slice(0, room)) {
        const fd = new FormData();
        fd.append("file", await shrink(file));
        const r = await uploadOfferImage(fd).catch(() => ({ ok: false as const, error: "No se pudo subir la foto. Prueba con una más pequeña." }));
        if (r.ok) setD((x) => (x.images.length < MAX_IMAGES && !x.images.includes(r.url) ? { ...x, images: [...x.images, r.url] } : x));
        else setUploadError(r.error);
      }
    });
  };
  useEffect(() => {
    if (state.status === "ok") {
      toast(state.message ?? "Oferta enviada a revisión");
      router.push("/panel/ofertas");
    }
  }, [state, router]);
  const set = <K extends keyof Draft>(k: K, v: Draft[K]) => setD((x) => ({ ...x, [k]: v }));
  const disc = d.originalPrice > 0 ? Math.round((1 - d.price / d.originalPrice) * 100) : 0;
  const zoneLabel = zones.find((z) => z.value === d.zone)?.label;
  const [newImage, setNewImage] = useState("");
  const [preview, setPreview] = useState(0);
  const valid = d.images.filter(isUrl);
  const shown = valid[Math.min(preview, valid.length - 1)] ?? PLACEHOLDER;
  const today = todayCanary();
  const addImage = () => {
    const x = newImage.trim();
    if (!isUrl(x)) return toast("Pega un enlace que empiece por https://", "info");
    if (d.images.includes(x)) return toast("Esa foto ya está en la galería", "info");
    if (d.images.length >= MAX_IMAGES) return toast(`Máximo ${MAX_IMAGES} fotos`, "info");
    set("images", [...d.images, x]);
    setNewImage("");
  };
  const moveImage = (i: number, by: -1 | 1) => {
    const j = i + by;
    if (j < 0 || j >= d.images.length) return;
    const next = [...d.images];
    [next[i], next[j]] = [next[j], next[i]];
    set("images", next);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      <form
        className="space-y-5 rounded-3xl bg-white p-6 shadow-card ring-1 ring-black/5"
        action={action}
      >
        {revisionOf && <input type="hidden" name="revisionOf" value={revisionOf} />}
        {resubmit && <input type="hidden" name="resubmit" value={resubmit} />}
        <div>
          <label className="label">Título de la oferta</label>
          <input required name="title" value={d.title} onChange={(e) => set("title", e.target.value)} className="input" placeholder="Ej.: Menú degustación para dos con vistas al mar" maxLength={110} />
          <p className="mt-1 text-xs text-black/40">Di qué incluye y dónde. Es lo que aparece en Google.</p>
        </div>
        <div>
          <label className="label">Resumen (1–2 frases)</label>
          <textarea required name="summary" rows={2} value={d.summary} onChange={(e) => set("summary", e.target.value)} className="input" placeholder="Tres platos a elegir, postre y una bebida en nuestra terraza." />
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <div><label className="label">Precio normal (€)</label><input type="number" name="originalPrice" min={1} step="0.01" value={d.originalPrice} onChange={(e) => set("originalPrice", Number(e.target.value))} className="input" placeholder="69" /></div>
          <div><label className="label">Precio Vengapass (€)</label><input type="number" name="price" min={1} step="0.01" value={d.price} onChange={(e) => set("price", Number(e.target.value))} className="input" placeholder="49" /></div>
          <div><label className="label">Validez (días)</label><input type="number" name="validityDays" min={7} max={365} value={d.validityDays} onChange={(e) => set("validityDays", Number(e.target.value))} className="input" placeholder="90" /></div>
        </div>
        {disc < 10 && <p className="rounded-xl bg-amber-50 px-3 py-2 text-xs text-amber-800">Consejo: con un 10–25 % de descuento las ofertas venden bastante más.</p>}
        <div className="grid gap-4 sm:grid-cols-3">
          <div><label className="label">Categoría</label><select name="category" value={d.category} onChange={(e) => set("category", e.target.value)} className="input">{categories.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}</select></div>
          <div><label className="label">Zona</label><select name="zone" value={d.zone} onChange={(e) => set("zone", e.target.value)} className="input">{zones.map((z) => <option key={z.value} value={z.value}>{z.label}</option>)}</select></div>
          <div><label className="label">Límite de bonos</label><input type="number" name="stock" min={1} defaultValue={d.stock} placeholder="Sin límite" className="input" /></div>
        </div>
        <div>
          <label className="label">Galería de fotos ({d.images.length}/{MAX_IMAGES})</label>
          {d.images.map((src) => <input key={src} type="hidden" name="images" value={src} />)}
          {d.images.length > 0 && (
            <ul className="mb-3 grid grid-cols-2 gap-2 sm:grid-cols-5" data-testid="gallery-list">
              {d.images.map((src, i) => (
                <li key={src} className="relative aspect-[4/3] overflow-hidden rounded-xl bg-mist ring-1 ring-black/5">
                  {isUrl(src) && <Image src={src} alt="" fill sizes="120px" unoptimized={unoptimizedSrc(src)} className="object-cover" />}
                  {i === 0 && <span className="chip absolute left-1 top-1 bg-brand-600 px-1.5 py-0.5 text-[10px] text-white">Portada</span>}
                  <div className="absolute inset-x-1 bottom-1 flex justify-between gap-1">
                    <span className="flex gap-1">
                      <button type="button" onClick={() => moveImage(i, -1)} disabled={i === 0} aria-label={`Mover foto ${i + 1} a la izquierda`} className="grid size-6 place-items-center rounded-md bg-white/90 disabled:opacity-30"><ArrowLeft className="size-3.5" /></button>
                      <button type="button" onClick={() => moveImage(i, 1)} disabled={i === d.images.length - 1} aria-label={`Mover foto ${i + 1} a la derecha`} className="grid size-6 place-items-center rounded-md bg-white/90 disabled:opacity-30"><ArrowRight className="size-3.5" /></button>
                    </span>
                    <button type="button" onClick={() => set("images", d.images.filter((x) => x !== src))} aria-label={`Quitar foto ${i + 1}`} className="grid size-6 place-items-center rounded-md bg-white/90 text-red-600"><X className="size-3.5" /></button>
                  </div>
                </li>
              ))}
            </ul>
          )}
          {d.images.length < MAX_IMAGES && (
            <>
              {uploads && (
                <label className="mb-2 flex cursor-pointer items-center justify-center gap-2 rounded-2xl border border-dashed border-black/15 px-4 py-4 text-sm font-semibold text-brand-700 hover:bg-mist">
                  <ImagePlus className="size-4" /> {uploading ? "Subiendo…" : "Subir fotos (JPG, PNG, WebP, GIF o AVIF, máx. 10 MB cada una)"}
                  <input type="file" accept={ACCEPT} multiple disabled={uploading} className="sr-only" aria-label="Subir fotos" onChange={(e) => { upload([...(e.target.files ?? [])]); e.target.value = ""; }} />
                </label>
              )}
              <div className="flex gap-2">
                <input value={newImage} onChange={(e) => setNewImage(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addImage(); } }} className="input" placeholder="https://… (enlace a una foto de al menos 1200 px)" aria-label="Enlace de la foto" />
                <button type="button" onClick={addImage} className="btn-ghost shrink-0"><Plus className="size-4" /> Añadir</button>
              </div>
            </>
          )}
          {uploadError && <p role="alert" className="mt-1 text-xs font-semibold text-red-600">{uploadError}</p>}
          <p className="mt-1 flex items-center gap-1 text-xs text-black/40"><ImagePlus className="size-3.5" /> Hasta {MAX_IMAGES} fotos; la primera es la portada (usa las flechas para cambiar el orden).{!uploads && " En la vista previa no se pueden subir fotos: pega enlaces o envíanos las fotos por email."}</p>
        </div>
        {canSchedule ? (
          <div>
            <label className="label" htmlFor="publishAt">Fecha de publicación</label>
            <div className="flex flex-wrap items-center gap-2">
              <input id="publishAt" type="date" name="publishAt" min={today} value={d.publishAt ?? ""} onChange={(e) => set("publishAt", e.target.value || undefined)} className="input w-auto" />
              {d.publishAt && <button type="button" onClick={() => set("publishAt", undefined)} className="text-xs font-semibold text-brand-700 hover:underline">Publicar en cuanto se apruebe</button>}
            </div>
            <p className="mt-1 flex items-center gap-1 text-xs text-black/40"><CalendarClock className="size-3.5" />{d.publishAt && d.publishAt > today ? `Se publicará el ${fmtDate(d.publishAt)} (hora de Canarias), si ya está aprobada. Hasta entonces no se ve ni se vende.` : "Déjalo vacío para publicarla en cuanto la aprobemos, o elige un día para programarla."}</p>
          </div>
        ) : (
          <p className="rounded-xl bg-mist px-3 py-2 text-xs text-black/55">Esta oferta ya está a la venta, así que no se puede programar para otra fecha.</p>
        )}
        <div>
          <label className="label">Qué incluye (una línea por punto)</label>
          <textarea name="includes" rows={4} value={d.includes} onChange={(e) => set("includes", e.target.value)} className="input" placeholder={"Entrante para compartir\nPrincipal a elegir\nPostre y café"} />
        </div>
        <div>
          <label className="label">Condiciones (una por línea)</label>
          <textarea name="conditions" rows={4} value={d.conditions} onChange={(e) => set("conditions", e.target.value)} className="input" placeholder={"Reserva previa obligatoria.\nNo acumulable con otras ofertas."} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div><label className="label">Días válidos</label><div className="flex flex-wrap gap-1.5">{["L", "M", "X", "J", "V", "S", "D"].map((x) => <label key={x} className="chip cursor-pointer bg-mist has-[:checked]:bg-brand-600 has-[:checked]:text-white"><input type="checkbox" name="days" value={x} defaultChecked={!d.days || d.days.includes(x)} className="hidden" />{x}</label>)}</div></div>
          <div><label className="label">Idiomas de la ficha</label><div className="flex gap-1.5">{["ES", "EN", "DE"].map((x) => <span key={x} className="chip bg-brand-50 text-brand-700">{x}</span>)}</div><p className="mt-1 text-xs text-black/40">Traducción automática revisada por Vengapass.</p></div>
        </div>
        <div className="flex flex-wrap gap-3 border-t border-black/5 pt-5">
          {state.status === "error" && <p role="alert" className="w-full rounded-xl bg-red-50 px-3 py-2 text-sm font-semibold text-red-700">{state.message}</p>}
          <button disabled={pending} className="btn-primary">{pending ? "Enviando…" : revisionOf ? "Enviar cambios a revisión" : resubmit ? "Reenviar a revisión" : "Enviar a revisión"}</button>
          <button type="button" onClick={() => demoToast("Borrador guardado")} className="btn-ghost">Guardar borrador</button>
        </div>
      </form>

      <div className="lg:sticky lg:top-8 lg:self-start">
        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-black/45">Vista previa</p>
        <div className="overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-black/5">
          <div className="relative aspect-[4/3]">
            <Image src={shown} alt="" fill sizes="400px" unoptimized={unoptimizedSrc(shown)} className="object-cover" />
            <span className="chip absolute left-3 top-3 bg-magenta-500 text-white">-{Math.max(0, disc)}%</span>
            {d.publishAt && d.publishAt > today && <span className="chip absolute right-3 top-3 bg-white/95 text-ink"><CalendarClock className="size-3.5" /> {fmtDate(d.publishAt)}</span>}
          </div>
          {valid.length > 1 && (
            <div className="flex gap-1.5 overflow-x-auto px-4 pt-3">
              {valid.map((src, i) => (
                <button key={src} type="button" onClick={() => setPreview(i)} aria-label={`Ver foto ${i + 1}`} className={`relative h-10 w-14 shrink-0 overflow-hidden rounded-lg ring-2 ${src === shown ? "ring-brand-600" : "ring-transparent opacity-70"}`}>
                  <Image src={src} alt="" fill sizes="56px" unoptimized={unoptimizedSrc(src)} className="object-cover" />
                </button>
              ))}
            </div>
          )}
          <div className="p-4">
            <p className="flex items-center gap-1 text-xs text-black/50"><MapPin className="size-3.5" />{zoneLabel}</p>
            <h3 className="mt-1 font-display text-lg font-bold leading-snug">{d.title || "Título de tu oferta"}</h3>
            <p className="text-xs text-black/55">{vendorName}</p>
            <p className="mt-2 line-clamp-2 text-sm text-black/60">{d.summary || "Resumen de la oferta…"}</p>
            <div className="mt-3">
              <span className="text-xs text-black/40 line-through">{eur(d.originalPrice || 0)}</span>
              <span className="ml-2 font-display text-2xl font-extrabold text-brand-700">{eur(d.price || 0)}</span>
            </div>
          </div>
        </div>
        <div className="mt-4 rounded-3xl bg-mist p-4 text-xs text-black/60">
          <p className="font-bold text-ink">Vista en Google</p>
          <p className="mt-2 truncate text-[13px] text-[#1a0dab]">{d.title || "Título de tu oferta"} | Vengapass</p>
          <p className="text-[11px] text-emerald-800">vengapass.com › producto</p>
          <p className="line-clamp-2">{d.summary}</p>
        </div>
      </div>
    </div>
  );
}

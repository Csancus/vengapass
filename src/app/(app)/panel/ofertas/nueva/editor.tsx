"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useState, useTransition } from "react";
import { submitOffer, type FormState } from "@/app/actions/partners";
import { uploadOfferImage } from "@/app/actions/panel";
import { ImagePlus, MapPin } from "lucide-react";
import { demoToast, toast } from "@/components/toast";
import { eur } from "@/lib/format";

type Opt = { value: string; label: string };
interface Draft {
  title: string;
  summary: string;
  price: number;
  originalPrice: number;
  validityDays: number;
  category: string;
  zone: string;
  image: string;
  includes: string;
  conditions: string;
  days?: string[];
  stock?: number;
}

const PLACEHOLDER = "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=1200&q=75&auto=format&fit=crop";
const ACCEPT = "image/jpeg,image/png,image/webp,image/gif,image/avif";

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

export function OfferEditor({ vendorName, categories, zones, defaultCategory, defaultZone, initial, revisionOf, resubmit, uploads }: { vendorName: string; categories: Opt[]; zones: Opt[]; defaultCategory: string; defaultZone: string; initial?: Draft; revisionOf?: number; resubmit?: string; uploads?: boolean }) {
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
      image: PLACEHOLDER,
      includes: "",
      conditions: "Reserva previa obligatoria indicando el número de pedido.\nVálido 90 días desde la compra.",
    },
  );
  const [state, action, pending] = useActionState<FormState, FormData>(submitOffer, { status: "idle" });
  const [uploading, startUpload] = useTransition();
  const [uploadError, setUploadError] = useState("");
  const upload = (file: File | undefined) => {
    if (!file) return;
    setUploadError("");
    startUpload(async () => {
      const fd = new FormData();
      fd.append("file", await shrink(file));
      const r = await uploadOfferImage(fd).catch(() => ({ ok: false as const, error: "No se pudo subir la foto. Prueba con una más pequeña." }));
      if (r.ok) set("image", r.url);
      else setUploadError(r.error);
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
          <label className="label">Fotos</label>
          {uploads && (
            <label className="mb-2 flex cursor-pointer items-center justify-center gap-2 rounded-2xl border border-dashed border-black/15 px-4 py-4 text-sm font-semibold text-brand-700 hover:bg-mist">
              <ImagePlus className="size-4" /> {uploading ? "Subiendo…" : "Subir una foto (JPG, PNG, WebP, GIF o AVIF, máx. 10 MB)"}
              <input type="file" accept={ACCEPT} disabled={uploading} className="sr-only" aria-label="Subir foto" onChange={(e) => { upload(e.target.files?.[0]); e.target.value = ""; }} />
            </label>
          )}
          <input name="image" value={d.image === PLACEHOLDER ? "" : d.image} onChange={(e) => set("image", e.target.value || PLACEHOLDER)} className="input" placeholder="https://… (enlace a una foto de al menos 1200 px)" aria-label="Enlace de la foto" />
          {uploadError && <p role="alert" className="mt-1 text-xs font-semibold text-red-600">{uploadError}</p>}
          {!uploads && <p className="mt-1 flex items-center gap-1 text-xs text-black/40"><ImagePlus className="size-3.5" /> En la vista previa no se pueden subir fotos: pega un enlace o envíanos las fotos por email.</p>}
        </div>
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
            <Image src={d.image} alt="" fill sizes="400px" className="object-cover" />
            <span className="chip absolute left-3 top-3 bg-magenta-500 text-white">-{Math.max(0, disc)}%</span>
          </div>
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

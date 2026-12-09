"use client";

import { EditorContent, useEditor, useEditorState, type Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { clsx } from "clsx";
import {
  Bold, Grid3x3, Heading2, Heading3, ImagePlus, Italic, Link2, List, ListOrdered, Megaphone, Minus, Pilcrow, Quote, Redo2, Tag, Undo2, Unlink,
} from "lucide-react";
import { saveBlogPost, type PostInput } from "@/app/actions/blog";
import { toast } from "@/components/toast";
import { BLOG_CATEGORIES, slugify } from "@/lib/blog/types";
import { VpBlock, type BlockOptions, type Opt } from "./block-node";

export type EditorInitial = Omit<PostInput, "lang"> & { lang: "es" | "en" };

const SITE = "vengapass.com";

function B({ on, label, onClick, children, disabled }: { on?: boolean; label: string; onClick: () => void; children: React.ReactNode; disabled?: boolean }) {
  return (
    <button type="button" title={label} aria-label={label} aria-pressed={on} disabled={disabled} onMouseDown={(e) => e.preventDefault()} onClick={onClick} className={clsx("grid size-8 place-items-center rounded-lg disabled:opacity-30", on ? "bg-brand-600 text-white" : "hover:bg-mist")}>
      {children}
    </button>
  );
}

function Toolbar({ editor }: { editor: Editor }) {
  const s = useEditorState({
    editor,
    selector: ({ editor: e }) => ({
      h2: e.isActive("heading", { level: 2 }),
      h3: e.isActive("heading", { level: 3 }),
      bold: e.isActive("bold"),
      italic: e.isActive("italic"),
      ul: e.isActive("bulletList"),
      ol: e.isActive("orderedList"),
      quote: e.isActive("blockquote"),
      link: e.isActive("link"),
      undo: e.can().undo(),
      redo: e.can().redo(),
    }),
  });
  const [panel, setPanel] = useState<null | "link" | "image">(null);
  const [url, setUrl] = useState("");
  const [alt, setAlt] = useState("");
  const c = () => editor.chain().focus();
  const openPanel = (p: "link" | "image") => {
    setUrl(p === "link" ? (editor.getAttributes("link").href ?? "") : "");
    setAlt("");
    setPanel(panel === p ? null : p);
  };
  const apply = () => {
    if (panel === "link") {
      if (!url) c().extendMarkRange("link").unsetLink().run();
      else c().extendMarkRange("link").setLink({ href: url }).run();
    } else if (panel === "image" && /^https:\/\//.test(url)) {
      c().setImage({ src: url, alt }).run();
    } else {
      toast("La imagen necesita una URL https://", "info");
      return;
    }
    setPanel(null);
  };
  return (
    <div className="sticky top-0 z-10 border-b border-black/5 bg-white/95 p-2 backdrop-blur">
      <div className="flex flex-wrap items-center gap-0.5">
        <B label="Párrafo" onClick={() => c().setParagraph().run()}><Pilcrow className="size-4" /></B>
        <B label="Título H2" on={s.h2} onClick={() => c().toggleHeading({ level: 2 }).run()}><Heading2 className="size-4" /></B>
        <B label="Subtítulo H3" on={s.h3} onClick={() => c().toggleHeading({ level: 3 }).run()}><Heading3 className="size-4" /></B>
        <span className="mx-1 h-5 w-px bg-black/10" />
        <B label="Negrita" on={s.bold} onClick={() => c().toggleBold().run()}><Bold className="size-4" /></B>
        <B label="Cursiva" on={s.italic} onClick={() => c().toggleItalic().run()}><Italic className="size-4" /></B>
        <B label="Enlace" on={s.link} onClick={() => openPanel("link")}><Link2 className="size-4" /></B>
        {s.link && <B label="Quitar enlace" onClick={() => c().unsetLink().run()}><Unlink className="size-4" /></B>}
        <span className="mx-1 h-5 w-px bg-black/10" />
        <B label="Lista" on={s.ul} onClick={() => c().toggleBulletList().run()}><List className="size-4" /></B>
        <B label="Lista numerada" on={s.ol} onClick={() => c().toggleOrderedList().run()}><ListOrdered className="size-4" /></B>
        <B label="Cita" on={s.quote} onClick={() => c().toggleBlockquote().run()}><Quote className="size-4" /></B>
        <B label="Separador" onClick={() => c().setHorizontalRule().run()}><Minus className="size-4" /></B>
        <B label="Imagen" onClick={() => openPanel("image")}><ImagePlus className="size-4" /></B>
        <span className="mx-1 h-5 w-px bg-black/10" />
        <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => c().insertVpBlock({ block: "offer-card" }).run()} className="inline-flex h-8 items-center gap-1.5 rounded-lg px-2 text-xs font-semibold text-brand-700 hover:bg-brand-50"><Tag className="size-3.5" />Oferta</button>
        <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => c().insertVpBlock({ block: "offer-grid", limit: "3" }).run()} className="inline-flex h-8 items-center gap-1.5 rounded-lg px-2 text-xs font-semibold text-brand-700 hover:bg-brand-50"><Grid3x3 className="size-3.5" />Rejilla</button>
        <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => c().insertVpBlock({ block: "promo" }).run()} className="inline-flex h-8 items-center gap-1.5 rounded-lg px-2 text-xs font-semibold text-brand-700 hover:bg-brand-50"><Megaphone className="size-3.5" />Banner</button>
        <span className="flex-1" />
        <B label="Deshacer" disabled={!s.undo} onClick={() => c().undo().run()}><Undo2 className="size-4" /></B>
        <B label="Rehacer" disabled={!s.redo} onClick={() => c().redo().run()}><Redo2 className="size-4" /></B>
      </div>
      {panel && (
        <div className="mt-2 flex flex-wrap items-end gap-2 rounded-xl bg-mist p-2">
          <label className="min-w-60 flex-1">
            <span className="label">{panel === "link" ? "URL del enlace (vacío = quitar)" : "URL de la imagen (https)"}</span>
            <input autoFocus className="input" value={url} onChange={(e) => setUrl(e.target.value)} placeholder={panel === "link" ? "/tienda o https://…" : "https://…"} onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), apply())} />
          </label>
          {panel === "image" && (
            <label className="min-w-60 flex-1">
              <span className="label">Texto alternativo (qué se ve)</span>
              <input className="input" value={alt} onChange={(e) => setAlt(e.target.value)} placeholder="Atardecer en el Teide con el mar de nubes" />
            </label>
          )}
          <button type="button" onClick={apply} className="btn-primary btn-sm">Aplicar</button>
          <button type="button" onClick={() => setPanel(null)} className="btn-ghost btn-sm">Cancelar</button>
        </div>
      )}
    </div>
  );
}

function Field({ label, error, hint, children, className }: { label: string; error?: string; hint?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <label className={clsx("block", className)}>
      <span className="label">{label}</span>
      {children}
      {hint && !error && <span className="mt-1 block text-xs text-black/45">{hint}</span>}
      {error && <span className="mt-1 block text-xs font-semibold text-red-600">{error}</span>}
    </label>
  );
}

export function PostEditor({
  initial,
  isNew,
  options,
  groups,
  publicUrl,
}: {
  initial: EditorInitial;
  isNew: boolean;
  options: BlockOptions;
  /** Posts in the other language that can be linked as translation: group → label. */
  groups: Opt[];
  publicUrl?: string;
}) {
  const router = useRouter();
  const [d, setD] = useState(initial);
  const [slugEdited, setSlugEdited] = useState(!isNew || !!initial.slug);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [pending, start] = useTransition();
  const set = <K extends keyof EditorInitial>(k: K, v: EditorInitial[K]) => setD((x) => ({ ...x, [k]: v }));

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({ heading: { levels: [2, 3] }, link: { openOnClick: false, autolink: true, defaultProtocol: "https" }, code: false, codeBlock: false }),
      Image.configure({ inline: false }),
      VpBlock.configure(options),
    ],
    content: initial.html,
    editorProps: { attributes: { class: "prose-vp min-h-[420px] px-6 py-4 outline-none" } },
  });

  const save = (status: EditorInitial["status"]) =>
    start(async () => {
      const html = editor?.getHTML() ?? d.html;
      const r = await saveBlogPost({ ...d, status, html });
      setErrors(r.errors ?? {});
      toast(r.message ?? (r.status === "ok" ? "Guardado" : "Error"), r.status === "ok" ? "ok" : "info");
      if (r.status === "ok") {
        set("status", status);
        if (isNew && r.id) router.replace(`/admin/blog/${r.id}`);
        else router.refresh();
      }
    });

  const metaTitle = d.metaTitle || d.title;
  const metaDesc = d.metaDescription || d.excerpt;
  const path = d.lang === "en" ? `/en/blog/${d.slug || "…"}` : `/blog/${d.slug || "…"}`;
  const cats = BLOG_CATEGORIES[d.lang];

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
      <div className="min-w-0 space-y-4">
        <Field label="Título (H1)" error={errors.title}>
          <input
            className="input text-lg font-bold"
            placeholder="10 planes imprescindibles en Tenerife este verano"
            value={d.title}
            onChange={(e) => {
              set("title", e.target.value);
              if (!slugEdited) set("slug", slugify(e.target.value));
            }}
          />
        </Field>
        <Field label="Slug (URL)" error={errors.slug} hint={<>vengapass.com{path}</>}>
          <input
            className="input font-mono text-xs"
            placeholder="planes-imprescindibles-tenerife"
            value={d.slug}
            onChange={(e) => {
              setSlugEdited(true);
              set("slug", slugify(e.target.value));
            }}
          />
        </Field>
        <Field label="Entradilla (resumen en la lista y en Google si no hay meta descripción)">
          <textarea className="input" rows={2} value={d.excerpt} onChange={(e) => set("excerpt", e.target.value)} placeholder="Del Teide a los charcos de Garachico: ideas para disfrutar la isla…" />
        </Field>
        <div>
          <span className="label">Contenido</span>
          {errors.html && <p className="mb-1 text-xs font-semibold text-red-600">{errors.html}</p>}
          <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-black/10">
            {editor ? <Toolbar editor={editor} /> : <div className="h-12 border-b border-black/5" />}
            <EditorContent editor={editor} />
          </div>
          <p className="mt-1 text-xs text-black/45">Usa H2 para las secciones. Los bloques (Oferta, Rejilla, Banner) se ven como tarjetas en la web publicada.</p>
        </div>
      </div>

      <aside className="space-y-4">
        <div className="space-y-3 rounded-2xl bg-white p-4 ring-1 ring-black/5">
          <div className="flex items-center justify-between">
            <span className={clsx("chip px-2.5 py-0.5", d.status === "publicado" ? "bg-emerald-100 text-emerald-700" : "bg-black/5 text-black/60")}>{d.status === "publicado" ? "Publicado" : "Borrador"}</span>
            {publicUrl && d.status === "publicado" && <a href={publicUrl} target="_blank" className="text-xs font-semibold text-brand-600">Ver en la web ↗</a>}
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" disabled={pending} onClick={() => save("borrador")} className="btn-ghost btn-sm flex-1">{d.status === "publicado" ? "Despublicar y guardar" : "Guardar borrador"}</button>
            <button type="button" disabled={pending} onClick={() => save("publicado")} className="btn-primary btn-sm flex-1">{d.status === "publicado" ? "Guardar cambios" : "Publicar"}</button>
          </div>
          <Field label="Fecha de publicación" error={errors.publishedAt} hint="Con fecha futura no se ve hasta ese día.">
            <input type="date" className="input" value={d.publishedAt} onChange={(e) => set("publishedAt", e.target.value)} />
          </Field>
        </div>

        <div className="space-y-3 rounded-2xl bg-white p-4 ring-1 ring-black/5">
          <Field label="Idioma">
            <select className="input" value={d.lang} disabled={!isNew} onChange={(e) => setD((x) => ({ ...x, lang: e.target.value as "es" | "en", category: "", group: "" }))}>
              <option value="es">Español</option>
              <option value="en">English</option>
            </select>
          </Field>
          <Field label={`Versión en ${d.lang === "es" ? "inglés" : "español"} (hreflang)`} error={errors.group}>
            <select className="input" value={d.group ?? ""} onChange={(e) => set("group", e.target.value)}>
              <option value="">{initial.group && !groups.some((g) => g.value === initial.group) ? "Sin cambios" : "Ninguna"}</option>
              {groups.map((g) => <option key={g.value} value={g.value}>{g.label}</option>)}
            </select>
          </Field>
          <Field label="Categoría">
            <select className="input" value={d.category} onChange={(e) => set("category", e.target.value)}>
              <option value="">—</option>
              {[...new Set([...cats, ...(d.category ? [d.category] : [])])].map((x) => <option key={x}>{x}</option>)}
            </select>
          </Field>
          <Field label="Etiquetas" hint="Separadas por comas">
            <input className="input" value={d.tags} onChange={(e) => set("tags", e.target.value)} placeholder="teide, excursiones, sur de tenerife" />
          </Field>
          <Field label="Autor">
            <input className="input" value={d.author} onChange={(e) => set("author", e.target.value)} placeholder="Equipo Vengapass" />
          </Field>
        </div>

        <div className="space-y-3 rounded-2xl bg-white p-4 ring-1 ring-black/5">
          <Field label="Imagen de portada (URL https)" error={errors.coverUrl}>
            <input className="input" value={d.coverUrl} onChange={(e) => set("coverUrl", e.target.value)} placeholder="https://…" />
          </Field>
          {/^https:\/\//.test(d.coverUrl) && (
            // eslint-disable-next-line @next/next/no-img-element -- preview of an arbitrary URL
            <img src={d.coverUrl} alt="" className="aspect-[16/9] w-full rounded-xl object-cover" />
          )}
          <Field label="Texto alternativo de la portada" error={errors.coverAlt} hint="Describe lo que se ve, no repitas el título.">
            <input className="input" value={d.coverAlt} onChange={(e) => set("coverAlt", e.target.value)} placeholder="Grupo de amigos en kayak frente a Los Gigantes" />
          </Field>
        </div>

        <div className="space-y-3 rounded-2xl bg-white p-4 ring-1 ring-black/5">
          <p className="text-xs font-bold uppercase tracking-wider text-black/45">SEO</p>
          <Field label={`Meta título (${metaTitle.length}/60)`} error={errors.metaTitle} hint="Vacío = título del artículo">
            <input className="input" value={d.metaTitle} onChange={(e) => set("metaTitle", e.target.value)} placeholder={d.title || "Qué hacer en Tenerife: 10 planes"} />
          </Field>
          <Field label={`Meta descripción (${metaDesc.length}/155)`} error={errors.metaDescription} hint="Vacío = entradilla">
            <textarea className="input" rows={3} value={d.metaDescription} onChange={(e) => set("metaDescription", e.target.value)} placeholder={d.excerpt || "Descubre los mejores planes en Tenerife con descuento…"} />
          </Field>
          <div className="rounded-xl bg-mist p-3">
            <p className="truncate text-xs text-black/50">{SITE}{path}</p>
            <p className={clsx("mt-0.5 line-clamp-1 text-[15px] text-[#1a0dab]", metaTitle.length > 60 && "text-red-600")}>{metaTitle || "Título"} | Vengapass</p>
            <p className="mt-0.5 line-clamp-2 text-xs text-black/65">{metaDesc || "Descripción…"}</p>
          </div>
        </div>

        <div className="space-y-3 rounded-2xl bg-white p-4 ring-1 ring-black/5">
          <Field label="Ofertas relacionadas (debajo del artículo)" hint="Las ofertas de los bloques se añaden solas.">
            <select
              className="input"
              value=""
              onChange={(e) => {
                const v = e.target.value;
                if (!v) return;
                const cur = d.relatedOffers.split(",").map((x) => x.trim()).filter(Boolean);
                if (!cur.includes(v)) set("relatedOffers", [...cur, v].join(","));
              }}
            >
              <option value="">Añadir oferta…</option>
              {options.offers.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </Field>
          <ul className="space-y-1">
            {d.relatedOffers.split(",").map((x) => x.trim()).filter(Boolean).map((s) => (
              <li key={s} className="flex items-center gap-2 rounded-lg bg-mist px-2 py-1 text-xs">
                <span className="flex-1 truncate">{options.offers.find((o) => o.value === s)?.label ?? s}</span>
                <button type="button" className="font-bold text-red-600" aria-label="Quitar" onClick={() => set("relatedOffers", d.relatedOffers.split(",").map((x) => x.trim()).filter((x) => x && x !== s).join(","))}>×</button>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  );
}

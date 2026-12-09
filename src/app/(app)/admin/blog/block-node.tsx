"use client";

import { Node, NodeViewWrapper, ReactNodeViewRenderer, mergeAttributes, type ReactNodeViewProps } from "@tiptap/react";
import { useState } from "react";
import { Grid3x3, Megaphone, Tag, Trash2 } from "lucide-react";

export type Opt = { value: string; label: string };
export interface BlockOptions {
  offers: Opt[];
  categories: Opt[];
  zones: Opt[];
}

// Embeddable blocks stored as <div data-block="…" data-…></div> (see src/lib/blog/types.ts).
const ATTRS = ["block", "slug", "category", "zone", "limit", "image", "alt", "title", "text", "ctaLabel", "ctaHref"] as const;
type Attr = (typeof ATTRS)[number];
const dataName = (a: Attr) => `data-${a.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}`;

declare module "@tiptap/react" {
  interface Commands<ReturnType> {
    vpBlock: { insertVpBlock: (attrs: Partial<Record<Attr, string>>) => ReturnType };
  }
}

export const VpBlock = Node.create<BlockOptions>({
  name: "vpBlock",
  group: "block",
  atom: true,
  draggable: true,
  selectable: true,
  addOptions: () => ({ offers: [], categories: [], zones: [] }),
  addAttributes() {
    return Object.fromEntries(
      ATTRS.map((a) => [
        a,
        {
          default: a === "limit" ? "3" : "",
          parseHTML: (el: HTMLElement) => el.getAttribute(dataName(a)) ?? "",
          renderHTML: (attrs: Record<string, string>) => (attrs[a] ? { [dataName(a)]: attrs[a] } : {}),
        },
      ]),
    );
  },
  parseHTML: () => [{ tag: "div[data-block]" }],
  renderHTML: ({ HTMLAttributes }) => ["div", mergeAttributes(HTMLAttributes)],
  addCommands() {
    // Insert after the current selection: a selected block would otherwise be replaced.
    return { insertVpBlock: (attrs) => ({ state, commands }) => commands.insertContentAt(state.selection.to, { type: this.name, attrs }) };
  },
  addNodeView() {
    return ReactNodeViewRenderer(BlockView);
  },
});

function BlockView({ node, updateAttributes, deleteNode, extension, selected }: ReactNodeViewProps) {
  const a = node.attrs as Record<Attr, string>;
  const o = extension.options as BlockOptions;
  const [open, setOpen] = useState(!a.slug && !a.title && !a.category && !a.zone);
  const set = (k: Attr) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => updateAttributes({ [k]: e.target.value });
  const label = (list: Opt[], v: string) => list.find((x) => x.value === v)?.label ?? v;
  const Icon = a.block === "offer-card" ? Tag : a.block === "offer-grid" ? Grid3x3 : Megaphone;
  const summary =
    a.block === "offer-card"
      ? `Oferta: ${a.slug ? label(o.offers, a.slug) : "(elige una)"}`
      : a.block === "offer-grid"
        ? `Rejilla de ofertas · ${a.category ? label(o.categories, a.category) : "todas las categorías"} · ${a.zone ? label(o.zones, a.zone) : "toda la isla"} · ${a.limit || 3}`
        : `Banner: ${a.title || "(sin título)"}`;
  return (
    <NodeViewWrapper className={`my-4 rounded-2xl border-2 border-dashed bg-brand-50/60 p-4 ${selected ? "border-brand-500" : "border-brand-200"}`} contentEditable={false} data-drag-handle>
      <div className="flex items-center gap-3 text-sm">
        <Icon className="size-4 text-brand-600" />
        <span className="flex-1 font-semibold text-brand-800">{summary}</span>
        <button type="button" className="rounded-lg px-2 py-1 text-xs font-semibold ring-1 ring-black/10 hover:bg-white" onClick={() => setOpen(!open)}>
          {open ? "Cerrar" : "Editar"}
        </button>
        <button type="button" aria-label="Quitar bloque" className="rounded-lg p-1 text-red-600 hover:bg-red-50" onClick={deleteNode}>
          <Trash2 className="size-4" />
        </button>
      </div>
      {open && (
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {a.block === "offer-card" && (
            <label className="sm:col-span-2">
              <span className="label">Oferta</span>
              <select className="input" value={a.slug} onChange={set("slug")}>
                <option value="">Elige una oferta…</option>
                {o.offers.map((x) => <option key={x.value} value={x.value}>{x.label}</option>)}
              </select>
            </label>
          )}
          {a.block === "offer-grid" && (
            <>
              <label>
                <span className="label">Categoría</span>
                <select className="input" value={a.category} onChange={set("category")}>
                  <option value="">Todas</option>
                  {o.categories.map((x) => <option key={x.value} value={x.value}>{x.label}</option>)}
                </select>
              </label>
              <label>
                <span className="label">Zona</span>
                <select className="input" value={a.zone} onChange={set("zone")}>
                  <option value="">Toda la isla</option>
                  {o.zones.map((x) => <option key={x.value} value={x.value}>{x.label}</option>)}
                </select>
              </label>
              <label>
                <span className="label">Número de ofertas</span>
                <select className="input" value={a.limit || "3"} onChange={set("limit")}>
                  {["2", "3", "4", "6"].map((n) => <option key={n}>{n}</option>)}
                </select>
              </label>
            </>
          )}
          {a.block === "promo" && (
            <>
              <label className="sm:col-span-2"><span className="label">Título</span><input className="input" value={a.title} onChange={set("title")} placeholder="Ofertas de verano en Tenerife" /></label>
              <label className="sm:col-span-2"><span className="label">Texto</span><textarea className="input" rows={2} value={a.text} onChange={set("text")} placeholder="Hasta un 40 % de descuento en excursiones, spa y restaurantes." /></label>
              <label><span className="label">Imagen (URL https)</span><input className="input" value={a.image} onChange={set("image")} placeholder="https://…" /></label>
              <label><span className="label">Texto alternativo de la imagen</span><input className="input" value={a.alt} onChange={set("alt")} placeholder="Playa de Benijo al atardecer" /></label>
              <label><span className="label">Texto del botón</span><input className="input" value={a.ctaLabel} onChange={set("ctaLabel")} placeholder="Ver ofertas" /></label>
              <label><span className="label">Enlace del botón</span><input className="input" value={a.ctaHref} onChange={set("ctaHref")} placeholder="/tienda o https://…" /></label>
            </>
          )}
        </div>
      )}
    </NodeViewWrapper>
  );
}

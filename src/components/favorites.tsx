"use client";

import { Heart } from "lucide-react";
import { clsx } from "clsx";
import { useCallback, useSyncExternalStore } from "react";
import { useLang } from "./lang";
import { toast } from "./toast";

// Favourites live in this browser (localStorage) until accounts are backed by Supabase.
const KEY = "vp_favs_v1";
const EVENT = "vp-favs";
const EMPTY: number[] = [];
let cache: { raw: string | null; ids: number[] } = { raw: null, ids: EMPTY };

function read(): number[] {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(KEY);
  } catch {}
  if (raw === cache.raw) return cache.ids;
  let ids: number[] = EMPTY;
  try {
    const v = JSON.parse(raw ?? "[]");
    if (Array.isArray(v)) ids = v.filter((x): x is number => typeof x === "number");
  } catch {}
  cache = { raw, ids };
  return ids;
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

export function useFavorites() {
  const ids = useSyncExternalStore(subscribe, read, () => EMPTY);
  const ready = useSyncExternalStore(subscribe, () => true, () => false);
  const toggle = useCallback((id: number) => {
    const cur = read();
    const next = cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id];
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {}
    window.dispatchEvent(new Event(EVENT));
    return next.includes(id);
  }, []);
  return { ids, ready, toggle, has: (id: number) => ids.includes(id) };
}

export function FavoriteButton({ id, className, label }: { id: number; className?: string; label?: boolean }) {
  const { t } = useLang();
  const { has, toggle, ready } = useFavorites();
  const on = ready && has(id);
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={on ? t.favRemove : t.favAdd}
      title={on ? t.favRemove : t.favAdd}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toast(toggle(id) ? t.favAdded : t.favRemoved);
      }}
      className={clsx(
        "inline-flex items-center justify-center gap-2 rounded-full transition",
        label ? "btn-ghost" : "size-9 bg-white/90 shadow-md backdrop-blur hover:scale-105",
        className,
      )}
    >
      <Heart className={clsx("size-4", on ? "fill-magenta-500 text-magenta-500" : "text-ink")} />
      {label && <span>{on ? t.favRemove : t.favAdd}</span>}
    </button>
  );
}

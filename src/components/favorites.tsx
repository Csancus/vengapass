"use client";

import { Heart } from "lucide-react";
import { clsx } from "clsx";
import { useCallback, useEffect, useSyncExternalStore } from "react";
import { setFavorite, syncFavorites } from "@/app/actions/account";
import { useLang } from "./lang";
import { toast } from "./toast";

// Favourites live in this browser (localStorage). In database mode a logged-in user's favourites are the
// `favorites` rows: on the first page load after a login the local list is merged into the account, then
// the account list is mirrored into localStorage and every toggle is written through (actions/account.ts).
// Anonymous visitors and the preview (no Supabase session cookie) stay on localStorage only.
const KEY = "vp_favs_v1";
const UID = "vp_favs_uid"; // account the local list was last synced with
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

function write(ids: number[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(ids));
  } catch {}
  window.dispatchEvent(new Event(EVENT));
}

const store = {
  get: (k: string) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k: string, v: string | null) => { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch {} },
};
const hasSession = () => /(?:^|;\s*)sb-[^=]*-auth-token/.test(document.cookie);
let synced: Promise<void> | null = null; // once per page load
let syncing = false;
let linked = false; // the local list mirrors an account: toggles are written through
const pending = new Map<number, boolean>(); // toggles made while the first sync is still running

function sync() {
  if (!hasSession()) {
    // Logged out since the last sync: the list belonged to the account, start empty again.
    if (store.get(UID)) {
      store.set(UID, null);
      write(EMPTY);
    }
    return Promise.resolve();
  }
  syncing = true;
  return syncFavorites(read(), store.get(UID))
    .then((r) => {
      if (!r) return;
      linked = true;
      store.set(UID, r.uid);
      let ids = r.ids;
      for (const [id, on] of pending) {
        ids = on ? [...ids.filter((x) => x !== id), id] : ids.filter((x) => x !== id);
        void setFavorite(id, on).catch(() => {});
      }
      write(ids);
    })
    .catch(() => {})
    .finally(() => {
      syncing = false;
      pending.clear();
    });
}

export function useFavorites() {
  const ids = useSyncExternalStore(subscribe, read, () => EMPTY);
  const ready = useSyncExternalStore(subscribe, () => true, () => false);
  useEffect(() => {
    synced ??= sync();
  }, []);
  const toggle = useCallback((id: number) => {
    const cur = read();
    const on = !cur.includes(id);
    write(on ? [...cur, id] : cur.filter((x) => x !== id));
    if (linked) void setFavorite(id, on).catch(() => {});
    else if (syncing) pending.set(id, on);
    return on;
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

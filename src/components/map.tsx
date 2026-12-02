"use client";

import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";
import type { LatLng } from "@/lib/data/geo";

export type MapPin = {
  pos: LatLng;
  title: string;
  /** Short lines under the title (vendor, price…). Plain text only. */
  lines: string[];
  href?: string;
  linkLabel?: string;
  emoji?: string;
};

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/**
 * OpenStreetMap map (Leaflet). Loaded only in the browser; tiles come from tile.openstreetmap.org
 * (no cookies, mentioned in the privacy policy). Pins are custom div icons so no image assets are needed.
 */
export function OfferMap({ pins, center, zoom = 10, className = "h-[420px]", label }: { pins: MapPin[]; center: LatLng; zoom?: number; className?: string; label: string }) {
  const el = useRef<HTMLDivElement>(null);
  const key = JSON.stringify(pins.map((p) => [p.pos, p.title])) + center.join();

  useEffect(() => {
    let cancelled = false;
    let map: import("leaflet").Map | undefined;
    import("leaflet").then((L) => {
      if (cancelled || !el.current) return;
      map = L.map(el.current, { scrollWheelZoom: false, attributionControl: true }).setView(center, zoom);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 18,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      }).addTo(map);
      const bounds: LatLng[] = [];
      for (const p of pins) {
        const icon = L.divIcon({
          className: "",
          html: `<span class="vp-pin">${p.emoji ? esc(p.emoji) : ""}</span>`,
          iconSize: [34, 34],
          iconAnchor: [17, 34],
          popupAnchor: [0, -30],
        });
        const body =
          `<strong class="vp-pop-t">${esc(p.title)}</strong>` +
          p.lines.map((l) => `<span class="vp-pop-l">${esc(l)}</span>`).join("") +
          (p.href ? `<a class="vp-pop-a" href="${esc(p.href)}">${esc(p.linkLabel ?? "→")}</a>` : "");
        L.marker(p.pos, { icon, title: p.title, alt: p.title }).addTo(map).bindPopup(body);
        bounds.push(p.pos);
      }
      if (bounds.length > 1) map.fitBounds(bounds, { padding: [40, 40], maxZoom: 13 });
    });
    return () => {
      cancelled = true;
      map?.remove();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- re-create only when pins/center change
  }, [key, zoom]);

  return <div ref={el} role="region" aria-label={label} className={`relative z-0 overflow-hidden rounded-3xl bg-mist ring-1 ring-black/5 ${className}`} />;
}

"use client";

import { useLang } from "./lang";

import Image from "next/image";
import { useState } from "react";
import { clsx } from "clsx";

export function Gallery({ images, alt }: { images: string[]; alt: string }) {
  const [i, setI] = useState(0);
  return (
    <div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-mist">
        <Image src={images[i]} alt={alt} fill priority sizes="(max-width:1024px) 100vw, 60vw" className="object-cover" />
      </div>
      {images.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {images.map((src, k) => (
            <button
              key={src}
              onClick={() => setI(k)}
              aria-label={`Foto ${k + 1}`}
              className={clsx("relative h-16 w-24 shrink-0 overflow-hidden rounded-xl ring-2 transition", k === i ? "ring-brand-600" : "ring-transparent opacity-70 hover:opacity-100")}
            >
              <Image src={src} alt="" fill sizes="96px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function ShareButton({ title }: { title: string }) {
  const { lang, t } = useLang();
  return (
    <button
      className="text-sm font-semibold text-brand-600 hover:underline"
      onClick={async () => {
        const url = window.location.href;
        if (navigator.share) await navigator.share({ title, url }).catch(() => {});
        else {
          await navigator.clipboard.writeText(url);
          const { toast } = await import("./toast");
          toast(t.linkCopied);
        }
      }}
    >
      {lang === "en" ? "Share this deal" : "Compartir esta oferta"}
    </button>
  );
}

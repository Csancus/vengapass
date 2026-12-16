"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { AlertTriangle, Camera, CheckCircle2, Search, XCircle } from "lucide-react";
import { clsx } from "clsx";
import { toast } from "@/components/toast";
import { lookupVoucher, redeemVoucher, type RedeemView } from "@/app/actions/redeem";
import { codeFromScan } from "@/lib/redeem-url";

export interface RecentRedeem {
  key: string;
  holder: string;
  offer: string;
  redeemedAt: string;
}

type Detector = { detect: (src: CanvasImageSource) => Promise<{ rawValue: string }[]> };

const normalize = (scanned: string) => {
  const s = codeFromScan(scanned);
  const raw = s.toUpperCase().replace(/[^A-Z0-9]/g, "").replace(/^VP/, "");
  return raw.length === 8 ? `VP-${raw.slice(0, 4)}-${raw.slice(4)}` : s.toUpperCase().trim();
};

export function Redeemer({ recent: initialRecent, initialCode }: { recent: RecentRedeem[]; initialCode?: string }) {
  const [recent, setRecent] = useState(initialRecent);
  const [input, setInput] = useState("");
  const [found, setFound] = useState<RedeemView | null | "none">(null);
  const [pending, start] = useTransition();
  const [scanning, setScanning] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const lookup = (raw: string) => {
    const code = normalize(raw);
    setInput(code);
    start(async () => {
      const r = await lookupVoucher(code).catch(() => null);
      if (!r) return toast("No se pudo comprobar el código. Inténtalo de nuevo.", "info");
      if (r.ok) setFound(r.voucher);
      else if (r.error === "not-found") setFound("none");
      else toast(r.error, "info");
    });
  };

  const redeem = (code: string) => {
    start(async () => {
      const r = await redeemVoucher(code).catch(() => null);
      if (!r) return toast("No se pudo canjear. Revisa la conexión e inténtalo de nuevo.", "info");
      if (r.voucher) setFound(r.voucher);
      if (!r.ok) return toast(r.error === "not-found" ? "Código no encontrado." : r.error, "info");
      setRecent((l) => [{ key: `new-${Date.now()}`, holder: r.voucher.holder, offer: r.voucher.offer, redeemedAt: r.voucher.redeemedAt ?? "" }, ...l].slice(0, 8));
      toast("Bono canjeado. Se sumará a tu próximo pago.");
    });
  };

  const stop = () => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    setScanning(false);
  };

  useEffect(() => stop, []);

  // Opened from the voucher QR with the phone's own camera (/panel/canjear?c=CODE): look it up right away.
  const opened = useRef(false);
  useEffect(() => {
    if (initialCode && !opened.current) {
      opened.current = true;
      lookup(initialCode);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialCode]);

  const scan = async () => {
    const BD = (window as unknown as { BarcodeDetector?: new (o: { formats: string[] }) => Detector }).BarcodeDetector;
    if (!BD || !navigator.mediaDevices) {
      toast("Este navegador no escanea aquí. Abre la cámara del móvil y apunta al QR del bono: el enlace abre esta página con el código.", "info");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
      streamRef.current = stream;
      setScanning(true);
      const detector = new BD({ formats: ["qr_code"] });
      requestAnimationFrame(async function tick() {
        const v = videoRef.current;
        if (!streamRef.current) return;
        if (v && v.readyState >= 2) {
          if (!v.srcObject) v.srcObject = stream;
          const codes = await detector.detect(v).catch(() => []);
          if (codes[0]) {
            stop();
            lookup(codes[0].rawValue);
            return;
          }
        } else if (v && !v.srcObject) {
          v.srcObject = stream;
          v.play();
        }
        requestAnimationFrame(tick);
      });
    } catch {
      toast("No se pudo abrir la cámara.", "info");
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
      <div className="space-y-4">
        <div className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-black/5">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              lookup(input);
            }}
            className="flex gap-2"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="VP-XXXX-XXXX"
              autoCapitalize="characters"
              className="input h-14 flex-1 font-mono text-lg tracking-wider"
              aria-label="Código del bono"
            />
            <button disabled={pending} aria-label="Buscar bono" className="btn-dark h-14 px-6"><Search className="size-5" /></button>
          </form>
          <button onClick={scanning ? stop : scan} className="btn-primary mt-3 h-14 w-full text-base">
            <Camera className="size-5" /> {scanning ? "Cancelar escaneo" : "Escanear QR con la cámara"}
          </button>
          {scanning && <video ref={videoRef} playsInline muted className="mt-4 aspect-square w-full rounded-2xl bg-black object-cover" />}
        </div>

        {found === "none" && (
          <Result tone="red" icon={XCircle} title="Código no encontrado">
            Revisa que esté bien escrito. Si el cliente insiste, pídele el número de pedido y contacta con Vengapass.
          </Result>
        )}
        {found && found !== "none" && (
          <Result
            tone={found.status === "activo" ? "green" : found.status === "canjeado" ? "amber" : "red"}
            icon={found.status === "activo" ? CheckCircle2 : AlertTriangle}
            title={found.status === "activo" ? "Bono válido" : found.status === "canjeado" ? `Ya canjeado el ${found.redeemedAt}` : `Bono ${found.status}`}
          >
            <dl className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
              <dt className="text-black/50">Oferta</dt><dd className="font-semibold">{found.offer}</dd>
              <dt className="text-black/50">Cliente</dt><dd className="font-semibold">{found.holder}</dd>
              <dt className="text-black/50">Pedido</dt><dd className="font-mono">{found.orderId}</dd>
              <dt className="text-black/50">Válido hasta</dt><dd>{found.expires}</dd>
            </dl>
            {found.status === "activo" && (
              <button disabled={pending} onClick={() => redeem(found.code)} className="btn mt-4 h-12 w-full bg-emerald-600 text-base text-white hover:bg-emerald-700">
                {pending ? "Canjeando…" : "Canjear ahora"}
              </button>
            )}
          </Result>
        )}
      </div>

      <div className="rounded-3xl bg-white p-5 shadow-card ring-1 ring-black/5">
        <h2 className="font-display text-lg font-bold">Canjes recientes</h2>
        <ul className="mt-3 divide-y divide-black/5">
          {recent.map((v) => (
            <li key={v.key} className="flex items-center justify-between gap-3 py-2.5 text-sm">
              <span className="min-w-0">
                <span className="block truncate font-medium">{v.holder}</span>
                <span className="block truncate text-xs text-black/45">{v.offer}</span>
              </span>
              <span className="shrink-0 text-xs text-black/45">{v.redeemedAt}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Result({ tone, icon: Icon, title, children }: { tone: "green" | "amber" | "red"; icon: React.ComponentType<{ className?: string }>; title: string; children: React.ReactNode }) {
  const t = { green: "bg-emerald-50 ring-emerald-200 text-emerald-700", amber: "bg-amber-50 ring-amber-200 text-amber-700", red: "bg-red-50 ring-red-200 text-red-700" }[tone];
  return (
    <div className={clsx("rounded-3xl p-6 ring-1", t)}>
      <p className="flex items-center gap-2 font-display text-xl font-extrabold"><Icon className="size-6" />{title}</p>
      <div className="text-ink">{children}</div>
    </div>
  );
}

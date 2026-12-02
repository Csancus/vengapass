"use client";

import { useEffect, useRef, useState } from "react";
import { AlertTriangle, Camera, CheckCircle2, Search, XCircle } from "lucide-react";
import { clsx } from "clsx";
import { toast } from "@/components/toast";

export interface RedeemVoucher {
  code: string;
  holder: string;
  orderId: string;
  status: "activo" | "canjeado" | "caducado" | "reembolsado";
  offer: string;
  expires: string;
  redeemedAt?: string;
}

type Detector = { detect: (src: CanvasImageSource) => Promise<{ rawValue: string }[]> };

const normalize = (s: string) => {
  const raw = s.toUpperCase().replace(/[^A-Z0-9]/g, "").replace(/^VP/, "");
  return raw.length === 8 ? `VP-${raw.slice(0, 4)}-${raw.slice(4)}` : s.toUpperCase().trim();
};

export function Redeemer({ vouchers }: { vouchers: RedeemVoucher[] }) {
  const [list, setList] = useState(vouchers);
  const [input, setInput] = useState("");
  const [found, setFound] = useState<RedeemVoucher | null | "none">(null);
  const [scanning, setScanning] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const lookup = (raw: string) => {
    const code = normalize(raw);
    setInput(code);
    setFound(list.find((v) => v.code === code) ?? "none");
  };

  const redeem = (code: string) => {
    const today = new Date().toLocaleDateString("es-ES", { day: "numeric", month: "short", year: "numeric" });
    setList((l) => l.map((v) => (v.code === code ? { ...v, status: "canjeado", redeemedAt: today } : v)));
    setFound((f) => (f && f !== "none" ? { ...f, status: "canjeado", redeemedAt: today } : f));
    toast("Bono canjeado. Se sumará a tu próximo pago.");
  };

  const stop = () => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    setScanning(false);
  };

  useEffect(() => stop, []);

  const scan = async () => {
    const BD = (window as unknown as { BarcodeDetector?: new (o: { formats: string[] }) => Detector }).BarcodeDetector;
    if (!BD || !navigator.mediaDevices) {
      toast("Tu navegador no permite escanear. Escribe el código a mano.", "info");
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

  const recent = list.filter((v) => v.status === "canjeado" && v.redeemedAt).slice(0, 8);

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
            <button className="btn-dark h-14 px-6"><Search className="size-5" /></button>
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
              <button onClick={() => redeem(found.code)} className="btn mt-4 h-12 w-full bg-emerald-600 text-base text-white hover:bg-emerald-700">
                Canjear ahora
              </button>
            )}
          </Result>
        )}
      </div>

      <div className="rounded-3xl bg-white p-5 shadow-card ring-1 ring-black/5">
        <h2 className="font-display text-lg font-bold">Canjes recientes</h2>
        <ul className="mt-3 divide-y divide-black/5">
          {recent.map((v) => (
            <li key={v.code} className="flex items-center justify-between gap-3 py-2.5 text-sm">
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

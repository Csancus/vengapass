import Link from "next/link";
import { Logo } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="bg-grain flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <Logo className="h-10" />
      <p className="mt-10 font-display text-8xl font-extrabold text-gradient">404</p>
      <h1 className="mt-2 text-2xl font-bold">Esta página se fue de excursión</h1>
      <p className="mt-2 text-black/60">Puede que la oferta haya terminado o que el enlace no sea correcto.</p>
      <div className="mt-6 flex gap-3">
        <Link href="/" className="btn-primary">Ir al inicio</Link>
        <Link href="/tienda" className="btn-ghost">Ver ofertas</Link>
      </div>
    </div>
  );
}

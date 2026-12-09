import type { Metadata } from "next";
import Link from "next/link";
import { bricolage, inter } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Página no encontrada · Page not found | Vengapass",
  description: "Esta página de Vengapass no existe o la oferta ha terminado. This Vengapass page does not exist or the deal has ended.",
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="es" className={`${inter.variable} ${bricolage.variable} h-full`}>
      <body className="grid min-h-full place-items-center bg-grain p-6 text-center">
        <div>
          <p className="font-display text-7xl font-extrabold text-brand-600">404</p>
          <h1 className="mt-4 text-2xl font-extrabold">Esta página no existe · This page does not exist</h1>
          <div className="mt-6 flex justify-center gap-3">
            <Link href="/" className="btn-primary">Ir al inicio</Link>
            <Link href="/en" className="btn-ghost">Go to home</Link>
          </div>
        </div>
      </body>
    </html>
  );
}

import Link from "next/link";
import { checkUnsubToken } from "@/lib/email/send";
import { Confirm } from "./confirm";

export const metadata = { title: "Darse de baja de los emails", description: "Deja de recibir los emails con ofertas de Vengapass en Tenerife. Puedes volver a suscribirte cuando quieras desde tu perfil.", robots: { index: false } };

export default async function Unsubscribe({ searchParams }: { searchParams: Promise<{ e?: string; t?: string; ok?: string }> }) {
  const { e = "", t = "", ok } = await searchParams;
  const valid = !!e && !!t && checkUnsubToken(e, t);
  return (
    <main className="grid min-h-dvh place-items-center bg-mist px-4">
      <div className="card max-w-md p-8 text-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.png" alt="Vengapass" className="mx-auto h-10 w-auto" />
        {!valid ? (
          <>
            <h1 className="mt-6 font-display text-2xl font-bold">Enlace no válido</h1>
            <p className="mt-2 text-sm text-black/60">Usa el enlace del último email que recibiste. / Please use the link in the email you received.</p>
          </>
        ) : ok ? (
          <>
            <h1 className="mt-6 font-display text-2xl font-bold">Listo, te hemos dado de baja</h1>
            <p className="mt-2 text-sm text-black/60">No volverás a recibir emails comerciales en {e}. Los bonos y confirmaciones de compra te seguirán llegando.</p>
            <p className="mt-2 text-sm text-black/45">Done: you will not get marketing emails any more.</p>
          </>
        ) : (
          <>
            <h1 className="mt-6 font-display text-2xl font-bold">¿Dejar de recibir ofertas?</h1>
            <p className="mt-2 text-sm text-black/60">{e} dejará de recibir emails comerciales de Vengapass. / Stop marketing emails to this address?</p>
            <Confirm e={e} t={t} />
          </>
        )}
        <Link href="/" className="mt-6 inline-block text-sm font-semibold text-brand-700 hover:underline">vengapass.com</Link>
      </div>
    </main>
  );
}

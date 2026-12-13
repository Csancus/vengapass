import { SITE } from "@/lib/queries";

// Vengapass's own social accounts (SITE.instagram / SITE.facebook / SITE.whatsapp). Brand marks drawn inline
// (the icon set has no brand logos). Nothing is rendered for an account that is not configured.

const ICON = {
  instagram: "M12 2.2c3.2 0 3.6 0 4.8.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1.1.4 2.2.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1.1.4-2.2.4-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1.1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1.1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2zm0 4.6a5.2 5.2 0 1 0 0 10.4 5.2 5.2 0 0 0 0-10.4zm0 8.6a3.4 3.4 0 1 1 0-6.8 3.4 3.4 0 0 1 0 6.8zm5.4-9.9a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z",
  facebook: "M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.3v7A10 10 0 0 0 22 12z",
  whatsapp: "M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.8 14.2c-.2.7-1.4 1.3-2 1.4-.5.1-1.2.1-1.9-.1-.4-.1-1-.3-1.7-.6-3-1.3-4.9-4.3-5.1-4.5-.1-.2-1.2-1.6-1.2-3.1s.8-2.2 1.1-2.5c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.3.5-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.6 2.1 1.1 1 2.1 1.3 2.4 1.4.3.2.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3.1.2.1.7-.1 1.4z",
} as const;

export type SocialKind = keyof typeof ICON;

export function socialLinks(message?: string): { kind: SocialKind; label: string; href: string }[] {
  return [
    ...(SITE.instagram ? [{ kind: "instagram" as const, label: "Instagram", href: SITE.instagram }] : []),
    ...(SITE.facebook ? [{ kind: "facebook" as const, label: "Facebook", href: SITE.facebook }] : []),
    ...(SITE.whatsapp ? [{ kind: "whatsapp" as const, label: "WhatsApp", href: `https://wa.me/${SITE.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ""}` }] : []),
  ];
}

export function SocialIcon({ kind, className }: { kind: SocialKind; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d={ICON[kind]} />
    </svg>
  );
}

/** Row of round icon links (footer). */
export function SocialLinks({ className }: { className?: string }) {
  const links = socialLinks();
  if (!links.length) return null;
  return (
    <ul className={`flex gap-2 ${className ?? ""}`} data-testid="social-links">
      {links.map((l) => (
        <li key={l.kind}>
          <a href={l.href} target="_blank" rel="noopener me" aria-label={`Vengapass en ${l.label}`} title={l.label} className="grid size-9 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20">
            <SocialIcon kind={l.kind} className="size-4" />
          </a>
        </li>
      ))}
    </ul>
  );
}

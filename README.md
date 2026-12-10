# Vengapass (új verzió)

Bónusz- és kedvezmény-piactér Tenerifére: helyi partnerek ajánlatai, online vásárlás, QR-bón, beváltás a partnernél.
A mostani WordPress + WooCommerce + WC Vendors oldal (vengapass.com) újraírása Next.js-ben.

- Stack: Next.js 16 (App Router), React 19, Tailwind CSS 4, TypeScript
- Deploy: Vercel
- 2. fázis: Supabase (auth + adatbázis), Stripe Checkout + Connect, Resend

## Dokumentáció

- [docs/01-FELTERKEPEZES.md](docs/01-FELTERKEPEZES.md): a mostani oldal felmérése, URL-térkép, üzleti szabályok
- [docs/02-KONKURENCIA-ES-SEO.md](docs/02-KONKURENCIA-ES-SEO.md): konkurencia és a SEO-oldalak terve
- [docs/03-ALLAPOT-ES-UTEMTERV.md](docs/03-ALLAPOT-ES-UTEMTERV.md): mi kész, mi demó, mi jön
- [supabase/schema.sql](supabase/schema.sql): adatbázis-séma RLS-sel

## Fejlesztés

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npx eslint src
```

Demó belépés: `/acceder`, szerepkörönként egy kattintással (jelszó mindenhol: `demo`).

| Szerepkör | E-mail | Kezdőoldal |
|---|---|---|
| Admin (tulajdonos) | contact@vengapass.com | /admin – ide jönnek a jelentkezések és az aláírt szerződések (PDF) |
| Admin | admin@vengapass.com | /admin |
| Szerkesztő | contenido@vengapass.com | /admin |
| Partner | info@teidemotoexperience.com | /panel |
| Dolgozó | recepcion@teidemotoexperience.com | /panel/canjear |
| Vevő | sofia@example.com | /mi-cuenta |

Beváltáshoz kipróbálható bón: `VP-TEID-E189`.

## Szerkezet

```
src/app/(site)/      publikus oldalak (statikus generálás)
src/app/(site)/[landing]   SEO-landingek (src/lib/data/landings.ts)
src/app/lp/[slug]    hirdetési landingek (noindex)
src/app/panel/       partneri panel (colaborador, empleado)
src/app/admin/       admin (admin, editor)
src/lib/data/        demóadatok: catalog (kategóriák, zónák, partnerek, ajánlatok), ops, landings, posts
src/lib/auth.ts      demó-munkamenet + requireRole (Supabase Auth váltja)
src/proxy.ts         védett útvonalak előszűrése
content/legal/       a WP-ről átvett jogi szövegek
```

Minden deploy `noindex` + robots-tiltás, amíg a `SITE_INDEXABLE=1` env nincs beállítva (csak az éles vengapass.com domainre kell).

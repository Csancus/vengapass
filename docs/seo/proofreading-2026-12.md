# Proofreading pass, December 2026 (fr / de / it / ru)

Scope: src/lib/data/{fr,de,it,ru}, per-language blocks in src/app, src/components, src/lib (i18n, email, commerce), content/categories, docs/seo/articles, content/legal. content/places and content/top10 were not touched in this pass.

General finding: the existing texts were already near-native. Fixes are small and targeted.

## French
- Typography: category JSONs converted to non-breaking spaces before ; : ? ! » and after «, and curly apostrophes (previously plain spaces and straight apostrophes); review e-mail subject/body and feedback form, partner e-mails fixed likewise.
- Calques/wording: "comarque" -> "région", "droit d'entrée" -> "droit d'admission", "vin de récoltant" -> "vin de vigneron", "sablonneuse", "redescente", "bougies feux de Bengale" -> "bougies étincelles", "laurisilva" -> "laurisylve" (articles), "Trois formules" -> "Quatre formules" (4 items listed), duplicated "où l'on mange", "valables" -> "valides" (codes).
- Facts: Abades described as a pebble beach (coordinator request).
- Unsure: business landing description says Spanish/English/German while the same page advertises six languages (kept, mirrors EN source).

## German
- Fixes by the de/it worker: article missing "ein"/"einem", "Check" -> "Prüf", mixed du/ihr in a FAQ, grammar in the hiking article, Impressum wording. PDF note "in den in den AGB" and login e-mail "Der Link funktioniert einmal" rephrased.
- Unsure: business-facing flows (homepage business block, forms, partner e-mails) use Sie, consumer flows use du; left as is. "Reservier/Prüf" short imperatives kept as the established style.

## Italian
- "email" -> "e-mail" in category JSONs, "valle de" -> "valle di", "comarca", several Spanish-isms; "Benvenuto in" -> "Ti diamo il benvenuto in" in the partner welcome e-mail (gender-neutral).
- Unsure: straight vs curly apostrophes are mixed across the UI strings; not unified to avoid test breakage.

## Russian
- Terminology unified (папас арругадас, баракито, франгойо, тручас, серфер, wine appellations), calques and awkward phrasing in landings, zone guides and articles, GDPR parenthesis.
- UI: h1 "лучшим скидкам на Тенерифе", "Купите купон" tautology removed, "Тем временем" instead of repeated "пока", voucher "погасит ... в личном кабинете".
- Unsure: "Гомера" vs "Ла-Гомера"; "черне" glossed differently in two places.

## Files
See git log (commits prefixed "Proofread").

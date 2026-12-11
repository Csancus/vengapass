# Proofreading pass, December 2026 (fr / de / it / ru)

Scope: src/lib/data/{fr,de,it,ru}, per-language blocks in src/app, src/components, src/lib (i18n, email, commerce), content/categories, docs/seo/articles, content/legal. content/places and content/top10 were not touched in this pass.

General finding: the existing texts were already near-native. Fixes are small and targeted.

## French
- Typography: category JSONs converted to non-breaking spaces before ; : ? ! » and after «, and curly apostrophes (previously plain spaces and straight apostrophes); review e-mail subject/body and feedback form, partner e-mails fixed likewise.
- Calques/wording: "comarque" -> "région", "droit d'entrée" -> "droit d'admission", "vin de récoltant" -> "vin de vigneron", "sablonneuse", "redescente", "bougies feux de Bengale" -> "bougies étincelles", "laurisilva" -> "laurisylve" (articles), "Trois formules" -> "Quatre formules" (4 items listed), duplicated "où l'on mange", "valables" -> "valides" (codes).
- Facts: Abades described as a pebble beach (coordinator request).
- Resolved: business landing description now says six languages in every language (a2b0859).

## German
- Fixes by the de/it worker: article missing "ein"/"einem", "Check" -> "Prüf", mixed du/ihr in a FAQ, grammar in the hiking article, Impressum wording. PDF note "in den in den AGB" and login e-mail "Der Link funktioniert einmal" rephrased.
- Decided: Sie for business-facing flows (homepage business block, forms, partner e-mails), du for consumers, by design (7417cee). "Reservier/Prüf" short imperatives kept as the established style.

## Italian
- "email" -> "e-mail" in category JSONs, "valle de" -> "valle di", "comarca", several Spanish-isms; "Benvenuto in" -> "Ti diamo il benvenuto in" in the partner welcome e-mail (gender-neutral).
- Resolved: apostrophes unified to straight ' (the majority form: places, top 10, articles, legal, data); the six category JSONs and the it blocks of the homepage and How it works page converted (2026-12-11).

## Russian
- Terminology unified (папас арругадас, баракито, франгойо, тручас, серфер, wine appellations), calques and awkward phrasing in landings, zone guides and articles, GDPR parenthesis.
- UI: h1 "лучшим скидкам на Тенерифе", "Купите купон" tautology removed, "Тем временем" instead of repeated "пока", voucher "погасит ... в личном кабинете".
- Resolved (2026-12-11): "Ла-Гомера" everywhere (articles brought in line with the catalogue and places); "черне" glossed as "каменный окунь" in both places. A broken byte before "баракито" in the cuisine article (left by an earlier replace) fixed; ru articles re-imported to the live blog.

## Files
See git log (commits prefixed "Proofread").

## Places + Top 10 - fr/it
Scope: content/places/{fr,it} (38 files each) and content/top10/{fr,it} (13 each). Both languages were already near-native; fixes were mostly global terminology/consistency (mechanical scans over all strings) plus a first spot read; a second pass then read every file line by line (all 38 places and all 13 top-10 files in both fr and it).

French (about 55 fixes, 20 files)
- "comarque" -> "région" (31 occurrences; Acentejo, Isla Baja), "laurisilva" -> "laurisylve" (same choice as the earlier pass).
- Consistency: "la couronne forestière" -> "la Corona Forestal" (name used 19 times elsewhere); "plaza del/de la" -> "Plaza", "barranco de X" -> "Barranco de X", "mirador de X" -> "Mirador de X" when part of a proper name.
- Wording: "pinède de pins des Canaries" (redundant) -> "forêt de pins des Canaries"; "l'embarcation de la Virgen del Carmen" -> "l'embarquement" (fiestas.json).
- Typography already consistent (nbsp before ; : ! ? and inside « », straight apostrophes), no change.

Italian (about 50 fixes, 25 files)
- "valle de La Orotava / Güímar" -> "valle di ..." (kept official "DO Valle de Güímar" and "denominazione d'origine Valle de La Orotava"); same Plaza/Barranco/Mirador capitalisation as French.
- Grammar: "Delle piramidi a gradoni ... incuriosiscono chiunque" -> "Le piramidi ..." (top10/it/ninos.json).
- "comarca" was already translated as "regione"/"zona" in most places; "laurisilva" kept (standard Italian term). Accents and apostrophes were consistent (straight apostrophes throughout).

Second pass (full line-by-line read of every fr and it file): about 25 further sentence-level fixes.
- fr: "Drago Milenario" -> "Drago millénaire" (12 vs 3 occurrences, 13 changed); "place de la Libertad/de la Pila/del Charco" -> "Plaza ..." (13); top-10 titles left in Spanish "Basílica de Candelaria", "Pirámides de Güímar" -> "Basilique", "Pyramides"; "les Jardines Victoria" -> "le Jardín Victoria"; "le plus ancien sanctuaire" (église de la Concepción) -> "la plus ancienne église"; "éteindre les phares" -> "les lumières"; "porte son nom en son honneur" and "pins des Canaries de l'archipel" (redundant) tightened.
- it: "patatine" -> "patate novelle" (13 files); "comarca/Comarche" -> "zona/Zone" (incl. norte.json h2 "Comarche, paesi e comuni" -> "Zone, paesi e comuni"); leftover Spanish "de" -> "di/della" (guida/costa/centro/case "de La Guancha", "acclimatazione de La Orotava", "valle de La Orotava", "chiesa de la Concepción", "costa de La Orotava"); "dracena" -> "drago/dragonale" (La Orotava, norte, que-ver); "i Jardines Victoria" -> "il Jardín Victoria"; "corona forestale" -> "Corona Forestal"; "tra la piazza de la Libertad" -> "Plaza de la Libertad"; "a bagnomaria" -> "con i piedi in acqua"; "casette a righe" -> "cabine a righe"; a few awkward sentences (Pino Gordo trunk, "al calar del sole, il sole tramonta", "aperti a stagioni").

No e2e test strings changed (the only h2 touched is it/norte "Comarche, paesi e comuni", which no test asserts; checked with grep on tests/). No fact discrepancies with es found in either pass.

## Places + Top 10 - de/ru
Scope: content/places/{de,ru} (38 files each) and content/top10/{de,ru} (13 each). Both languages were already near-native. All 13 Top 10 files and every place file (hub and todo parts, all 43 de and 43 ru files) were later read line by line in a second pass, in addition to the mechanical scans (doubled words, punctuation spacing, term variants, case of place names).

German (about 25 fixes, 22 files)
- Compounds/hyphenation: "Teneriffa Reiseführer" -> "Teneriffa-Reiseführer"; hub titles "Teneriffa Norden/Süden/Westen Reiseführer" and "Teide-Nationalpark Reiseführer" rephrased to "Norden Teneriffas: Reiseführer zu ..." (no hyphenless compound; h2 still shares the h1 keyword).
- Calques and Spanish-isms: "Comarca Abona" -> "Region Abona"; fiestas outro "zu verstehen, wie wir sind" -> "die Insel von ihrer herzlichsten Seite kennenzulernen"; "Wenn Nordsee hereinkommt" -> "wenn aus Norden Grundsee hereinläuft"; "Spa-Circuit" -> "Wasserparcours"; "vom Einheimischen" -> "mit Tipps von Einheimischen".
- Grammar/typos: "Bummel durch ..." used as an imperative -> "Bummle"; "Rettungsschwimmer" -> "Rettungsschwimmern" (dative plural); "Technisch ist er nicht, aber" -> "nicht schwierig"; "ganzen halben Tag"; "nach der Überlieferung nach der Eroberung" (doubled "nach"); "dann wird es voll" -> "denn dann ..."; "Yachthafen" -> "Jachthafen" (13 vs 2 occurrences); "El Duque" -> "Playa del Duque"; "wie eine Folie" (es "lámina") -> "wie ein glatter Spiegel".
- Left as is: h1/metaTitle "Teneriffa Sehenswürdigkeiten" in top10 que-ver (deliberate SEO keyword, would normally read "Sehenswürdigkeiten auf Teneriffa"); "Naturpools" vs "Naturschwimmbecken" (mixed, both fine).

Russian (about 75 fixes, 40 files)
- Consistent place and proper names: "-де-Ла-" -> "-де-ла-" (Сан-Кристобаль-де-ла-Лагуна, Вилья-де-ла-Оротава, Сан-Себастьян-де-ла-Гомера; 20 occurrences), "Сезар" -> "Сесар" Манрике, "Лаго Мартианес" -> "Лаго-Мартианес", "Эль-Болуйо" -> "Эль-Больюльо", "Игесте" -> "Игуэсте", "Пуэрто-Колон" declined ("от Пуэрто-Колона"), "Каса-де-ла-Миэль" -> "Мьель", Santa Cruz carnival terms "мургас/компарсас" -> "мурги/компарсы".
- Terminology: "биосферный заповедник" -> "биосферный резерват" (UNESCO term, already used for Anaga); "праздник Тела Христова" -> "Тела Господня" and "Корпус-Кристи" -> "Корпус Кристи"; "серферы" -> "сёрферы"; "медианиас — средний высотный пояс" -> "пояс средних высот".
- Calques/awkward phrasing: "бассейные комплексы" -> "комплексы с бассейнами"; "водный круг" (circuito) -> "водные процедуры"; "какие мы" in the fiestas outro -> "местный характер"; "тинерфеньос" -> "жителей"; "На побережье царит рыба дня"; "Вглубь острова правит природа"; "самый хорошо хранимый секрет"; "На Коста-Адехе" -> "В Коста-Адехе"; case agreement in link lead-ins ("с подборкой лучших смотровых площадок"), "день на север" -> "на севере", "пол-Европы/пол-севера" -> "пол-Европы/полсевера", "с высотой 3715 метров является" -> apposition, "они быстро заканчиваются" -> "такие разрешения".
- Decision: kept the hyphenated "Ла-Гомера" (the standard Russian form, used 100+ times); the earlier "Гомера" vs "Ла-Гомера" question is closed, a scan finds no bare "Гомера" left. Regional terms "среднегорье" / "средние высоты" / "средневысотный пояс" stay mixed (all understandable, all used by the source translator); a unification would need grammar changes in about 130 places.

Second pass (full line-by-line read): de about 30 further sentence-level fixes in 20 files (e.g. "Überlieferung nach" word order, "besondersten", "belebteste Nacht", comma splices, missing nouns after "Kirche de la Luz", "Karnevale"); ru about 100 further fixes in all municipality files, including unification of terms: DO wording -> "наименование по происхождению", "Чинъеро" -> "Чиньеро", "франголло" -> "франгойо", "мургас/компарсас" -> "мурги/компарсы", "правит/царит рыба" -> "главное - рыба", "тинерфеньо" -> "жители острова". The "пол-Европы" change in the list above was wrong and was reverted by the coordinator (472ec4b); the hyphen is kept before a capital letter.

No e2e test strings changed (no h1/h2 asserted strings were touched except the de hub titles above, which are only checked for h1/h2 keyword overlap). No fact discrepancies with es found in the parts read.

import html, sys, json, os
sys.stdout.reconfigure(encoding="utf-8")
E = html.escape
HERE = os.path.dirname(os.path.abspath(__file__))
LANGS = ["hu", "en", "es"]


def L(hu, en, es):
    return {"hu": hu, "en": en, "es": es}


OK, PART, MISS = "ok", "part", "miss"
LBL = {OK: L("Megvan", "Done", "Hecho"), PART: L("Részben", "Partial", "Parcial"), MISS: L("Hiányzik", "Missing", "Falta")}

# comparison lists (already translated for the public status page)
CMP = json.load(open(os.path.join(HERE, "cmp_all.json"), encoding="utf-8"))

UI = {
    "title": L("Vengapass – funkció-audit a régi oldal alapján", "Vengapass – feature audit against the current site", "Vengapass – auditoría de funciones frente a la web actual"),
    "lead": L("A régi WordPress-oldal sitemapje (9 URL), mind a 16 publikált oldala, a menük és a bolt-, partner-, űrlap- és CRM-beállítások, minden szerepkörre összevetve az új oldallal. A WordPresshez csak olvasásra nyúltunk. Állapot: 2026-12-02. Kattints egy panelre a kinyitáshoz.",
              "The current WordPress site's sitemap (9 URLs), all 16 published pages, its menus and its shop, partner, form and CRM settings, compared with the new site for every role. WordPress was only read, never changed. Status: 2 Dec 2026. Click a panel to open it.",
              "El sitemap de la web actual en WordPress (9 URLs), sus 16 páginas publicadas, los menús y los ajustes de tienda, negocios, formularios y CRM, comparados con la nueva web para cada rol. En WordPress solo hemos leído, sin cambiar nada. Estado: 2/12/2026. Pulsa un panel para abrirlo."),
    "warnH": L("Két dolog a régi oldalon, amiről a tulajdonosnak tudnia kell", "Two things on the current site the owner should know", "Dos cosas de la web actual que la propietaria debe saber"),
    "warn1": L("A „Charming Quirk” bővítmény gyanús: ismeretlen szerző, és adatokat küld ki valahova. Javaslat: mentés, kikapcsolás, jelszócsere.",
               "The “Charming Quirk” plugin looks malicious: unknown author, and it sends data somewhere. Suggestion: back up, deactivate, change passwords.",
               "El plugin «Charming Quirk» es sospechoso: autor desconocido y envía datos a algún sitio. Recomendación: copia de seguridad, desactivarlo y cambiar contraseñas."),
    "warn2": L("A partnerrendszer globálisan a bevétel 85%-át írja jóvá a partnernek (15% jutalék), a szerződés viszont 30%-ot ír. A meglévő jutaléksorok is 85%-kal számoltak.",
               "The marketplace setting credits partners with 85 % of revenue (15 % commission), but the contract says 30 %. Existing commission lines were also calculated at 85 %.",
               "El ajuste del marketplace abona al negocio el 85 % (comisión del 15 %), pero el contrato dice 30 %. Las comisiones existentes también se calcularon al 85 %."),
    "cmpH": L("Összevetés a mostani oldallal", "Compared with the current site", "Comparado con la web actual"),
    "matrixH": L("Oldalak és funkciók szerepkörönként", "Pages and features by role", "Páginas y funciones por rol"),
    "cols": L(["Szerepkör", "Régi oldal", "Új oldal", "Állapot", "Megjegyzés"], ["Role", "Current site", "New site", "Status", "Note"], ["Rol", "Web actual", "Web nueva", "Estado", "Nota"]),
    "statesH": L("Állapotátmenetek", "State transitions", "Transiciones de estado"),
    "statesLead": L("Minden fő objektum életciklusa. Zöld: megvan; sárga: részben; piros, szaggatott: hiányzik.",
                    "The life cycle of each main object. Green: done; amber: partial; red, dashed: missing.",
                    "El ciclo de vida de cada objeto principal. Verde: hecho; ámbar: parcial; rojo discontinuo: falta."),
    "ucH": L("Use case ábra", "Use case diagram", "Diagrama de casos de uso"),
    "ucCap": L("Szereplők és a hozzájuk tartozó funkciók. Piros, szaggatott: hiányzik; sárga: részben.",
               "Actors and their use cases. Red, dashed: missing; amber: partial.",
               "Actores y sus casos de uso. Rojo discontinuo: falta; ámbar: parcial."),
    "gapsH": L("Hiányzó elemek fontossági sorrendben", "Missing items by priority", "Lo que falta, por prioridad"),
    "migrH": L("Adatmigráció – mi jön át", "Data migration – what moves over", "Migración de datos – qué se traslada"),
    "migrLead": L("Kevés az adat, így egyetlen export–import szkript elég. A domain átállásakor futtatjuk, addig a régi oldal változatlanul működik. Feltétel: Supabase-kulcsok.",
                  "There is little data, so one export–import script is enough. We run it at the domain switch; until then the current site keeps working unchanged. Requires the Supabase keys.",
                  "Hay pocos datos, así que basta un script de exportación e importación. Lo ejecutamos al cambiar el dominio; hasta entonces la web actual sigue igual. Requiere las claves de Supabase."),
    "migrCols": L(["Adat", "Darab", "Megjegyzés", "Új helye"], ["Data", "Count", "Note", "New location"], ["Dato", "Cantidad", "Nota", "Destino"]),
    "legend": L("A szaggatott vonal = hiányzó állapot vagy átmenet.", "Dashed line = missing state or transition.", "Línea discontinua = estado o transición que falta."),
    "sumOk": L("megvan", "done", "hecho"), "sumPart": L("részben", "partial", "parcial"), "sumMiss": L("hiányzik", "missing", "falta"),
    "inProgress": L("A „részben” tételek többsége az éles kulcsokra vár (Stripe, adatbázis); a Google-belépés tervezett.", "Most partial items wait for the live keys (Stripe, database); Google sign-in is planned.", "La mayoría de lo parcial espera las claves reales (Stripe, base de datos); el acceso con Google está previsto."),
}

MACHINES = [
    (L("Partnerjelentkezés", "Partner application", "Solicitud de negocio"),
     L("Jelentkezéstől az aktív fiókig. Régen: űrlap → CRM-címke → szerződés-űrlap.", "From application to active account. Before: form → CRM tag → contract form.", "De la solicitud a la cuenta activa. Antes: formulario → etiqueta CRM → formulario del contrato."),
     [("nueva", L("Új", "New", "Nueva"), OK), ("aprobada", L("Aláírásra vár", "Awaiting signature", "Pendiente de firma"), OK), ("firmada", L("Aláírva, aktív", "Signed, active", "Firmada, activa"), OK),
      ("rechazada", L("Elutasítva", "Rejected", "Rechazada"), OK), ("lejart", L("Link lejárt", "Link expired", "Enlace caducado"), OK)],
     [("nueva", "aprobada", L("admin jóváhagy", "admin approves", "admin aprueba"), OK), ("aprobada", "firmada", L("partner aláír", "partner signs", "el negocio firma"), OK),
      ("nueva", "rechazada", L("admin elutasít", "admin rejects", "admin rechaza"), OK), ("aprobada", "lejart", L("14 nap után", "after 14 days", "tras 14 días"), OK),
      ("lejart", "aprobada", L("új link", "new link", "nuevo enlace"), OK)]),
    (L("Partner (vállalkozás)", "Partner (business)", "Negocio"),
     L("A szerződés 9. pontja: a partner bármikor kiléphet, a függő voucherek után még el kell számolni.", "Contract clause 9: the partner can leave at any time; pending vouchers are still settled.", "Cláusula 9: el negocio puede darse de baja cuando quiera; los bonos pendientes se liquidan igualmente."),
     [("activo", L("Aktív", "Active", "Activo"), OK), ("suspendido", L("Felfüggesztve", "Suspended", "Suspendido"), OK), ("baja", L("Kilépés folyamatban", "Leaving", "Baja en curso"), OK), ("cerrado", L("Megszűnt", "Closed", "Cerrado"), OK)],
     [("activo", "suspendido", L("admin", "admin", "admin"), OK), ("suspendido", "activo", L("admin", "admin", "admin"), OK), ("activo", "baja", L("kilépési kérés", "exit request", "solicitud de baja"), OK), ("baja", "cerrado", L("elszámolás után", "after settlement", "tras liquidar"), OK)]),
    (L("Ajánlat", "Offer", "Oferta"), L("Beküldés → ellenőrzés → értékesítés.", "Submission → review → sale.", "Envío → revisión → venta."),
     [("pendiente", L("Ellenőrzésre vár", "In review", "En revisión"), OK), ("rechazada", L("Javítandó", "Needs changes", "Necesita cambios"), OK), ("publicada", L("Publikált", "Published", "Publicada"), OK),
      ("pausada", L("Szüneteltetve", "Paused", "Pausada"), OK), ("agotada", L("Elfogyott", "Sold out", "Agotada"), PART), ("archivada", L("Archivált", "Archived", "Archivada"), OK)],
     [("pendiente", "publicada", L("admin publikál", "admin publishes", "admin publica"), OK), ("pendiente", "rechazada", L("admin visszaküld", "admin returns", "admin devuelve"), OK),
      ("rechazada", "pendiente", L("partner javít", "partner fixes", "el negocio corrige"), OK), ("publicada", "pausada", L("partner/admin", "partner/admin", "negocio/admin"), OK),
      ("pausada", "publicada", L("partner/admin", "partner/admin", "negocio/admin"), OK), ("publicada", "agotada", L("készlet 0", "stock 0", "stock 0"), PART),
      ("publicada", "pendiente", L("módosítás", "edit", "edición"), OK), ("pausada", "archivada", L("archiválás", "archive", "archivar"), OK)]),
    (L("Rendelés", "Order", "Pedido"), L("A fizetés most szimulált; élesben a Stripe-webhook váltja az állapotot.", "Payment is simulated for now; live, the Stripe webhook changes the state.", "El pago está simulado; en producción lo cambia el webhook de Stripe."),
     [("carrito", L("Kosár", "Cart", "Carrito"), OK), ("pendiente", L("Fizetésre vár", "Awaiting payment", "Pendiente de pago"), PART), ("pagado", L("Fizetve", "Paid", "Pagado"), OK),
      ("fallido", L("Sikertelen fizetés", "Payment failed", "Pago fallido"), OK), ("reembolsado", L("Visszatérítve", "Refunded", "Reembolsado"), OK)],
     [("carrito", "pendiente", L("pénztár", "checkout", "pago"), OK), ("pendiente", "pagado", L("Stripe OK", "Stripe OK", "Stripe OK"), PART),
      ("pendiente", "fallido", L("Stripe hiba", "Stripe error", "error de Stripe"), OK), ("pagado", "reembolsado", L("admin", "admin", "admin"), OK)]),
    (L("Voucher", "Voucher", "Bono"), L("Régen: PDF voucher + havi kódlista e-mailben; most a partner a panelen váltja be.", "Before: PDF voucher + monthly code list by email; now the partner redeems in the dashboard.", "Antes: bono en PDF + lista mensual de códigos por email; ahora el negocio canjea en su panel."),
     [("activo", L("Érvényes", "Valid", "Activo"), OK), ("canjeado", L("Beváltva", "Redeemed", "Canjeado"), OK), ("caducado", L("Lejárt", "Expired", "Caducado"), OK), ("reembolsado", L("Visszatérítve", "Refunded", "Reembolsado"), OK)],
     [("activo", "canjeado", L("partner beváltja", "partner redeems", "el negocio canjea"), OK), ("activo", "canjeado", L("no-show, admin", "no-show, admin", "no-show, admin"), OK),
      ("activo", "caducado", L("3 hónap után", "after 3 months", "tras 3 meses"), OK), ("activo", "reembolsado", L("admin", "admin", "admin"), OK)]),
    (L("Kifizetés", "Payout", "Liquidación"), L("A szerződés 5. pontja: 30 napig visszatartható, kifizetés a hó 15-ig.", "Contract clause 5: can be held for up to 30 days; paid by the 15th.", "Cláusula 5: retención de hasta 30 días; pago hasta el día 15."),
     [("abierto", L("Gyűlik", "Accruing", "Acumulando"), OK), ("pendiente", L("Kifizetésre vár", "Due", "Pendiente"), OK), ("retenido", L("Visszatartva", "On hold", "Retenido"), OK), ("pagado", L("Kifizetve", "Paid", "Pagado"), OK)],
     [("abierto", "pendiente", L("hónap zárása", "month close", "cierre de mes"), OK), ("pendiente", "pagado", L("admin utal", "admin pays", "admin transfiere"), OK),
      ("pendiente", "retenido", L("vita / chargeback", "dispute / chargeback", "disputa / contracargo"), OK), ("retenido", "pendiente", L("rendezve", "resolved", "resuelto"), OK)]),
    (L("Vélemény", "Review", "Opinión"), L("", "", ""),
     [("nueva", L("Új", "New", "Nueva"), OK), ("publicada", L("Publikált", "Published", "Publicada"), OK), ("oculta", L("Rejtett", "Hidden", "Oculta"), OK)],
     [("nueva", "publicada", L("moderál", "moderate", "moderar"), OK), ("nueva", "oculta", L("moderál", "moderate", "moderar"), OK), ("publicada", "oculta", L("moderál", "moderate", "moderar"), OK)]),
]

ACTORS = [
    (L("Vendég", "Guest", "Visitante"), [
        (L("Böngészés, keresés, térkép", "Browse, search, map", "Navegar, buscar, mapa"), OK), (L("Ajánlat megnézése", "View an offer", "Ver una oferta"), OK),
        (L("Kosár és fizetés", "Cart and payment", "Carrito y pago"), PART), (L("Ajándék voucher", "Gift voucher", "Bono regalo"), OK),
        (L("Kuponkód beváltása", "Use a coupon code", "Usar un cupón"), OK), (L("Partnernek jelentkezik", "Apply as a partner", "Solicitar alta de negocio"), OK),
        (L("Vélemény írása", "Write a review", "Escribir una opinión"), OK), (L("Kapcsolat, WhatsApp", "Contact, WhatsApp", "Contacto, WhatsApp"), OK), (L("Blog, útmutatók", "Blog, guides", "Blog, guías"), OK)]),
    (L("Vásárló", "Customer", "Cliente"), [
        (L("Belépés e-mailes linkkel", "Log in with email link", "Acceso con enlace por email"), OK), (L("Belépés Google-fiókkal (tervezett)", "Google sign-in (planned)", "Acceso con Google (previsto)"), MISS), (L("Rendeléseim", "My orders", "Mis pedidos"), OK), (L("Voucherjeim", "My vouchers", "Mis bonos"), OK),
        (L("Voucher PDF letöltése", "Download voucher PDF", "Descargar bono en PDF"), OK), (L("Számla letöltése", "Download invoice", "Descargar factura"), OK),
        (L("Profil", "Profile", "Perfil"), OK), (L("Leiratkozás", "Unsubscribe", "Darse de baja"), OK), (L("Visszatérítés kérése", "Request a refund", "Pedir reembolso"), PART)]),
    (L("Partner (tulajdonos)", "Partner (owner)", "Negocio (titular)"), [
        (L("Szerződés aláírása", "Sign the agreement", "Firmar el contrato"), OK), (L("Ajánlat beküldése", "Submit an offer", "Enviar una oferta"), OK),
        (L("Ajánlat módosítása", "Edit an offer", "Editar una oferta"), OK), (L("Szüneteltetés", "Pause", "Pausar"), OK), (L("Voucher beváltása", "Redeem vouchers", "Canjear bonos"), OK),
        (L("Eladások", "Sales", "Ventas"), OK), (L("Kifizetések, jutalék", "Payouts, commission", "Pagos, comisión"), OK), (L("IBAN megadása", "Add IBAN", "Añadir IBAN"), OK),
        (L("Csapat", "Team", "Equipo"), OK), (L("Vállalkozás adatai", "Business details", "Datos del negocio"), OK), (L("Véleményeim", "My reviews", "Mis opiniones"), OK),
        (L("Elszámolás exportja (CSV)", "Export statement (CSV)", "Exportar liquidación (CSV)"), OK), (L("Saját kuponok", "Own coupons", "Cupones propios"), OK),
        (L("Értesítés eladáskor", "Sale notification", "Aviso de venta"), OK), (L("Kilépés", "Leave the platform", "Darse de baja"), OK)]),
    (L("Partner (alkalmazott)", "Partner (staff)", "Negocio (empleado)"), [(L("Voucher beváltása", "Redeem vouchers", "Canjear bonos"), OK)]),
    (L("Szerkesztő", "Editor", "Editor"), [
        (L("Ajánlatok moderálása", "Moderate offers", "Revisar ofertas"), OK), (L("Vélemények moderálása", "Moderate reviews", "Moderar opiniones"), OK),
        (L("Tartalom, SEO", "Content, SEO", "Contenido, SEO"), OK), (L("Blogszerkesztő", "Blog editor", "Editor del blog"), OK)]),
    (L("Admin", "Admin", "Admin"), [
        (L("Jelentkezések, jóváhagyás", "Applications, approval", "Solicitudes, aprobación"), OK), (L("Jutalék partnerenként", "Commission per partner", "Comisión por negocio"), OK),
        (L("Partnerek kezelése", "Manage partners", "Gestionar negocios"), OK), (L("Rendelések", "Orders", "Pedidos"), OK), (L("Voucherek", "Vouchers", "Bonos"), OK),
        (L("Kifizetések", "Payouts", "Liquidaciones"), OK), (L("Felhasználók", "Users", "Usuarios"), OK), (L("E-mail kampány", "Email campaigns", "Campañas de email"), OK),
        (L("Beállítások", "Settings", "Ajustes"), OK), (L("Kuponok kezelése", "Manage coupons", "Gestionar cupones"), OK), (L("No-show beváltás", "No-show redemption", "Canje por no-show"), OK),
        (L("Partner megszüntetése", "Close a partner", "Cerrar un negocio"), OK), (L("Tevékenységnapló", "Activity log", "Registro de actividad"), OK),
        (L("Adatmigráció a régi oldalról", "Migrate data from the current site", "Migrar datos de la web actual"), OK)]),
    (L("Rendszer (automatikus)", "System (automatic)", "Sistema (automático)"), [
        (L("Voucher e-mail vásárlás után", "Voucher email after purchase", "Email del bono tras la compra"), OK),
        (L("Értesítők (jelentkezés, aláírás, ajánlat)", "Alerts (application, signing, offer)", "Avisos (solicitud, firma, oferta)"), OK),
        (L("Voucher lejáratása", "Voucher expiry", "Caducidad de bonos"), OK), (L("Havi elszámolás", "Monthly statement", "Liquidación mensual"), OK),
        (L("Stripe-fizetés visszaigazolása", "Stripe payment confirmation", "Confirmación de pago Stripe"), PART)]),
]

R = {"g": L("Vendég", "Guest", "Visitante"), "p": L("Partner", "Partner", "Negocio"), "c": L("Vásárló", "Customer", "Cliente"), "a": L("Admin", "Admin", "Admin")}
MATRIX = [
    ("g", "/ (Inicio), /tienda, /categoria-producto/*", L("Főoldal, bolt, 6 kategória, zóna- és térképoldalak", "Home, shop, 6 categories, zone and map pages", "Inicio, tienda, 6 categorías, zonas y mapa"), OK, L("", "", "")),
    ("g", "/producto/* (6)", L("/producto/[slug] – mind a 6 megvan", "/producto/[slug] – all 6", "/producto/[slug] – las 6"), OK, L("A képeket a migráció hozza át.", "Images come over with the migration.", "Las imágenes llegan con la migración.")),
    ("g", "/compra, /finalizar-pedido", L("/carrito, /finalizar-pedido, /pedido-confirmado", "/carrito, /finalizar-pedido, /pedido-confirmado", "/carrito, /finalizar-pedido, /pedido-confirmado"), PART, L("A Stripe kész, az éles kulcsokkal kapcsol be.", "Stripe is built; it switches on with the live keys.", "Stripe listo; se activa con las claves reales.")),
    ("g", "/vendedor, /vendors/*", L("/negocios, /vendors/[slug] + vélemények", "/negocios, /vendors/[slug] + reviews", "/negocios, /vendors/[slug] + opiniones"), OK, L("", "", "")),
    ("g", "/registro-de-vendedor → /registro-enviado", L("Ugyanez, a régi mezőkkel", "Same, with the old fields", "Igual, con los mismos campos"), OK, L("", "", "")),
    ("g", "/feedback", L("/feedback + moderálás", "/feedback + moderation", "/feedback + moderación"), OK, L("", "", "")),
    ("g", "/como-funciona, /blog, legal", L("Megvan; blogmotor kész", "Done; blog engine ready", "Hecho; motor de blog listo"), OK, L("", "", "")),
    ("g", L("Kuponkód a pénztárban", "Coupon code at checkout", "Cupón en el pago"), L("—", "—", "—"), OK, L("Admin és partner is létrehozhat kupont.", "Admin and partners can create coupons.", "Admin y negocios pueden crear cupones.")),
    ("p", "/finalizar-registro?seguridad_token=…", L("/finalizar-registro?t=<egyedi>", "/finalizar-registro?t=<unique>", "/finalizar-registro?t=<único>"), OK, L("A régi link mindenkinél ugyanaz volt.", "The old link was the same for everyone.", "El enlace antiguo era igual para todos.")),
    ("p", L("Termékek beküldése, élő termék szerkesztése", "Submit products, edit live products", "Enviar productos, editar productos publicados"), L("/panel/ofertas", "/panel/ofertas", "/panel/ofertas"), OK, L("Az élő ajánlat módosítása jóváhagyásra vár, addig a régi marad kint.", "Edits to a live offer wait for approval; the old version stays live.", "Los cambios esperan aprobación; mientras sigue la versión actual.")),
    ("p", L("Rendelések", "Orders", "Pedidos"), L("/panel/ventas", "/panel/ventas", "/panel/ventas"), OK, L("", "", "")),
    ("p", L("Jutalék és export", "Commission and export", "Comisiones y exportación"), L("/panel/pagos", "/panel/pagos", "/panel/pagos"), OK, L("CSV-export eladásokról és kifizetésekről.", "CSV export of sales and payouts.", "Exportación CSV de ventas y pagos.")),
    ("p", L("Értékelések", "Ratings", "Valoraciones"), L("—", "—", "—"), OK, L("Panel › Opiniones: átlag és eloszlás.", "Panel › Opiniones: average and breakdown.", "Panel › Opiniones: media y desglose.")),
    ("p", L("Kuponkezelés", "Coupon management", "Gestión de cupones"), L("—", "—", "—"), OK, L("", "", "")),
    ("p", L("Bolt beállításai", "Store settings", "Ajustes de la tienda"), L("/panel/negocio", "/panel/negocio", "/panel/negocio"), OK, L("", "", "")),
    ("p", L("Voucher-beváltás havi kódlistával", "Redemption via monthly code list", "Canje con lista mensual de códigos"), L("/panel/canjear (kód/QR)", "/panel/canjear (code/QR)", "/panel/canjear (código/QR)"), OK, L("Azonnali, alkalmazottnak is.", "Instant, staff too.", "Al momento, también empleados.")),
    ("p", L("IBAN később", "IBAN later", "IBAN más tarde"), L("/panel/pagos", "/panel/pagos", "/panel/pagos"), OK, L("", "", "")),
    ("p", L("E-mail eladáskor", "Email on sale", "Email al vender"), L("—", "—", "—"), OK, L("", "", "")),
    ("c", L("Rendelések", "Orders", "Pedidos"), L("/mi-cuenta/pedidos", "/mi-cuenta/pedidos", "/mi-cuenta/pedidos"), OK, L("", "", "")),
    ("c", L("Mis Vengapass + PDF voucher", "Mis Vengapass + PDF voucher", "Mis Vengapass + bono PDF"), L("/mi-cuenta/bonos + e-mail", "/mi-cuenta/bonos + email", "/mi-cuenta/bonos + email"), OK, L("PDF voucher QR-kóddal.", "PDF voucher with QR code.", "Bono PDF con código QR.")),
    ("c", L("PDF számla", "PDF invoice", "Factura PDF"), L("—", "—", "—"), OK, L("", "", "")),
    ("c", L("Fiókadatok, jelszó, kilépés", "Account, password, logout", "Cuenta, contraseña, salir"), L("/mi-cuenta/perfil, jelszó nélkül", "/mi-cuenta/perfil, passwordless", "/mi-cuenta/perfil, sin contraseña"), OK, L("", "", "")),
    ("a", L("Űrlap-bejegyzések (54 + 27)", "Form entries (54 + 27)", "Entradas de formularios (54 + 27)"), L("Admin › Solicitudes", "Admin › Solicitudes", "Admin › Solicitudes"), OK, L("", "", "")),
    ("a", L("CRM: címke = jóváhagyás", "CRM: tag = approval", "CRM: etiqueta = aprobación"), L("Jóváhagyás gomb + e-mailek", "Approve button + emails", "Botón aprobar + emails"), OK, L("", "", "")),
    ("a", L("Partnerlista, jutalék", "Partner list, commission", "Lista de negocios, comisión"), L("Admin › Negocios, jutalék partnerenként", "Admin › Negocios, per-partner commission", "Admin › Negocios, comisión por negocio"), OK, L("", "", "")),
    ("a", L("Termék jóváhagyása", "Product approval", "Aprobación de productos"), L("Admin › Ofertas", "Admin › Ofertas", "Admin › Ofertas"), OK, L("", "", "")),
    ("a", L("Rendelések, visszatérítés", "Orders, refunds", "Pedidos, reembolsos"), L("Admin › Pedidos", "Admin › Pedidos", "Admin › Pedidos"), OK, L("", "", "")),
    ("a", L("Voucherek beváltása", "Voucher redemption", "Canje de bonos"), L("Admin › Bonos", "Admin › Bonos", "Admin › Bonos"), OK, L("No-show gomb is van.", "No-show button included.", "Incluye botón de no-show.")),
    ("a", L("Jutalékok, kifizetés", "Commissions, payouts", "Comisiones, pagos"), L("Admin › Pagos", "Admin › Pagos", "Admin › Pagos"), OK, L("", "", "")),
    ("a", L("Kuponok", "Coupons", "Cupones"), L("—", "—", "—"), OK, L("", "", "")),
    ("a", L("Felhasználók, szerepkörök", "Users, roles", "Usuarios, roles"), L("Admin › Usuarios", "Admin › Usuarios", "Admin › Usuarios"), OK, L("", "", "")),
    ("a", L("Tevékenységnapló", "Activity log", "Registro de actividad"), L("—", "—", "—"), OK, L("", "", "")),
    ("a", L("SEO, cookie, oldalak", "SEO, cookies, pages", "SEO, cookies, páginas"), L("Admin › SEO, Blog; cookie-sáv", "Admin › SEO, Blog; cookie banner", "Admin › SEO, Blog; banner de cookies"), OK, L("", "", "")),
    ("a", L("PDF-sablonok", "PDF templates", "Plantillas PDF"), L("Szerződés nyomtatható", "Agreement printable", "Contrato imprimible"), OK, L("Voucher és számla PDF is.", "Voucher and invoice PDFs too.", "También bono y factura en PDF.")),
    ("a", L("Mentés", "Backups", "Copias de seguridad"), L("Supabase napi mentés", "Supabase daily backup", "Copia diaria de Supabase"), PART, L("Élesítéskor.", "At go-live.", "Al lanzar.")),
]

GAPS = [
    ("1", L("Stripe-fizetés élesítése", "Go live with Stripe payments", "Activar pagos con Stripe"), L("Nélküle nincs bevétel.", "No revenue without it.", "Sin esto no hay ingresos.")),
    ("1", L("Adatmigráció a régi oldalról", "Data migration from the current site", "Migración de datos de la web actual"), L("Kevés az adat, egy szkripttel átjön.", "Little data; one script moves it.", "Pocos datos; un script los traslada.")),
    ("1", L("Voucher PDF + számla PDF", "Voucher PDF + invoice PDF", "Bono PDF + factura PDF"), L("A régi oldal mindkettőt küldte.", "The current site sends both.", "La web actual envía ambos.")),
    ("2", L("Értesítés a partnernek eladáskor", "Sale notification to the partner", "Aviso de venta al negocio"), L("A régi e-mail ígéri.", "Promised in the old email.", "Lo promete el email actual.")),
    ("2", L("Voucher-lejárat + no-show beváltás", "Voucher expiry + no-show redemption", "Caducidad + canje por no-show"), L("Szerződés 4. pont.", "Contract clause 4.", "Cláusula 4.")),
    ("2", L("Élő ajánlat módosítása újraellenőrzéssel", "Edit a live offer with re-review", "Editar oferta publicada con revisión"), L("", "", "")),
    ("2", L("Partner kilépése", "Partner exit", "Baja del negocio"), L("Szerződés 9. pont.", "Contract clause 9.", "Cláusula 9.")),
    ("2", L("Kifizetés visszatartása", "Payout hold", "Retención de pagos"), L("Szerződés 5. pont.", "Contract clause 5.", "Cláusula 5.")),
    ("2", L("Google-fiókos belépés", "Google sign-in", "Acceso con Google"), L("Tervezett; egyelőre az e-mailes belépőlink készült el.", "Planned; the email login link is done first.", "Previsto; de momento está hecho el enlace por email.")),
    ("3", L("Kuponkódok (admin + partner)", "Coupon codes (admin + partner)", "Cupones (admin + negocio)"), L("", "", "")),
    ("3", L("Partner: véleményeim, CSV-export", "Partner: my reviews, CSV export", "Negocio: mis opiniones, exportar CSV"), L("", "", "")),
    ("3", L("Tevékenységnapló", "Activity log", "Registro de actividad"), L("", "", "")),
    ("3", L("Aláírási link lejárata", "Signing link expiry", "Caducidad del enlace de firma"), L("", "", "")),
]

MIGR = [
    (L("Partnerek", "Partners", "Negocios"), "3", L("ebből 2 teszt", "2 of them tests", "2 de prueba"), L("partnerek + fiókok", "partners + accounts", "negocios + cuentas")),
    (L("Felhasználók", "Users", "Usuarios"), "6", L("3 admin, 3 partner", "3 admins, 3 partners", "3 admins, 3 negocios"), L("fiókok", "accounts", "cuentas")),
    (L("Ajánlatok", "Offers", "Ofertas"), "6", L("képekkel, térkép-koordinátával", "with images and map coordinates", "con imágenes y coordenadas"), L("ajánlatok", "offers", "ofertas")),
    (L("Médiafájlok", "Media files", "Archivos"), "279", L("", "", ""), L("képtár", "file storage", "almacén de archivos")),
    (L("Rendelések", "Orders", "Pedidos"), "1", L("teszt jellegű", "test-like", "de prueba"), L("rendelések + voucherek", "orders + vouchers", "pedidos + bonos")),
    (L("Jutalék-sorok", "Commission lines", "Comisiones"), "14", L("13 visszafordított", "13 reversed", "13 revertidas"), L("kifizetések (archív)", "payouts (archive)", "liquidaciones (archivo)")),
    (L("Jelentkezések", "Applications", "Solicitudes"), "54", L("", "", ""), L("jelentkezések", "applications", "solicitudes")),
    (L("Aláírt szerződések", "Signed agreements", "Contratos firmados"), "27", L("szöveg, IP, időbélyeg megőrizve", "text, IP, timestamp kept", "se conservan texto, IP y fecha"), L("jelentkezések", "applications", "solicitudes")),
    (L("CRM-kontaktok", "CRM contacts", "Contactos CRM"), "3", L("", "", ""), L("e-mail címlista", "email list", "lista de email")),
]


def tx(v, lang):
    return v[lang] if isinstance(v, dict) else v


def machine_svg(title, states, trans, lang):
    W_BOX, H_BOX, GAP = 132, 40, 58
    n = len(states)
    W = 30 + n * W_BOX + (n - 1) * GAP + 30
    pos = {s[0]: 30 + i * (W_BOX + GAP) for i, s in enumerate(states)}
    keys = list(pos)
    yb = 120
    parts, above, below = [], 0, 0
    for (a, b, lab, st) in trans:
        lab = tx(lab, lang)
        xa, xb = pos[a] + W_BOX / 2, pos[b] + W_BOX / 2
        adj = abs(keys.index(a) - keys.index(b)) == 1
        fwd = xb > xa
        dash = ' stroke-dasharray="5 4"' if st != OK else ""
        if adj and fwd:
            x1, x2, y = pos[a] + W_BOX, pos[b], yb + H_BOX / 2
            parts.append(f'<line x1="{x1}" y1="{y}" x2="{x2 - 2}" y2="{y}" class="e {st}"{dash} marker-end="url(#ar)"/>')
            parts.append(f'<text x="{(x1 + x2) / 2}" y="{y - 7}" class="tl {st}" text-anchor="middle">{E(lab)}</text>')
            continue
        if fwd:
            above += 1
            h = 26 + above * 20
            y0 = yb
            d = f"M{xa + 10},{y0} C{xa + 10},{y0 - h} {xb - 10},{y0 - h} {xb - 10},{y0}"
            ly = y0 - h * 0.75 - 3
        else:
            below += 1
            h = 26 + below * 20
            y0 = yb + H_BOX
            d = f"M{xa - 10},{y0} C{xa - 10},{y0 + h} {xb + 10},{y0 + h} {xb + 10},{y0}"
            ly = y0 + h * 0.75 + 12
        parts.append(f'<path d="{d}" class="e {st}" fill="none"{dash} marker-end="url(#ar)"/>')
        parts.append(f'<text x="{(xa + xb) / 2}" y="{ly}" class="tl {st}" text-anchor="middle">{E(lab)}</text>')
    for sid, lab, st in states:
        x = pos[sid]
        dash = ' stroke-dasharray="5 4"' if st == MISS else ""
        parts.append(f'<rect x="{x}" y="{yb}" width="{W_BOX}" height="{H_BOX}" rx="10" class="s {st}"{dash}/>')
        parts.append(f'<text x="{x + W_BOX / 2}" y="{yb + 25}" text-anchor="middle" class="sl">{E(tx(lab, lang))}</text>')
    H = yb + H_BOX + 40 + below * 22 + 30
    return (f'<svg viewBox="0 0 {W} {H}" style="width:{W}px" role="img" aria-label="{E(title)}">'
            '<defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">'
            '<path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs>' + "".join(parts) + "</svg>")


def usecase(lang):
    out = []
    for actor, ucs in ACTORS:
        W, row_h = 260, 34
        H = 92 + len(ucs) * row_h + 6
        cx = W / 2
        g = [f'<circle cx="{cx}" cy="18" r="8" class="fig"/><line x1="{cx}" y1="26" x2="{cx}" y2="46" class="fig"/>'
             f'<line x1="{cx - 12}" y1="33" x2="{cx + 12}" y2="33" class="fig"/><line x1="{cx}" y1="46" x2="{cx - 10}" y2="60" class="fig"/>'
             f'<line x1="{cx}" y1="46" x2="{cx + 10}" y2="60" class="fig"/>',
             f'<text x="{cx}" y="78" text-anchor="middle" class="al">{E(tx(actor, lang))}</text>']
        for j, (uc, st) in enumerate(ucs):
            y = 92 + j * row_h
            dash = ' stroke-dasharray="5 4"' if st == MISS else ""
            g.append(f'<ellipse cx="{cx}" cy="{y + 13}" rx="{W / 2 - 8}" ry="14" class="s {st}"{dash}/>')
            g.append(f'<text x="{cx}" y="{y + 17}" text-anchor="middle" class="ul">{E(tx(uc, lang))}</text>')
        out.append(f'<svg viewBox="0 0 {W} {H}" style="width:{W}px" role="img" aria-label="{E(tx(actor, lang))}">' + "".join(g) + "</svg>")
    return '<div class="ucgrid">' + "".join(out) + "</div>"


def counts():
    c = {OK: 0, PART: 0, MISS: 0}
    for r in MATRIX:
        c[r[3]] += 1
    for _, u in ACTORS:
        for _, st in u:
            c[st] += 1
    return c


def badge(st, lang):
    return f'<span class="b {st}">{E(LBL[st][lang])}</span>'


def panel(title, body, meta=""):
    return f'<details class="panel"><summary><span class="ttl">{title}</span>{meta}</summary><div class="body">{body}</div></details>'


def mini(sts, lang):
    c = {OK: 0, PART: 0, MISS: 0}
    for s in sts:
        c[s] += 1
    return '<span class="mini">' + "".join(f'<span class="b {k}">{v}</span>' for k, v in c.items() if v) + "</span>"


def section(lang):
    u = {k: tx(v, lang) for k, v in UI.items()}
    c = counts()
    cm = CMP[lang]
    lst = lambda xs: "<ul>" + "".join(f"<li>{E(x)}</li>" for x in xs) + "</ul>"
    cmp_body = (f'<div class="cmp"><div><h3 class="ok">{E(cm["cmpSameH"])}</h3>{lst(cm["cmpSame"])}</div>'
                f'<div><h3 class="part">{E(cm["cmpDiffH"])}</h3>{lst(cm["cmpDiff"])}</div><div><h3>{E(cm["cmpNewH"])}</h3>{lst(cm["cmpNew"])}</div></div>')
    rows = "".join(f"<tr><td>{E(R[r][lang])}</td><td>{E(tx(o, lang))}</td><td>{E(tx(n, lang))}</td><td>{badge(s, lang)}</td><td class='note'>{E(tx(no, lang))}</td></tr>"
                   for r, o, n, s, no in MATRIX)
    cols = "".join(f"<th>{E(x)}</th>" for x in u["cols"])
    matrix_body = f'<div class="wrap"><table><thead><tr>{cols}</tr></thead><tbody>{rows}</tbody></table></div>'
    machines = "".join(
        panel(E(tx(t, lang)), f'<figure>{machine_svg(tx(t, lang), s, tr, lang)}<figcaption>{E(tx(cap, lang))}</figcaption></figure>', mini([x[2] for x in s] + [x[3] for x in tr], lang))
        for t, cap, s, tr in MACHINES)
    states_body = f'<p class="lead">{E(u["statesLead"])} {E(u["legend"])}</p>{machines}'
    uc_body = f'<figure>{usecase(lang)}<figcaption>{E(u["ucCap"])}</figcaption></figure>'
    gaps_body = '<ul class="gaps">' + "".join(f"<li><span class='p p{p}'>P{p}</span> <b>{E(tx(t, lang))}</b>{(' – ' + E(tx(w, lang))) if tx(w, lang) else ''}</li>" for p, t, w in GAPS) + "</ul>"
    mc = "".join(f"<th>{E(x)}</th>" for x in u["migrCols"])
    mrows = "".join(f"<tr><td>{E(tx(a, lang))}</td><td class='num'>{b}</td><td>{E(tx(cc, lang))}</td><td>{E(tx(d, lang))}</td></tr>" for a, b, cc, d in MIGR)
    migr_body = f'<p class="lead">{E(u["migrLead"])}</p><div class="wrap"><table><thead><tr>{mc}</tr></thead><tbody>{mrows}</tbody></table></div>'
    warn_body = f'<p>1. {E(u["warn1"])}</p><p>2. {E(u["warn2"])}</p>'
    all_ucs = [st for _, ucs in ACTORS for _, st in ucs]
    return f"""<section class="lang" data-lang="{lang}" lang="{lang}"{'' if lang == 'hu' else ' hidden'}>
<h1>{E(u['title'])}</h1><p class="lead">{E(u['lead'])}</p>
<div class="sum"><div><b>{c[OK]}</b>{E(u['sumOk'])}</div><div><b>{c[PART]}</b>{E(u['sumPart'])}</div><div><b>{c[MISS]}</b>{E(u['sumMiss'])}</div><div class="note2">{E(u['inProgress'])}</div></div>
{panel(E(u['cmpH']), cmp_body)}
{panel(E(u['matrixH']), matrix_body, mini([r[3] for r in MATRIX], lang))}
{panel(E(u['statesH']), states_body)}
{panel(E(u['ucH']), uc_body, mini(all_ucs, lang))}
{panel(E(u['gapsH']), gaps_body)}
{panel(E(u['migrH']), migr_body)}
</section>"""

# ---------------------------------------------------------------- to-do tab (go-live tasks after the 2026-12-04 code audit)
TODO_UI = {
    "tab": L(["Audit", "Teendők"], ["Audit", "To-do"], ["Auditoría", "Pendientes"]),
    "h": L("Élesítés előtti teendők", "Before go-live", "Antes de salir en producción"),
    "lead": L("A 2026-12-04-i kódaudit javításai után maradt feladatok. A pipák csak ebben a böngészőben maradnak meg.",
              "Tasks left after the fixes from the 4 Dec 2026 code audit. Ticks are kept in this browser only.",
              "Tareas pendientes tras las correcciones de la auditoría de código del 4/12/2026. Las marcas solo se guardan en este navegador."),
    "done": L("kész", "done", "hecho"),
    "reset": L("Pipák törlése", "Clear ticks", "Borrar marcas"),
}
TODO = [
    (L("Adatbázis (Supabase)", "Database (Supabase)", "Base de datos (Supabase)"), [
        ("sql", L("Az új increment_coupon_use függvény futtatása", "Run the new increment_coupon_use function", "Ejecutar la nueva función increment_coupon_use"),
         L("supabase/schema.sql vége. Amíg nincs fent, egyidejű rendeléseknél elveszhet egy-egy kuponhasználat.",
           "End of supabase/schema.sql. Until it is in place, a coupon use can be lost when orders arrive at the same time.",
           "Final de supabase/schema.sql. Mientras no esté, puede perderse algún uso de cupón con pedidos simultáneos.")),
        ("push", L("A javítások feltöltése (push)", "Push the fixes", "Subir las correcciones (push)"),
         L("A commit helyben megvan, még nincs fent.", "The commit exists locally, not pushed yet.", "El commit está en local, aún sin subir.")),
    ]),
    (L("Tesztelés valódi adatbázissal", "Testing with the real database", "Pruebas con la base de datos real"), [
        ("redeem", L("Beváltás két eszközről egyszerre", "Redeem from two devices at once", "Canjear desde dos dispositivos a la vez"),
         L("Csak az egyik sikerülhet; frissítés után is beváltott marad.", "Only one may succeed; it stays redeemed after reload.", "Solo uno puede funcionar; sigue canjeado al recargar.")),
        ("webhook", L("Stripe-esemény kétszer, egyszerre", "Stripe event delivered twice at once", "Evento de Stripe recibido dos veces a la vez"),
         L("Egy bónkészlet, egy számlaszám, egy e-mail.", "One set of vouchers, one invoice number, one email.", "Un juego de bonos, un número de factura, un email.")),
        ("coupon", L("Kuponhasználat egyidejű rendeléseknél", "Coupon count with simultaneous orders", "Usos de cupón con pedidos simultáneos"),
         L("Két rendelés után pontosan +2.", "Exactly +2 after two orders.", "Exactamente +2 tras dos pedidos.")),
        ("offer", L("Ajánlat publikálása foglalt URL-lel", "Publish an offer whose URL is taken", "Publicar una oferta con URL ocupada"),
         L("Utótagos URL vagy hibaüzenet, hamis siker nem.", "Suffixed URL or an error, never a false success.", "URL con sufijo o error, nunca un falso éxito.")),
        ("unsub", L("Egykattintásos leiratkozás Gmailből", "One-click unsubscribe from Gmail", "Baja con un clic desde Gmail"),
         L("Bekerül a tiltólistára, a következő kampány kihagyja.", "Added to the suppression list; the next campaign skips it.", "Entra en la lista de exclusión; la siguiente campaña lo omite.")),
        ("login", L("Belépőlink szerepkörönként", "Login link per role", "Enlace de acceso por rol"),
         L("Admin → /admin, partner → /panel, dolgozó → beváltás, angol → angol oldal.", "Admin → /admin, partner → /panel, staff → redeem, English → English page.", "Admin → /admin, negocio → /panel, empleado → canje, inglés → página en inglés.")),
    ]),
    (L("Opcionális", "Optional", "Opcional"), [
        ("oldpanel", L("A régi eladói panel átnézése egy partnerfiókkal", "Review the current partner dashboard with a partner account", "Revisar el panel de negocio actual con una cuenta de negocio"),
         L("Csak olvasva, engedély után.", "Read-only, once approved.", "Solo lectura, previa autorización.")),
    ]),
]


def todo_section(lang):
    u = {k: tx(v, lang) for k, v in TODO_UI.items()}
    groups = "".join(
        f'<div class="tgrp"><h3>{E(tx(g, lang))}</h3><ul class="todo">'
        + "".join(f'<li><label><input type="checkbox" data-k="{k}"><span><b>{E(tx(t, lang))}</b><small>{E(tx(n, lang))}</small></span></label></li>' for k, t, n in items)
        + "</ul></div>"
        for g, items in TODO)
    return (f'<section class="lang" data-lang="{lang}" lang="{lang}"{"" if lang == "hu" else " hidden"}>'
            f'<h1>{E(u["h"])}</h1><p class="lead">{E(u["lead"])}</p>'
            f'<p class="tcount"><span class="tc">0</span> / <span class="tt">0</span> {E(u["done"])} <button type="button" class="treset">{E(u["reset"])}</button></p>{groups}</section>')


body = "".join(section(l) for l in LANGS)
todo_body = "".join(todo_section(l) for l in LANGS)
TABS = {l: tx(TODO_UI["tab"], l) for l in LANGS}
page = f"""<!DOCTYPE html>
<html lang="hu"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Vengapass – funkció-audit</title>
<style>
:root{{--bg:#f7f5fb;--fg:#1d1530;--mut:#6b6480;--card:#fff;--line:#ece8f6;--acc:#5d45ba;--accb:#f4f1fe;--mag:#e32e8b;--ok:#0f8a5f;--okb:#e3f6ee;--part:#b26b00;--partb:#fff2dc;--miss:#c81f75;--missb:#fde7f1}}
@media (prefers-color-scheme:dark){{:root{{--bg:#140f22;--fg:#ece8f6;--mut:#a59fb8;--card:#1d1530;--line:#2e2546;--acc:#b3a1f5;--accb:#2a1f54;--mag:#f05aa6;--ok:#4fd1a0;--okb:#123326;--part:#f2b45a;--partb:#3a2a10;--miss:#f05aa6;--missb:#3d1630}}}}
*{{box-sizing:border-box}}body{{margin:0;background:var(--bg);color:var(--fg);font:15px/1.55 system-ui,-apple-system,Segoe UI,sans-serif}}
header.top{{position:sticky;top:0;z-index:5;background:linear-gradient(90deg,#5d45ba,#8700a8 55%,#e32e8b);color:#fff;box-shadow:0 6px 24px rgb(93 69 186 / .25)}}
header.top .in{{max-width:1180px;margin:0 auto;padding:10px 20px;display:flex;justify-content:space-between;align-items:center;gap:12px}}
header.top b{{color:#fff;font:800 18px 'Bricolage Grotesque',system-ui,sans-serif;letter-spacing:-.02em}}.sw{{display:flex;gap:4px;background:rgb(255 255 255 / .16);border-radius:99px;padding:3px}}
.sw button{{border:0;background:transparent;color:#fff;font:700 13px system-ui;padding:6px 12px;border-radius:99px;cursor:pointer}}.sw button[aria-pressed=true]{{background:#fff;color:#5d45ba}}
main{{max-width:1180px;margin:0 auto;padding:28px 20px 80px}}h1{{font:800 32px/1.15 'Bricolage Grotesque',system-ui,sans-serif;letter-spacing:-.02em;margin:0 0 8px;background:linear-gradient(90deg,#5d45ba,#8700a8,#e32e8b);-webkit-background-clip:text;background-clip:text;color:transparent}}h3{{margin:0 0 6px;font-size:16px}}
p.lead{{color:var(--mut);max-width:840px}}.sum{{display:flex;gap:12px;flex-wrap:wrap;margin:18px 0 22px;align-items:stretch}}.sum div{{background:var(--card);border:1px solid var(--line);border-radius:18px;box-shadow:0 2px 10px rgb(29 21 48 / .05);padding:12px 16px;min-width:130px}}
.sum b{{font:800 26px 'Bricolage Grotesque',system-ui,sans-serif;display:block;color:var(--acc)}}.sum .note2{{flex:1;color:var(--mut);display:flex;align-items:center;min-width:220px}}
details.panel{{background:var(--card);border:1px solid var(--line);border-radius:20px;margin:12px 0;overflow:hidden;box-shadow:0 2px 10px rgb(29 21 48 / .05)}}details.panel[open]{{box-shadow:0 10px 30px rgb(93 69 186 / .12)}}
details.panel>summary{{list-style:none;cursor:pointer;padding:14px 18px;display:flex;justify-content:space-between;align-items:center;gap:12px;font:800 17px 'Bricolage Grotesque',system-ui,sans-serif;letter-spacing:-.01em}}
details.panel>summary::-webkit-details-marker{{display:none}}details.panel>summary::before{{content:"▸";color:var(--mag);margin-right:10px;transition:transform .15s}}
details.panel[open]>summary::before{{transform:rotate(90deg)}}details.panel>summary .ttl{{flex:1}}details.panel>summary:hover{{background:var(--accb)}}
details.panel .body{{padding:4px 18px 18px;border-top:1px solid var(--line)}}details.panel details.panel{{margin:10px 0;border-radius:12px}}details.panel details.panel>summary{{font-size:15px;padding:10px 14px}}
.mini{{display:flex;gap:4px}}
table{{width:100%;border-collapse:collapse;font-size:14px}}th,td{{text-align:left;padding:9px 12px;border-bottom:1px solid var(--line);vertical-align:top}}
th{{font-size:12px;text-transform:uppercase;letter-spacing:.04em;color:var(--mut);background:var(--accb)}}td.note{{color:var(--mut);font-size:13px}}td.num{{font-variant-numeric:tabular-nums;font-weight:700}}.wrap{{overflow-x:auto;margin-top:12px}}
.b{{display:inline-block;padding:2px 8px;border-radius:99px;font-size:12px;font-weight:700;white-space:nowrap}}.b.ok{{background:var(--okb);color:var(--ok)}}.b.part{{background:var(--partb);color:var(--part)}}.b.miss{{background:var(--missb);color:var(--miss)}}
figure{{margin:12px 0;overflow-x:auto}}figcaption{{color:var(--mut);font-size:13px;margin-top:6px}}
svg{{max-width:100%;height:auto;color:var(--fg)}}svg .s{{stroke-width:1.6}}svg .s.ok{{fill:var(--okb);stroke:var(--ok)}}svg .s.part{{fill:var(--partb);stroke:var(--part)}}svg .s.miss{{fill:var(--missb);stroke:var(--miss)}}
svg .e{{stroke-width:1.5}}svg .e.ok{{stroke:currentColor;opacity:.7}}svg .e.part{{stroke:var(--part)}}svg .e.miss{{stroke:var(--miss)}}
svg text{{fill:currentColor;font:12px system-ui,sans-serif}}svg .sl{{font-weight:700}}svg .tl{{font-size:11px}}svg .tl.part{{fill:var(--part)}}svg .tl.miss{{fill:var(--miss)}}svg .al{{font-weight:800;font-size:13px}}svg .ul{{font-size:11.5px}}
svg .fig{{stroke:var(--mag);stroke-width:1.6;fill:none}}.ucgrid{{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:18px;align-items:start}}
.cmp{{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:14px;margin-top:12px}}.cmp div{{background:var(--bg);border:1px solid var(--line);border-radius:14px;padding:12px 16px}}
.cmp h3.ok{{color:var(--ok)}}.cmp h3.part{{color:var(--part)}}.cmp ul{{padding-left:18px;margin:6px 0}}.cmp li{{margin:4px 0}}
ul.gaps{{list-style:none;padding:0}}ul.gaps li{{background:var(--bg);border:1px solid var(--line);border-radius:12px;padding:10px 14px;margin:8px 0}}
.p{{font-size:11px;font-weight:800;padding:2px 7px;border-radius:6px}}.p1{{background:var(--missb);color:var(--miss)}}.p2{{background:var(--partb);color:var(--part)}}.p3{{background:var(--okb);color:var(--ok)}}
.tabs{{display:flex;gap:4px;max-width:1180px;margin:0 auto;padding:0 20px 8px}}.tabs button{{border:0;background:rgb(255 255 255 / .16);color:#fff;font:700 14px system-ui;padding:8px 16px;min-height:40px;border-radius:10px;cursor:pointer}}.tabs button[aria-selected=true]{{background:#fff;color:#5d45ba}}
.tgrp{{background:var(--card);border:1px solid var(--line);border-radius:20px;padding:6px 18px 8px;margin:12px 0}}.tgrp h3{{font:800 17px 'Bricolage Grotesque',system-ui,sans-serif;margin:12px 0 4px}}
ul.todo{{list-style:none;margin:0;padding:0}}ul.todo li{{border-top:1px solid var(--line)}}ul.todo li:first-child{{border-top:0}}ul.todo label{{display:flex;gap:12px;padding:12px 0;cursor:pointer;align-items:flex-start}}
ul.todo input{{width:20px;height:20px;margin:2px 0 0;accent-color:var(--acc);flex:none}}ul.todo b{{display:block;font-weight:600}}ul.todo small{{display:block;color:var(--mut);font-size:13px;margin-top:2px}}
ul.todo input:checked+span b{{text-decoration:line-through;color:var(--mut)}}.tcount{{font-weight:700}}.treset{{margin-left:10px;font:600 13px system-ui;background:var(--card);color:var(--fg);border:1px solid var(--line);border-radius:8px;padding:6px 12px;cursor:pointer}}
</style></head><body>
<header class="top"><div class="in"><b>Vengapass</b><div class="sw" role="group" aria-label="Nyelv / Language / Idioma">
<button type="button" data-l="hu" aria-pressed="true">HU</button><button type="button" data-l="en" aria-pressed="false">EN</button><button type="button" data-l="es" aria-pressed="false">ES</button></div></div>
<div class="tabs" role="tablist"><button type="button" role="tab" data-tab="audit" aria-selected="true">{E(TABS["hu"][0])}</button><button type="button" role="tab" data-tab="todo" aria-selected="false">{E(TABS["hu"][1])}</button></div></header>
<main id="audit">{body}</main>
<main id="todo" hidden>{todo_body}</main>
<script>
const T={{hu:"Vengapass – funkció-audit",en:"Vengapass – feature audit",es:"Vengapass – auditoría de funciones"}};
function setLang(l){{document.querySelectorAll("section.lang").forEach(s=>s.hidden=s.dataset.lang!==l);
document.querySelectorAll(".sw button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.l===l));document.documentElement.lang=l;document.title=T[l];}}
document.querySelectorAll(".sw button").forEach(b=>b.addEventListener("click",()=>setLang(b.dataset.l)));
const nav=(navigator.language||"hu").slice(0,2);if(nav==="es"||nav==="en")setLang(nav);
const TABS={json.dumps(TABS, ensure_ascii=False)};
function tabLabels(l){{document.querySelectorAll(".tabs button").forEach((b,i)=>b.textContent=TABS[l][i]);}}
document.querySelectorAll(".sw button").forEach(b=>b.addEventListener("click",()=>tabLabels(b.dataset.l)));tabLabels(document.documentElement.lang);
function showTab(t){{if(t!=="todo")t="audit";document.getElementById("audit").hidden=t!=="audit";document.getElementById("todo").hidden=t!=="todo";
document.querySelectorAll(".tabs button").forEach(b=>b.setAttribute("aria-selected",b.dataset.tab===t));}}
document.querySelectorAll(".tabs button").forEach(b=>b.addEventListener("click",()=>{{showTab(b.dataset.tab);try{{history.replaceState(null,"",b.dataset.tab==="todo"?"#todo":location.pathname+location.search)}}catch(e){{}}}}));
addEventListener("hashchange",()=>showTab(location.hash.slice(1)));showTab(location.hash.slice(1));
const K="vp-todo-",get=k=>{{try{{return localStorage.getItem(K+k)==="1"}}catch(e){{return false}}}},put=(k,v)=>{{try{{v?localStorage.setItem(K+k,"1"):localStorage.removeItem(K+k)}}catch(e){{}}}};
const boxes=[...document.querySelectorAll("#todo input[type=checkbox]")];
function syncTodo(){{document.querySelectorAll("#todo section.lang").forEach(s=>{{const bs=[...s.querySelectorAll("input[type=checkbox]")];s.querySelector(".tc").textContent=bs.filter(b=>b.checked).length;s.querySelector(".tt").textContent=bs.length;}});}}
boxes.forEach(b=>{{b.checked=get(b.dataset.k);b.addEventListener("change",()=>{{put(b.dataset.k,b.checked);boxes.filter(x=>x.dataset.k===b.dataset.k).forEach(x=>x.checked=b.checked);syncTodo();}});}});
document.querySelectorAll(".treset").forEach(r=>r.addEventListener("click",()=>{{boxes.forEach(b=>{{b.checked=false;put(b.dataset.k,false)}});syncTodo();}}));syncTodo();
</script>
</body></html>"""
open(sys.argv[1], "w", encoding="utf-8").write(page)
print("written", len(page), counts())

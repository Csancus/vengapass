import { ImageResponse } from "next/og";

// Default share image for every public page without its own (products use their photo).
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Vengapass · Tenerife";

const COPY = {
  es: { h: "Bonos y descuentos en Tenerife", p: "Restaurantes, cócteles, spa, actividades y fiesta. Compra online y paga menos." },
  en: { h: "Tenerife deals and vouchers", p: "Restaurants, cocktails, spas, activities and nightlife. Buy online and pay less." },
};

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const c = COPY[lang === "en" ? "en" : "es"];
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "linear-gradient(135deg, #4a3596 0%, #5d45ba 45%, #8700a8 75%, #e32e8b 100%)", color: "white", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 64, height: 64, borderRadius: 18, background: "white", color: "#5d45ba", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40, fontWeight: 800 }}>V</div>
          <div style={{ fontSize: 44, fontWeight: 800, letterSpacing: -1 }}>Vengapass</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.04, letterSpacing: -2, maxWidth: 980 }}>{c.h}</div>
          <div style={{ fontSize: 32, opacity: 0.9, maxWidth: 900 }}>{c.p}</div>
        </div>
        <div style={{ display: "flex", gap: 14 }}>
          {["-40%", "QR", "Tenerife"].map((t) => (
            <div key={t} style={{ padding: "10px 22px", borderRadius: 999, background: "rgba(255,255,255,0.18)", fontSize: 26, fontWeight: 700 }}>{t}</div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}

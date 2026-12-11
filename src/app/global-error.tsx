"use client";

// Last-resort error page (the root layout itself failed): plain HTML, no app components.
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="es">
      <body style={{ fontFamily: "system-ui, sans-serif", display: "grid", placeItems: "center", minHeight: "100vh", margin: 0, textAlign: "center" }}>
        <div>
          <h1>Algo no ha ido bien · Something went wrong</h1>
          <p>Vuelve a intentarlo en unos segundos. · Please try again in a few seconds.</p>
          <button type="button" onClick={reset} style={{ padding: "10px 20px", marginTop: 12, cursor: "pointer" }}>Reintentar · Try again</button>
        </div>
      </body>
    </html>
  );
}

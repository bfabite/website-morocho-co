import Link from "next/link";

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          fontFamily: "sans-serif",
          background: "#fefdfd",
          color: "#1d1d1b",
        }}
      >
        <main style={{ maxWidth: 640, margin: "0 auto", padding: "6rem 1.25rem" }}>
          <h1>Page not found</h1>
          <p>That address is not on this site.</p>
          <p>
            <Link href="/en">English home</Link>
            {" · "}
            <Link href="/es">Inicio en español</Link>
          </p>
        </main>
      </body>
    </html>
  );
}

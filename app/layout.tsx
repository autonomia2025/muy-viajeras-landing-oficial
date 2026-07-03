import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Muy Viajeras | Accesorios de viaje en Chile",
  description:
    "E-commerce chileno de accesorios de viaje: maletas, organizadores, neceseres, botellas y portapasaportes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-CL" className="h-full antialiased">
      <body className="min-h-full bg-cream text-ink">{children}</body>
    </html>
  );
}

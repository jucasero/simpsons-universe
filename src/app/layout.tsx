import type { Metadata } from "next";
import "./globals.css";
import "@tokens/variables.css";

export const metadata: Metadata = {
  title: "Simpsons Universe",
  description: "A Next.js app showcasing characters from The Simpsons.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="antialiased">{children}</body>
    </html>
  );
}

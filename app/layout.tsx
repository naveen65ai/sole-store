import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VOLT — Charged Cold Brew",
  description:
    "18-hour Colombian cold brew boosted with nootropics and adaptogens. Clean caffeine, zero crash.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Calcuverse — All Calculators",
  description: "A collection of beautifully designed calculators for everyday use.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
      <html lang="en">
      <body className="transition-colors">{children}</body>
      </html>
  );
}

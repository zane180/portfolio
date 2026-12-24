import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zane Luis",
  robots: { nosnippet: true },
  alternates: { canonical: "https://zaneluis.com/" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

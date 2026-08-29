import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Orbit Companies",
  description:
    "Discover and explore the companies shaping the global AI ecosystem.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
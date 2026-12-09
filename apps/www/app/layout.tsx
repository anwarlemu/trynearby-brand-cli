import type { Metadata } from "next";

import { registryName } from "@www/lib/registry";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://trynearby-ds.agencidev.com"),
  title: { default: `${registryName} design system`, template: `%s | ${registryName} design system` },
  description: `Tokens, the pin, the chalk rings, the drawings and every component for building ${registryName} interfaces, pages and assets.`,
  icons: { icon: [{ url: "/trynearby-ds/logo/favicon.svg", type: "image/svg+xml" }, { url: "/trynearby-ds/icons/favicon-32.png", sizes: "32x32" }], apple: "/trynearby-ds/icons/apple-touch-icon.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/trynearby-ds/fonts/ABCDiatype.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/trynearby-ds/fonts/TryNearbySans-400.woff2" as="font" type="font/woff2" crossOrigin="" />
      </head>
      <body>{children}</body>
    </html>
  );
}

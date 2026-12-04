import type { Metadata, Viewport } from "next";
import "@fontsource/atkinson-hyperlegible-next/400.css";
import "@fontsource/atkinson-hyperlegible-next/700.css";
import "./globals.css";
import { RegisterSW } from "./RegisterSW";

export const metadata: Metadata = {
  title: "Jam Emas: the first hour after a scam",
  description:
    "A step-by-step guide for people in Malaysia who have just been scammed, and the people helping them. Call 997, call your bank, keep the evidence. Nothing you type leaves your phone.",
  manifest: "/manifest.webmanifest",
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#0E5E57",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <RegisterSW />
      </body>
    </html>
  );
}

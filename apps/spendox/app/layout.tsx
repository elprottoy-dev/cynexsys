import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./style.css";

export const metadata: Metadata = {
  manifest: "/manifest.webmanifest",
  icons: { icon: "/icon-192.png", apple: "/icon-180.png" },
  appleWebApp: { capable: true, title: "SpendoX" },
  title: "SpendoX | Cynexsys IT",
  description: "Track expenses in BDT and download spending reports."
};

export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="en"><body className="min-h-screen bg-slate-950 text-slate-100">{children}</body></html>;
}

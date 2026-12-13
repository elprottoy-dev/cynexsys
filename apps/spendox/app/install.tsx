"use client";

import { useEffect, useState } from "react";

type InstallPrompt = Event & {
  prompt(): Promise<{ outcome: "accepted" | "dismissed" }>;
};

export default function Install() {
  const [prompt, setPrompt] = useState<InstallPrompt | null>(null);
  const [manual, setManual] = useState(false);

  useEffect(() => {
    if ("serviceWorker" in navigator) void navigator.serviceWorker.register("/sw.js").catch(() => {});
    const capture = (event: Event) => {
      event.preventDefault();
      setPrompt(event as InstallPrompt);
    };
    const installed = () => {
      setManual(false);
      setPrompt(null);
    };
    window.addEventListener("beforeinstallprompt", capture);
    window.addEventListener("appinstalled", installed);
    setManual(!window.matchMedia("(display-mode: standalone)").matches);
    return () => {
      window.removeEventListener("beforeinstallprompt", capture);
      window.removeEventListener("appinstalled", installed);
    };
  }, []);

  return prompt ? <button type="button" className="secondary" onClick={async () => {
    try {
      if ((await prompt.prompt()).outcome === "accepted") setManual(false);
    } finally {
      setPrompt(null);
    }
  }}>Install SpendoX</button> : manual ? <details className="install-help">
    <summary className="secondary">Install SpendoX</summary>
    <p>In Safari on iPhone or iPad, use Share → Add to Home Screen. On desktop or Android, look for Install app in your browser menu. You can also use SpendoX in your browser.</p>
  </details> : null;
}

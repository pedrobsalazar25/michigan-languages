import { useEffect } from "react";

/**
 * Loads the Tawk.to live-chat widget only on tablet/desktop viewports (>=768px).
 * On mobile the script is never injected, keeping the floating button hidden.
 */
export default function TawkChat() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(min-width: 768px)");
    if (!mq.matches) return;
    if (document.getElementById("tawk-to-script")) return;

    // @ts-expect-error - Tawk globals
    window.Tawk_API = window.Tawk_API || {};
    // @ts-expect-error - Tawk globals
    window.Tawk_LoadStart = new Date();

    const s1 = document.createElement("script");
    s1.id = "tawk-to-script";
    s1.async = true;
    s1.src = "https://embed.tawk.to/6a18ed493f9e9f1c33fcdc81/1jpoltqem";
    s1.charset = "UTF-8";
    s1.setAttribute("crossorigin", "*");
    document.body.appendChild(s1);
  }, []);

  return null;
}

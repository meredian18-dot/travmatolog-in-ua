"use client";

import { useEffect, useState } from "react";
import Script from "next/script";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const ID = "G-5VGYV62NPE";
const ADS_ID = "AW-18634543825";
const ADS_CONTACT_CONVERSION = "AW-18634543825/xMVxCJnvnMwdENGl0rVF";
const CONSENT_KEY = "travmatolog-measurement-consent-v2";

export default function Analytics() {
  const [consent, setConsent] = useState<"unknown" | "yes" | "no">("unknown");

  useEffect(() => {
    const choice = window.localStorage.getItem(CONSENT_KEY);
    if (choice === "yes" || choice === "no") setConsent(choice);
  }, []);

  useEffect(() => {
    if (!ID || consent !== "yes") return;
    const onContactClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const a = target.closest("a[href]");
      if (!a) return;
      const href = a.getAttribute("href") || "";
      let channel: string | undefined;
      if (href.startsWith("tel:")) channel = "phone";
      else if (href.startsWith("mailto:")) channel = "email";
      else if (href.startsWith("https://t.me/")) channel = "telegram";
      else if (href.startsWith("https://wa.me/")) channel = "whatsapp";
      if (!channel) return;
      // Preserve GA4 contact reporting without routing these events to Google Ads.
      window.gtag?.("event", "contact_click", {
        send_to: ID,
        contact_channel: channel,
        page_path: window.location.pathname,
        page_language: window.location.pathname.split("/")[1] || "unknown",
      });
      // An Ads conversion represents a click to a messenger, not a confirmed patient lead.
      // Do not pass medical data, personal details, or page URLs to this event.
      if (channel === "telegram" || channel === "whatsapp") {
        window.gtag?.("event", "conversion", {
          send_to: ADS_CONTACT_CONVERSION,
          value: 1.0,
          currency: "UAH",
        });
      }
    };
    document.addEventListener("click", onContactClick);
    return () => document.removeEventListener("click", onContactClick);
  }, [consent]);

  if (!ID) return null;

  const save = (answer: "yes" | "no") => {
    window.localStorage.setItem(CONSENT_KEY, answer);
    setConsent(answer);
  };

  return (
    <>
      {consent === "yes" && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${ID}`} strategy="afterInteractive" />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
gtag('config', '${ID}', { send_page_view: true, page_language: window.location.pathname.split('/')[1] || 'unknown' });
gtag('config', '${ADS_ID}', { send_page_view: false, allow_ad_personalization_signals: false });`}
          </Script>
        </>
      )}
      {consent === "unknown" && (
        <aside role="dialog" aria-label="Аналітичні файли cookie" className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-xl rounded-xl border border-neutral-300 bg-white p-4 text-neutral-900 shadow-lg">
          <p className="text-sm">За вашою згодою ми використовуємо Google Analytics для аналізу відвідуваності та Google Ads для оцінки натискань кнопок зв’язку після реклами. Це необов’язково: ви можете відмовитися.</p>
          <div className="mt-3 flex gap-3">
            <button type="button" className="rounded-md bg-neutral-900 px-4 py-2 text-sm text-white" onClick={() => save("yes")}>Погоджуюся</button>
            <button type="button" className="rounded-md border border-neutral-400 px-4 py-2 text-sm" onClick={() => save("no")}>Відмовитися</button>
          </div>
        </aside>
      )}
    </>
  );
}

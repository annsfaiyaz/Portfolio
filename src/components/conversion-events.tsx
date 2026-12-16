"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

type Conversion =
  | "consultation_cta_click"
  | "case_studies_view"
  | "contact_form_start"
  | "contact_draft_prepared"
  | "contact_submitted"
  | "calendar_open"
  | "booking_confirmed";

// Keep only a channel, never an arbitrary query value, page URL or referrer.
function referralChannel() {
  const campaign = new URLSearchParams(window.location.search)
    .get("utm_source")
    ?.toLowerCase();
  if (campaign) {
    return [
      "google",
      "bing",
      "newsletter",
      "linkedin",
      "github",
      "email",
    ].includes(campaign)
      ? campaign
      : "campaign";
  }
  if (!document.referrer) return "direct";
  const referrer = new URL(document.referrer);
  if (referrer.origin === window.location.origin) return "internal";
  if (/(^|\.)linkedin\.com$/.test(referrer.hostname)) return "linkedin";
  if (/(^|\.)(google|bing)\.com$/.test(referrer.hostname)) return "search";
  return "referral";
}

let channel: string | undefined;
export function inquirySource() {
  return (channel ??= referralChannel());
}

export function trackConversion(
  event: Conversion,
  details: { mode?: "consultation" | "message"; placement?: string } = {},
) {
  const analytics = window as Window & { dataLayer?: unknown[] };
  (analytics.dataLayer ??= []).push({
    event,
    source: inquirySource(),
    ...details,
  });
}

export function ConversionEvents() {
  const pathname = usePathname();
  useEffect(() => {
    inquirySource();
    function onClick(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest(
        'a[href="#contact"], a[href="/#contact"]',
      );
      if (!link) return;
      const section = link.closest("section[id], header, footer");
      const placement = section?.id || section?.localName || "page";
      trackConversion("consultation_cta_click", { placement });
    }
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  useEffect(() => {
    const work = document.getElementById("work");
    if (!work || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      trackConversion("case_studies_view");
    });
    observer.observe(work);
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}

import type { Metadata } from "next";
import Link from "next/link";
import { ReadinessChecklist } from "@/components/insights";
import { JsonLd } from "@/components/sections";
import { readinessChecks } from "@/data/insights";
import { site } from "@/data/portfolio";

const title = "AI readiness checklist";
const description =
  "Check a workflow against six practical criteria for an AI pilot. Find the next step and download your working checklist.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/readiness/" },
  openGraph: {
    type: "website",
    url: "/readiness/",
    title,
    description,
    siteName: site.name,
  },
  twitter: { card: "summary", title, description },
};

export default function ReadinessPage() {
  return (
    <main id="main-content" className="detail-page">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: title,
          description,
          url: `${site.domain}/readiness/`,
          itemListElement: readinessChecks.map(({ label, action }, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: label,
            description: action,
          })),
        }}
      />
      <Link href="/#insights" className="back-link">
        ← All insights
      </Link>
      <p className="kicker">Planning a pilot</p>
      <h1>{title}</h1>
      <p className="lead">
        Think of one workflow. Tick each statement you can confirm today. Your
        answers stay on this page, so download a copy before leaving.
      </p>
      <ReadinessChecklist />
      <Link className="action-secondary" href="/#contact">
        Book a free consultation <span aria-hidden="true">→</span>
      </Link>
    </main>
  );
}

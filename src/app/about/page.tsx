import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { detailMetadata, DetailSection } from "@/components/solution-detail";
import { copy } from "@/data/copy";

export const metadata = detailMetadata(
  "/about/",
  "About Veluee",
  "A hands-on engineering practice focused on auditable AI, financial software and business automation.",
);

// Verified milestones from the supplied plan. No invented dates or employer names.
const milestones = [
  [
    "Reliable payments",
    "I built systems for settling payments and recording both sides of a transaction. A retry had to be safe even when a payment succeeded and its confirmation never arrived.",
    "payments-ledger",
  ],
  [
    "A live platform migration",
    "I led a 25-engineer initiative to split a multi-tenant application into independently deployable services. Releases became faster while the platform stayed available.",
    "modernisation",
  ],
  [
    "Connected commerce",
    "I worked on inventory synchronisation and order routing between storefronts and fulfilment partners so orders reflected available stock during peak demand.",
    "commerce-logistics",
  ],
  [
    "Accountable AI",
    "I built document workflows that redact sensitive fields and apply fixed rules to AI actions. I also founded an architecture and AI review board and mentored senior engineers.",
    "ai-automation",
  ],
];
export default function About() {
  return (
    <main id="main-content" className="detail-page">
      <Link className="back-link" href="/">
        ← Home
      </Link>
      <div className="intro-block">
        <p className="kicker">About Veluee</p>
        <h1>One engineering partner, from scoping to launch.</h1>
        <p className="lead">
          Veluee is my independent engineering practice. I’ve spent 12+ years
          building software for banking, healthcare, commerce and logistics. You
          work directly with me on the decisions that shape your system.
        </p>
      </div>
      <DetailSection title="Experience in practice">
        <ol className="milestones">
          {milestones.map(([name, description, slug]) => (
            <li key={name}>
              <h3>{name}</h3>
              <p>{description}</p>
              <Link className="back-link" href={"/work/" + slug + "/"}>
                Read case study <ArrowUpRight size={16} />
              </Link>
            </li>
          ))}
        </ol>
      </DetailSection>
      <DetailSection title="Working together">
        <p>
          Start with a short conversation about the work that takes too long or
          breaks too often. We’ll agree on a small, testable change and decide
          how to judge its value.
        </p>
        <div>
          <Link href="/#contact" className="action">
            {copy.cta} <ArrowUpRight size={18} />
          </Link>
        </div>
      </DetailSection>
    </main>
  );
}

import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { site } from "@/data/portfolio";
import { cases, services, type CaseStudy } from "@/data/solutions";
import styles from "./solution-detail.module.css";

export type DetailProps = { params: Promise<{ slug: string }> };

export function findEntry<T extends { slug: string }>(
  entries: T[],
  slug: string,
) {
  const entry = entries.find((item) => item.slug === slug);
  if (!entry) notFound();
  return entry;
}

export function detailMetadata(
  path: string,
  title: string,
  description: string,
): Metadata {
  const socialTitle = `${title} — ${site.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_GB",
      siteName: site.name,
      url: site.domain + path,
      title: socialTitle,
      description,
      images: ["/og-image.png"],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: ["/og-image.png"],
    },
  };
}

const backLinks = {
  services: "All services",
  industries: "All industries",
  work: "All case studies",
};

type DetailPageProps = {
  section: keyof typeof backLinks;
  label: string;
  heading: string;
  introduction: string;
  tags?: string[];
  consultation?: string;
  children: ReactNode;
};

export function DetailPage({
  section,
  label,
  heading,
  introduction,
  tags,
  consultation,
  children,
}: DetailPageProps) {
  return (
    <main id="main-content" className="detail-page">
      <Link className="back-link" href={`/#${section}`}>
        <ArrowLeft size={17} aria-hidden="true" /> {backLinks[section]}
      </Link>
      <header className={styles.intro}>
        <span className="kicker">{label}</span>
        <h1>{heading}</h1>
        <p className="lead">{introduction}</p>
        {tags && <TagList items={tags} />}
      </header>
      {children}
      <section id={`${section}-consultation`} className={styles.contact}>
        <div>
          <span className="kicker">Free 30-minute consultation</span>
          <h2>{consultation ?? "Where could this help your business?"}</h2>
        </div>
        <Link className="action" href="/#contact">
          Book a free consultation <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </section>
    </main>
  );
}

export function DetailSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className={styles.section}>
      <h2>{title}</h2>
      <div className={styles.content}>{children}</div>
    </section>
  );
}

export function TagList({ items }: { items: string[] }) {
  return (
    <ul className={styles.tags}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function Deliverables({ items }: { items: string[] }) {
  return (
    <ul className={styles.items}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function Steps({ items }: { items: string[] }) {
  return (
    <ol className={styles.steps}>
      {items.map((item, index) => (
        <li key={item}>
          <span className="kicker" aria-hidden="true">
            0{index + 1}
          </span>
          {item}
        </li>
      ))}
    </ol>
  );
}

export function CaseFlow({ study }: { study: CaseStudy }) {
  return (
    <ol className={styles.flow} aria-label={`How it works — ${study.title}`}>
      {study.flow.map((step) => (
        <li key={step}>{step}</li>
      ))}
    </ol>
  );
}

export function RelatedCase({ slug }: { slug: string }) {
  const study = findEntry(cases, slug);
  return (
    <section className={styles.proof}>
      <span className="kicker">Related case study · {study.sector}</span>
      <h2>{study.title}</h2>
      <p>{study.result}</p>
      <Link className="back-link" href={`/work/${study.slug}/`}>
        Read the case study <ArrowUpRight size={17} aria-hidden="true" />
      </Link>
    </section>
  );
}

export function RelatedServices({ slugs }: { slugs: string[] }) {
  return (
    <DetailSection title="Related services">
      <ul className={styles.links}>
        {slugs.map((slug) => (
          <li key={slug}>
            <Link href={`/services/${slug}/`}>
              {findEntry(services, slug).title}{" "}
              <ArrowUpRight size={20} aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </DetailSection>
  );
}

const serviceFaq = [
  {
    question: "How do you protect our systems?",
    answer:
      "The first design review covers who can access each system, which actions need approval and how to record changes. A pilot starts with limited permissions and a way to undo changes.",
  },
  {
    question: "Will you need our customer data?",
    answer:
      "A process description and fictional examples are usually enough for the first conversation. If a pilot needs real records, the scope will specify which fields to use, where they can go and when to delete them.",
  },
  {
    question: "Can we discuss a project under an NDA?",
    answer:
      "Yes. Describe the business problem in broad terms on the first call. A confidentiality agreement can be arranged before sharing internal processes, records or system details.",
  },
  {
    question: "What happens if the AI makes a mistake?",
    answer:
      "For AI features, the pilot includes tests against known examples and rules for when to pause. A named reviewer handles exceptions and approves sensitive actions before they take effect.",
  },
  {
    question: "How long will delivery take?",
    answer:
      "That depends on the systems involved, access to test environments and the reviews your organisation requires. The first estimate separates the pilot from the wider rollout so you can decide on each stage.",
  },
  {
    question: "How does pricing work?",
    answer:
      "A well-defined pilot can have a fixed scope and fee. Work that changes as you learn can be billed by time spent, with a retainer as an option for ongoing support. Pricing and scope are agreed before work starts.",
  },
];

export function ServiceFaq() {
  return (
    <DetailSection title="Common questions">
      <div className={styles.faq}>
        {serviceFaq.map(({ question, answer }) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </DetailSection>
  );
}

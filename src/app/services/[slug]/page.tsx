import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { JsonLd } from "@/components/sections";
import {
  Deliverables,
  DetailPage,
  DetailSection,
  RelatedCase,
  ServiceFaq,
  Steps,
  detailMetadata,
  findEntry,
  type DetailProps,
} from "@/components/solution-detail";
import { site } from "@/data/portfolio";
import { services } from "@/data/solutions";

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: DetailProps) {
  const { slug } = await params;
  const service = findEntry(services, slug);
  return detailMetadata(`/services/${slug}/`, service.title, service.outcome);
}

export default async function ServicePage({ params }: DetailProps) {
  const { slug } = await params;
  const service = findEntry(services, slug);
  const assessment = slug === "ai-strategy";
  return (
    <DetailPage
      section="services"
      label={service.title}
      heading={service.headline}
      introduction={service.problem}
      consultation={assessment ? "Plan your AI assessment." : undefined}
    >
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.title,
          description: service.outcome,
          provider: {
            "@type": "Organization",
            name: site.name,
            url: site.domain,
          },
          url: `${site.domain}/services/${slug}/`,
        }}
      />
      <DetailSection title="What you get">
        <p>{service.outcome}</p>
        <Deliverables items={service.deliverables} />
      </DetailSection>
      <DetailSection title="Who it’s for">
        <p>{service.audience}</p>
        {assessment && (
          <Link className="action-secondary" href="/readiness/">
            Check your AI readiness <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        )}
      </DetailSection>
      <DetailSection title="How it works">
        <Steps items={service.steps} />
      </DetailSection>
      <RelatedCase slug={service.caseSlug} />
      <ServiceFaq />
    </DetailPage>
  );
}

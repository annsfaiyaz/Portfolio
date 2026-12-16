import {
  Deliverables,
  DetailPage,
  DetailSection,
  RelatedCase,
  RelatedServices,
  detailMetadata,
  findEntry,
  type DetailProps,
} from "@/components/solution-detail";
import { industries } from "@/data/solutions";

export function generateStaticParams() {
  return industries.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: DetailProps) {
  const { slug } = await params;
  const industry = findEntry(industries, slug);
  return detailMetadata(
    `/industries/${slug}/`,
    `${industry.title} | Software and automation`,
    industry.offer.join(" "),
  );
}

export default async function IndustryPage({ params }: DetailProps) {
  const { slug } = await params;
  const industry = findEntry(industries, slug);
  return (
    <DetailPage
      section="industries"
      label="Industry solutions"
      heading={industry.title}
      introduction={industry.challenge}
      tags={industry.tags}
    >
      {industry.experience && (
        <DetailSection title="Relevant experience">
          <p>{industry.experience}</p>
        </DetailSection>
      )}
      <DetailSection title="Where to start">
        <Deliverables items={industry.offer} />
      </DetailSection>
      <RelatedServices slugs={industry.serviceSlugs} />
      <RelatedCase slug={industry.caseSlug} />
    </DetailPage>
  );
}

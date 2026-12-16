import { JsonLd } from "@/components/sections";
import {
  CaseFlow,
  DetailPage,
  DetailSection,
  RelatedServices,
  TagList,
  detailMetadata,
  findEntry,
  type DetailProps,
} from "@/components/solution-detail";
import { site } from "@/data/portfolio";
import { cases } from "@/data/solutions";

export function generateStaticParams() {
  return cases.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: DetailProps) {
  const { slug } = await params;
  const study = findEntry(cases, slug);
  return detailMetadata(
    `/work/${slug}/`,
    `${study.title} | Case study`,
    study.result,
  );
}

export default async function CaseStudyPage({ params }: DetailProps) {
  const { slug } = await params;
  const study = findEntry(cases, slug);
  return (
    <DetailPage
      section="work"
      label={`Anonymised engagement · ${study.sector}`}
      heading={study.title}
      introduction={study.context}
      consultation="Facing a similar challenge?"
    >
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: study.title,
          description: study.result,
          url: `${site.domain}/work/${slug}/`,
          genre: "Case study",
          about: study.sector,
        }}
      />
      <CaseFlow study={study} />
      <DetailSection title="The challenge">
        <p>{study.challenge}</p>
      </DetailSection>
      <DetailSection title="What was built">
        <p>{study.built}</p>
      </DetailSection>
      <DetailSection title="The result">
        <p>{study.result}</p>
      </DetailSection>
      <DetailSection title="Technology">
        <TagList items={study.tech} />
      </DetailSection>
      <DetailSection title="What this means for your business">
        <p>{study.takeaway}</p>
      </DetailSection>
      <RelatedServices slugs={study.serviceSlugs} />
    </DetailPage>
  );
}

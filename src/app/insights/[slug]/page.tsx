import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/sections";
import styles from "@/components/insights.module.css";
import { articles } from "@/data/insights";
import { site } from "@/data/portfolio";
import { services, cases } from "@/data/solutions";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

async function getArticle(params: Props["params"]) {
  const { slug } = await params;
  return articles.find((article) => article.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = await getArticle(params);
  const url = `/insights/${article.slug}/`;
  return {
    title: article.title,
    description: article.summary,
    alternates: { canonical: url },
    authors: [{ name: site.name, url: site.domain }],
    openGraph: {
      type: "article",
      url,
      siteName: site.name,
      title: article.title,
      description: article.summary,
      publishedTime: article.date,
      section: article.topic,
    },
    twitter: {
      card: "summary",
      title: article.title,
      description: article.summary,
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const article = await getArticle(params);
  const service = services.find((item) => item.slug === article.serviceSlug);
  const project = cases.find((item) => item.slug === article.caseSlug);
  return (
    <main id="main-content" className="detail-page">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: article.title,
          description: article.summary,
          articleSection: article.topic,
          mainEntityOfPage: `${site.domain}/insights/${article.slug}/`,
          datePublished: article.date,
          author: {
            "@type": "Organization",
            name: site.name,
            url: site.domain,
          },
          publisher: {
            "@type": "Organization",
            name: site.name,
            url: site.domain,
          },
        }}
      />
      <Link href="/#insights" className="back-link">
        ← All insights
      </Link>
      <article className={styles.story}>
        <header>
          <p className="kicker">{article.topic}</p>
          <h1>{article.title}</h1>
          <div className={styles.meta}>
            <strong>By {site.name}</strong>
            <time dateTime={article.date}>{article.dateLabel}</time>
            <span>{article.minutes} min read</span>
          </div>
        </header>
        <div className={styles.prose}>
          <p className="lead">{article.summary}</p>
          {article.body.map(({ heading, paragraphs }) => (
            <section key={heading}>
              <h2>{heading}</h2>
              {paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}
          <nav
            className={styles.related}
            aria-label="Related work and resources"
          >
            <span className="kicker">Explore further</span>
            {project && (
              <Link href={`/work/${project.slug}/`}>
                {project.title} <span aria-hidden="true">→</span>
              </Link>
            )}
            {service && (
              <Link href={`/services/${service.slug}/`}>
                {service.title} <span aria-hidden="true">→</span>
              </Link>
            )}
            <Link href="/readiness/">
              AI readiness checklist <span aria-hidden="true">→</span>
            </Link>
          </nav>
          <Link className="action" href="/#contact">
            Book a free consultation <span aria-hidden="true">→</span>
          </Link>
        </div>
      </article>
    </main>
  );
}

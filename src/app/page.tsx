import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  Clock3,
  FileCheck2,
  Workflow,
  Layers3,
  ShoppingCart,
  ChartNoAxesCombined,
  Plus,
  ShieldCheck,
  Braces,
  Database,
  BrainCircuit,
  Monitor,
  ClipboardCheck,
  UserRound,
  ScanEye,
  Goal,
  LockKeyhole,
  Route,
} from "lucide-react";
import { site } from "@/data/portfolio";
import {
  challenges,
  expertise,
  advantages,
  questions,
  steps,
} from "@/data/copy";
import { Hero } from "@/components/hero";
import { JsonLd } from "@/components/sections";
import { RevealOnScroll } from "@/components/interactions";
import {
  Services,
  Industries,
  CaseStudies,
} from "@/components/solution-browsers";
import { Insights } from "@/components/insights";
import { Consultation } from "@/components/consultation";
import styles from "@/components/business.module.css";

export const metadata = { alternates: { canonical: "/" } };

function Challenges() {
  const icons = [
    Clock3,
    FileCheck2,
    Workflow,
    Layers3,
    ShoppingCart,
    ChartNoAxesCombined,
  ];
  return (
    <section id="challenges" className="band">
      <p className="kicker">Business challenges</p>
      <h2 className="section-title">Where growth gets stuck</h2>
      <div className={styles.challenges}>
        {challenges.map(([problem, outcome, slug], i) => {
          const Icon = icons[i];
          return (
            <Link
              key={slug}
              href={"/services/" + slug + "/"}
              className={styles.challenge}
            >
              <Icon size={29} strokeWidth={1.6} />
              <h3>{problem}</h3>
              <p>{outcome}</p>
              <span>
                See how <ArrowRight size={17} />
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="band" id="approach">
      <p className="kicker">Our approach</p>
      <h2 className="section-title">How we work with you</h2>
      <ol className={styles.steps} data-steps="">
        {steps.map(([name, work, result], i) => (
          <li key={name}>
            <span aria-hidden="true">0{i + 1}</span>
            <h3>{name}</h3>
            <p>{work}</p>
            <details>
              <summary>
                What you get <Plus size={15} />
              </summary>
              <p>{result}</p>
            </details>
          </li>
        ))}
      </ol>
      <div className={styles.security}>
        <ShieldCheck size={23} />
        <p>
          Agree on access, retention and approval rules before any sensitive
          data enters the workflow.
        </p>
        <Link className="back-link" href="/privacy/">
          Privacy & security <ArrowUpRight size={17} />
        </Link>
      </div>
    </section>
  );
}

function Expertise() {
  const icons = [BrainCircuit, Braces, Monitor, Database];
  return (
    <section id="technology" className={"night bleed " + styles.tech}>
      <div className={"band " + styles.split}>
        <div>
          <p className="kicker">Technology</p>
          <h2 className="section-title">The tools behind the work</h2>
          <p className={styles.caption}>
            The right tools depend on your team, your existing systems and the
            risks you need to manage.
          </p>
        </div>
        <div>
          {expertise.map(([group, tools], i) => {
            const Icon = icons[i];
            return (
              <div className={styles.techRow} key={group}>
                <Icon size={25} strokeWidth={1.5} />
                <div>
                  <h3>{group}</h3>
                  <p>{tools}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Why() {
  const icons = [ClipboardCheck, UserRound, Goal, ScanEye, Route, LockKeyhole];
  return (
    <section id="why" className={"band " + styles.why}>
      <p className="kicker">Why Veluee</p>
      <h2 className="section-title">Why businesses choose us</h2>
      <div className={styles.values}>
        {advantages.map(([label, detail], i) => {
          const Icon = icons[i];
          return (
            <div key={label}>
              <Icon size={24} strokeWidth={1.6} />
              <h3>{label}</h3>
              <p>{detail}</p>
            </div>
          );
        })}
      </div>
      <Link href="/about/" className="back-link">
        About the practice <ArrowUpRight size={17} />
      </Link>
    </section>
  );
}
function Questions() {
  return (
    <section className={"bleed " + styles.tint} id="faq">
      <div className={"band " + styles.split}>
        <div>
          <p className="kicker">Before you start</p>
          <h2 className="section-title">Common questions</h2>
        </div>
        <div className={styles.faq}>
          {questions.map(([question, answer]) => (
            <details key={question}>
              <summary>
                {question}
                <Plus size={20} />
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
export default function Home() {
  return (
    <main id="main-content">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          "@id": site.domain + "/#organization",
          name: site.name,
          url: site.domain,
          description: site.description,
          email: site.email,
          logo: site.domain + "/icon.svg",
        }}
      />
      <Hero />
      <Challenges />
      <Services />
      <Industries />
      <CaseStudies />
      <Process />
      <Expertise />
      <Why />
      <Insights />
      <Questions />
      <Consultation />
      <RevealOnScroll />
    </main>
  );
}

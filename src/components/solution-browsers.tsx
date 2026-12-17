"use client";
import Link from "next/link";
import { useState, type KeyboardEvent } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ChartNoAxesCombined,
  DatabaseZap,
  Landmark,
  ScanLine,
  ShoppingBag,
  Workflow,
  Bot,
  Waypoints,
  CodeXml,
  BrainCircuit,
  Check,
  Plus,
  FileCheck2,
  Globe2,
  Hospital,
  Truck,
  Rocket,
  ShieldCheck,
  FileSearch,
  BookOpen,
  Server,
  Boxes,
  PackageCheck,
  Network,
  CreditCard,
  SquareCode,
  FileInput,
} from "lucide-react";
import { cases, industries, services, type Service } from "@/data/solutions";
import styles from "./business.module.css";

const groups = [...new Set(services.map((s) => s.group))];
const serviceIcons: Record<string, typeof Bot> = {
  "ai-automation": Workflow,
  "system-integration": Waypoints,
  "ai-agents": Bot,
  "custom-software": CodeXml,
  fintech: Landmark,
  "financial-ai": ScanLine,
  "commerce-ai": ShoppingBag,
  "business-intelligence": ChartNoAxesCombined,
  "ai-strategy": BrainCircuit,
};

function Tabs({
  id,
  options,
  choice,
  select,
  label,
  vertical = false,
}: {
  id: string;
  options: string[];
  choice: number;
  select: (index: number) => void;
  label: string;
  vertical?: boolean;
}) {
  function navigate(event: KeyboardEvent<HTMLButtonElement>) {
    const increment = vertical ? "ArrowDown" : "ArrowRight";
    const decrement = vertical ? "ArrowUp" : "ArrowLeft";
    const next =
      event.key === increment
        ? (choice + 1) % options.length
        : event.key === decrement
          ? (choice - 1 + options.length) % options.length
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? options.length - 1
              : -1;
    if (next < 0) return;
    event.preventDefault();
    select(next);
    document.getElementById(id + "-tab-" + next)?.focus();
  }
  const icons = [Landmark, ShoppingBag, Hospital, Truck, Rocket];
  return (
    <div
      className={vertical ? styles.vertical : styles.tabs}
      role="tablist"
      aria-label={label}
      aria-orientation={vertical ? "vertical" : "horizontal"}
    >
      {options.map((option, i) => {
        const Icon = icons[i];
        return (
          <button
            role="tab"
            key={option}
            type="button"
            id={id + "-tab-" + i}
            aria-selected={i === choice}
            aria-controls={id + "-panel-" + i}
            tabIndex={i === choice ? 0 : -1}
            onClick={() => select(i)}
            onKeyDown={navigate}
          >
            {vertical && <Icon size={22} strokeWidth={1.6} />}
            {option}
            {vertical && <ArrowRight size={18} />}
          </button>
        );
      })}
    </div>
  );
}

function ServiceCards({ group }: { group: Service["group"] }) {
  return (
    <div className={styles.services}>
      {services
        .filter((item) => item.group === group)
        .map((item) => {
          const Icon = serviceIcons[item.slug];
          return (
            <Link
              key={item.slug}
              className={styles.service}
              href={"/services/" + item.slug + "/"}
            >
              <Icon size={32} strokeWidth={1.5} />
              <h3>{item.title}</h3>
              <p>{item.outcome}</p>
              <ul>
                {item.deliverables.slice(0, 2).map((item) => (
                  <li key={item}>
                    <Check size={15} />
                    {item}
                  </li>
                ))}
              </ul>
              <span>
                Learn more <ArrowUpRight size={17} />
              </span>
            </Link>
          );
        })}
    </div>
  );
}

export function Services() {
  const [choice, setChoice] = useState(0);
  return (
    <section id="services" className={"bleed " + styles.tint}>
      <div className="band">
        <p className="kicker">Services</p>
        <h2 className="section-title">What we do for your business</h2>
        <div className={styles.serviceDesktop}>
          <Tabs
            id="service"
            options={groups}
            choice={choice}
            select={setChoice}
            label="Service groups"
          />
          {groups.map((group, i) => (
            <div
              key={group}
              role="tabpanel"
              hidden={choice !== i}
              id={"service-panel-" + i}
              aria-labelledby={"service-tab-" + i}
            >
              <ServiceCards group={group} />
            </div>
          ))}
        </div>
        <div className={styles.serviceMobile}>
          {groups.map((group, i) => (
            <details key={group} name="service-group" open={i === 0}>
              <summary>
                {group}
                <Plus size={19} />
              </summary>
              <ServiceCards group={group} />
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Industries() {
  const [choice, setChoice] = useState(0);
  return (
    <section id="industries" className="band">
      <p className="kicker">Industries</p>
      <h2 className="section-title">Experience where it counts</h2>
      <div className={styles.industryLayout}>
        <Tabs
          id="industry"
          options={industries.map((item) => item.title)}
          vertical
          choice={choice}
          select={setChoice}
          label="Industries"
        />
        {industries.map((item, i) => (
          <div
            key={item.slug}
            className={styles.industry}
            data-sector={item.slug}
            role="tabpanel"
            hidden={choice !== i}
            id={"industry-panel-" + i}
            aria-labelledby={"industry-tab-" + i}
          >
            <div className={styles.tags}>
              {item.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <h3>{item.challenge}</h3>
            {item.experience && <p>{item.experience}</p>}
            <h4>How Veluee can help</h4>
            <ul>
              {item.offer.map((point) => (
                <li key={point}>
                  <Check size={16} />
                  {point}
                </li>
              ))}
            </ul>
            <div className={styles.industryActions}>
              <Link href={"/industries/" + item.slug + "/"}>
                Explore solutions <ArrowUpRight size={17} />
              </Link>
              <Link href={"/work/" + item.caseSlug + "/"}>
                Related case study <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

const flowIcons: Record<string, (typeof Workflow)[]> = {
  "ai-automation": [FileInput, FileSearch, FileCheck2],
  "payments-ledger": [CreditCard, ShieldCheck, BookOpen],
  modernisation: [Server, Boxes, SquareCode],
  "commerce-logistics": [Globe2, DatabaseZap, PackageCheck],
};

function Diagram({ slug, flow }: { slug: string; flow: string[] }) {
  return (
    <div className={styles.diagram} data-project={slug}>
      {flow.map((name, i) => {
        const Icon = flowIcons[slug]?.[i] ?? Network;
        return (
          <div key={name}>
            <span>
              <Icon strokeWidth={1.45} aria-hidden="true" />
            </span>
            {name}
          </div>
        );
      })}
    </div>
  );
}

export function CaseStudies() {
  const [filter, setFilter] = useState("All");
  const filtered = cases.filter(
    (item) => filter === "All" || filter === item.sector,
  );
  return (
    <section id="work" className={"bleed " + styles.tint}>
      <div className="band">
        <p className="kicker">Case studies</p>
        <h2 className="section-title">What we’ve built</h2>
        <p className={styles.caption}>
          Selected work from prior engagements. Client details are anonymised.
        </p>
        <div
          className={styles.tabs}
          role="group"
          aria-label="Filter case studies by industry"
        >
          {["All", ...new Set(cases.map((item) => item.sector))].map(
            (sector) => (
              <button
                key={sector}
                type="button"
                aria-pressed={filter === sector}
                onClick={() => setFilter(sector)}
              >
                {sector}
              </button>
            ),
          )}
        </div>
        <span role="status" className="sr-only">
          {filtered.length} case studies shown
        </span>
        <div className={styles.cases}>
          {filtered.map((item) => (
            <article className={styles.case} key={item.slug}>
              <Diagram slug={item.slug} flow={item.flow} />
              <div className={styles.caseBody}>
                <div className={styles.caseLabel}>
                  <span>{item.sector}</span>
                  <strong>{item.highlight}</strong>
                </div>
                <h3>{item.title}</h3>
                <p>{item.challenge}</p>
                <p>{item.result}</p>
                <div className={styles.tags}>
                  {item.tech.slice(0, 3).map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <Link className="back-link" href={"/work/" + item.slug + "/"}>
                  Read case study <ArrowUpRight size={17} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";
import { useState } from "react";
import { articles, readinessChecks } from "@/data/insights";
import { site } from "@/data/portfolio";
import styles from "./insights.module.css";

const topics = ["All", ...new Set(articles.map((article) => article.topic))];

function Cover({ slug }: { slug: string }) {
  return (
    <svg
      className={styles.cover}
      data-art={slug}
      viewBox="0 0 400 168"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
    >
      {slug === "finance-automation" ? (
        <>
          {Array.from({ length: 21 }, (_, i) => (
            <path
              key={i}
              d={`M-12 ${126 - i * 4} C106 ${234 - i * 7} 190 ${-66 + i * 6} 274 ${42 + i * 4} S390 ${174 - i * 6} 420 ${64 - i * 3}`}
            />
          ))}
          <circle cx="133" cy="84" r="29" fill="var(--spot)" stroke="none" />
        </>
      ) : slug === "human-review" ? (
        <>
          {Array.from({ length: 13 }, (_, i) => (
            <ellipse
              key={i}
              cx="200"
              cy="84"
              rx={175 - i * 11}
              ry={60 - i * 2}
              transform={`rotate(${i * 4 - 24} 200 84)`}
            />
          ))}
          <circle cx="200" cy="84" r="20" fill="var(--spot)" stroke="none" />
        </>
      ) : (
        <>
          {Array.from({ length: 13 }, (_, i) => (
            <path
              key={i}
              d="M72 0 205 -54 333 0 200 54Z"
              transform={`translate(${i * 4 - 24} ${i * 10 + 24})`}
              fill={i === 6 ? "var(--spot)" : "var(--paper)"}
            />
          ))}
        </>
      )}
    </svg>
  );
}

function Newsletter() {
  const [draft, setDraft] = useState(false);
  return (
    <div>
      <h3>New articles by email</h3>
      <p id="newsletter-note">
        Send the email draft to request a subscription.
      </p>
      <form
        className={styles.signup}
        action={`mailto:${site.email}?subject=Newsletter%20request`}
        method="post"
        encType="text/plain"
        aria-label="Newsletter request"
        onSubmit={(event) => {
          event.preventDefault();
          const email = new FormData(event.currentTarget).get("email");
          const body = `Please send new Veluee articles to ${email}. I would like to subscribe to the newsletter.`;
          setDraft(true);
          window.location.href = `mailto:${site.email}?subject=Newsletter%20request&body=${encodeURIComponent(body)}`;
        }}
      >
        <input
          type="email"
          aria-label="Newsletter email address"
          aria-describedby="newsletter-note"
          placeholder="Email address"
          autoComplete="email"
          name="email"
          required
          onChange={() => setDraft(false)}
        />
        <button type="submit" className="action-secondary">
          Open draft <span aria-hidden="true">↗</span>
        </button>
      </form>
      <p role="status">
        {draft && (
          <>
            If your mail app didn’t open, email your request to{" "}
            <a href={`mailto:${site.email}`}>{site.email}</a>.
          </>
        )}
      </p>
    </div>
  );
}

export function Insights() {
  const [topic, setTopic] = useState("All");
  const visible = articles.filter(
    (item) => topic === "All" || item.topic === topic,
  );
  return (
    <section className="band" id="insights" aria-labelledby="insights-title">
      <p className="kicker">Insights &amp; resources</p>
      <h2 className="section-title" id="insights-title">
        Practical thinking on AI and automation
      </h2>
      <div
        className={styles.filters}
        role="group"
        aria-label="Filter articles by topic"
      >
        {topics.map((name) => (
          <button
            key={name}
            type="button"
            onClick={() => setTopic(name)}
            aria-pressed={name === topic}
          >
            {name}
          </button>
        ))}
      </div>
      <span className="sr-only" role="status">
        {visible.length} {visible.length === 1 ? "article" : "articles"} shown
      </span>
      <div className={styles.grid}>
        {visible.map((article) => (
          <article key={article.slug}>
            <Link href={`/insights/${article.slug}/`} className={styles.card}>
              <Cover slug={article.slug} />
              <span className={styles.meta}>
                <strong>{article.topic}</strong>
                <time dateTime={article.date}>{article.dateLabel}</time>
                <span>{article.minutes} min read</span>
              </span>
              <h3>{article.title}</h3>
              <p>{article.summary}</p>
              <span className={styles.read}>
                Read article <span aria-hidden="true">→</span>
              </span>
            </Link>
          </article>
        ))}
      </div>
      <div className={styles.resources}>
        <div>
          <h3>AI readiness checklist</h3>
          <p>
            Check one workflow in six steps and download a copy of your answers.
          </p>
          <Link className="action" href="/readiness/">
            Start the checklist <span aria-hidden="true">→</span>
          </Link>
        </div>
        <Newsletter />
      </div>
    </section>
  );
}

function worksheet(completed: boolean[]) {
  return [
    "AI READINESS CHECKLIST   /   " + site.name,
    "Workflow: ____________________________   Owner: _____________________",
    "",
    ...readinessChecks.map(({ label, action }, i) =>
      [
        `[${completed[i] ? "x" : " "}] ${i + 1}. ${label}`,
        action,
        "Notes: ______________________________________________________________",
        "",
      ].join("\r\n"),
    ),
    `Next review: ____________________   ${site.domain}/readiness/`,
  ].join("\r\n");
}

export function ReadinessChecklist() {
  const [completed, setCompleted] = useState(() =>
    readinessChecks.map(() => false),
  );
  const count = completed.filter(Boolean).length;
  const next = readinessChecks.find((_, i) => !completed[i]);
  return (
    <div className={styles.checklist}>
      <fieldset>
        <legend className="sr-only">
          Check each statement that is true of your workflow
        </legend>
        {readinessChecks.map(({ label, action }, index) => (
          <label className={styles.check} key={label}>
            <input
              type="checkbox"
              checked={completed[index]}
              onChange={() => {
                setCompleted((current) =>
                  current.map((checked, i) =>
                    i === index ? !checked : checked,
                  ),
                );
              }}
            />
            <span>
              <strong>{label}</strong>
              {action}
            </span>
          </label>
        ))}
      </fieldset>
      <aside className={styles.progress} aria-label="Your AI readiness review">
        <div role="status">
          <strong>
            {count} of {readinessChecks.length} in place
          </strong>
          <progress
            value={count}
            max={readinessChecks.length}
            aria-label="Readiness steps completed"
          />
          <h2>{next ? "Next step" : "Plan a trial"}</h2>
          <p>
            {next
              ? next.action
              : "Test one small batch with the current process still in place. Compare the time spent, the errors caught and the effort required to fix them."}
          </p>
        </div>
        <a
          href={`data:text/plain;charset=utf-8,${encodeURIComponent(worksheet(completed))}`}
          download="veluee-ai-readiness-checklist.txt"
          className="action"
        >
          Download checklist (.txt) <span aria-hidden="true">↓</span>
        </a>
        <button
          type="button"
          disabled={!count}
          onClick={() => setCompleted(readinessChecks.map(() => false))}
        >
          Clear answers
        </button>
      </aside>
    </div>
  );
}

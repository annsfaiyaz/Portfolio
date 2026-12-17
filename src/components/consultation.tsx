"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { contact } from "@/config/contact";
import { site } from "@/data/portfolio";
import { inquirySource, trackConversion } from "./conversion-events";
import styles from "./consultation.module.css";

const goals = [
  "Reduce manual work",
  "Improve document or compliance review",
  "Connect systems and reporting",
  "Modernise a product or platform",
  "Simplify payments and reconciliation",
  "Improve online store operations",
  "Assess where AI could help",
  "Something else",
];

type Mode = "consultation" | "message";
type Status = "idle" | "pending" | "sent" | "draft" | "failed";
type Field = "name" | "email" | "goal" | "preferredTime";
type Errors = Partial<Record<Field, string>>;

function Calendar() {
  const [opened, setOpened] = useState(false);
  const iframe = useRef<HTMLIFrameElement>(null);
  const provider = new URL(contact.bookingUrl);
  const origin = provider.origin;

  useEffect(() => {
    if (!opened) return;
    function onBooking(event: MessageEvent) {
      if (
        !iframe.current ||
        event.source !== iframe.current.contentWindow ||
        event.origin !== origin
      )
        return;
      const name = event.data?.event;
      if (
        name === "veluee.booking_confirmed" ||
        (origin === "https://calendly.com" &&
          name === "calendly.event_scheduled")
      ) {
        trackConversion("booking_confirmed");
      }
    }
    window.addEventListener("message", onBooking);
    return () => window.removeEventListener("message", onBooking);
  }, [opened, origin]);

  return (
    <div className={styles.calendar}>
      {opened ? (
        <iframe
          ref={iframe}
          src={contact.bookingUrl}
          title="Choose a time for a free 30-minute consultation"
          referrerPolicy="no-referrer"
        />
      ) : (
        <>
          <h3>Choose a time for your call</h3>
          <p>
            The booking calendar loads from {provider.hostname} when you view
            available times.
          </p>
          <button
            type="button"
            className="action"
            onClick={() => {
              setOpened(true);
              trackConversion("calendar_open", { placement: "embed" });
            }}
          >
            View available times <span aria-hidden="true">→</span>
          </button>
        </>
      )}
      <a
        href={contact.bookingUrl}
        target="_blank"
        rel="noreferrer"
        onClick={() => trackConversion("calendar_open", { placement: "link" })}
      >
        Open calendar in a new tab <span aria-hidden="true">↗</span>
      </a>
    </div>
  );
}

export function Consultation() {
  const [mode, setMode] = useState<Mode>("consultation");
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const started = useRef<Mode | null>(null);
  const call = mode === "consultation";
  const calendar = call && Boolean(contact.bookingUrl);
  const pending = status === "pending";

  useEffect(() => {
    if (call || pending) return;
    function openConsultation(event: MouseEvent) {
      if (
        !(event.target instanceof Element) ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      if (!event.target.closest('a[href="#contact"], a[href="/#contact"]'))
        return;
      setMode("consultation");
      setErrors({});
      setStatus("idle");
    }
    document.addEventListener("click", openConsultation, true);
    return () => document.removeEventListener("click", openConsultation, true);
  }, [call, pending]);

  function start() {
    if (started.current !== mode) {
      started.current = mode;
      trackConversion("contact_form_start", { mode });
    }
  }

  function validation(field: Field) {
    if (!errors[field]) return {};
    return {
      "aria-invalid": true,
      "aria-describedby": `error-${field}`,
    } as const;
  }

  function error(field: Field) {
    return (
      errors[field] && (
        <span className={styles.error} id={`error-${field}`}>
          {errors[field]}
        </span>
      )
    );
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending || calendar) return;
    start();
    const form = event.currentTarget;
    const data = new FormData(form);
    const read = (key: string) => String(data.get(key) ?? "").trim();
    const name = read("name");
    const email = read("email");
    const company = read("company");
    const timeline = read("timeline");
    const goal = read("goal");
    const message = read("message");
    const preferredTime = read("preferredTime");
    const issues: Errors = {};
    if (!name) issues.name = "Enter your name.";
    if (
      !email ||
      !form.querySelector<HTMLInputElement>('[name="email"]')?.validity.valid
    )
      issues.email = "Enter a valid email address.";
    if (call && !(Date.parse(preferredTime) > Date.now()))
      issues.preferredTime = "Choose a future date and time.";
    if (!goal) issues.goal = "Choose what you’d like to improve.";
    setErrors(issues);
    const invalid = Object.keys(issues)[0];
    if (invalid) {
      form.querySelector<HTMLElement>(`[name="${invalid}"]`)?.focus();
      return;
    }

    const source = inquirySource();
    const timeZone = call
      ? Intl.DateTimeFormat().resolvedOptions().timeZone
      : "";
    if (!contact.endpoint) {
      const subject = call
        ? "Free 30-minute consultation request"
        : "Project enquiry";
      const body = [
        name,
        email,
        company,
        `I’d like to discuss: ${goal}`,
        timeline && `Project timeline: ${timeline}`,
        call &&
          `Preferred time: ${preferredTime.replace("T", " ")} (${timeZone})`,
        message && `\n${message}`,
        `\nSource: ${source}`,
      ]
        .filter(Boolean)
        .join("\r\n");
      setStatus("draft");
      trackConversion("contact_draft_prepared", { mode });
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      return;
    }

    setStatus("pending");
    try {
      const response = await fetch(contact.endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          mode,
          name,
          email,
          company,
          timeline,
          goal,
          message,
          preferredTime,
          timeZone,
          source,
        }),
        credentials: "omit",
        referrerPolicy: "no-referrer",
        redirect: "error",
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok || (await response.json()).ok !== true) {
        setStatus("failed");
        return;
      }
    } catch {
      setStatus("failed");
      return;
    }
    form.reset();
    setStatus("sent");
    started.current = null;
    trackConversion("contact_submitted", { mode });
  }

  return (
    <section
      className="night bleed"
      id="contact"
      aria-labelledby="contact-heading"
    >
      <div className={`band ${styles.layout}`}>
        <div className={styles.intro}>
          <p className="kicker">Get in touch</p>
          <h2 className="section-title" id="contact-heading">
            Let’s find where AI can save you <span>time and money.</span>
          </h2>
          <p className="lead">
            Bring one process that slows your team down. In a free 30-minute
            call, we’ll map the bottleneck and decide what’s worth automating
            first.
          </p>
          <div className={styles.links}>
            <a href={`mailto:${site.email}`}>
              {site.email} <span aria-hidden="true">↗</span>
            </a>
            {contact.linkedIn && (
              <a href={contact.linkedIn} target="_blank" rel="noreferrer">
                LinkedIn <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
          <p className={styles.note}>
            {contact.responseTime && (
              <>Expect a reply within {contact.responseTime}. </>
            )}
            Your details are used to respond to this enquiry only. An NDA is
            available on request.{" "}
            <Link href="/privacy/">Privacy and security</Link>
          </p>
        </div>
        <div className={styles.panel}>
          <div
            className={styles.modes}
            role="group"
            aria-label="Contact options"
          >
            {(["consultation", "message"] as const).map((option) => (
              <button
                type="button"
                key={option}
                aria-pressed={mode === option}
                disabled={pending}
                onClick={() => {
                  if (mode === option) return;
                  setMode(option);
                  setErrors({});
                  setStatus("idle");
                }}
              >
                {option === "consultation"
                  ? "Book a free consultation"
                  : "Send a message"}
              </button>
            ))}
          </div>
          {calendar && <Calendar />}
          <form
            hidden={calendar}
            aria-label={call ? "Request a consultation" : "Send an enquiry"}
            noValidate
            method="post"
            onSubmit={submit}
            onChange={(event) => {
              start();
              setStatus("idle");
              const key = event.target.name as Field;
              if (errors[key]) setErrors({ ...errors, [key]: undefined });
            }}
          >
            <fieldset disabled={pending || calendar} className={styles.fields}>
              <label>
                Name
                <input
                  name="name"
                  required
                  autoComplete="name"
                  maxLength={100}
                  {...validation("name")}
                />
                {error("name")}
              </label>
              <label>
                Email
                <input
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
                  maxLength={254}
                  {...validation("email")}
                />
                {error("email")}
              </label>
              <label>
                Company <small>Optional</small>
                <input
                  name="company"
                  autoComplete="organization"
                  maxLength={120}
                />
              </label>
              <label>
                Project start <small>Optional</small>
                <select name="timeline" defaultValue="">
                  <option value="">Undecided</option>
                  <option>Within a month</option>
                  <option>In 1–3 months</option>
                  <option>In 3+ months</option>
                </select>
              </label>
              <label hidden={!call} className={styles.full}>
                Preferred call time <small>Your local time</small>
                <input
                  type="datetime-local"
                  name="preferredTime"
                  disabled={!call}
                  required={call}
                  {...validation("preferredTime")}
                />
                {error("preferredTime")}
              </label>
              <label className={styles.full}>
                What do you want to improve?
                <select
                  name="goal"
                  required
                  defaultValue=""
                  {...validation("goal")}
                >
                  <option value="" disabled>
                    Choose a priority
                  </option>
                  {goals.map((goal) => (
                    <option key={goal}>{goal}</option>
                  ))}
                </select>
                {error("goal")}
              </label>
              <label className={styles.full}>
                Message <small>Optional</small>
                <textarea
                  name="message"
                  rows={3}
                  placeholder="Where does work get stuck today?"
                  maxLength={800}
                />
              </label>
              <button
                className={`action ${styles.full}`}
                type="submit"
                disabled={pending}
              >
                {pending
                  ? "Sending…"
                  : !contact.endpoint
                    ? "Open email draft"
                    : call
                      ? "Request a consultation"
                      : "Send message"}
                <span aria-hidden="true">↗</span>
              </button>
            </fieldset>
            <p role="status" className={styles.feedback}>
              {status === "idle" && (
                <>
                  {!contact.endpoint &&
                    "Review and send the draft in your email app. "}
                  {call
                    ? "The call time is confirmed by email."
                    : "Please leave out sensitive records."}
                </>
              )}
              {status === "draft" && (
                <>
                  Send the draft in your email app to finish. If it didn’t open,
                  email <a href={`mailto:${site.email}`}>{site.email}</a>.
                </>
              )}
              {status === "failed" && (
                <span className={styles.error}>
                  Delivery couldn’t be confirmed. Please email{" "}
                  <a href={`mailto:${site.email}`}>{site.email}</a>.
                </span>
              )}
              {status === "sent" &&
                (call
                  ? "Request received. Look for an email to confirm the time."
                  : "Message received. Expect a reply by email.")}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

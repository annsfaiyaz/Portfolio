"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  Activity,
  CalendarRange,
  Globe2,
  UsersRound,
  Layers3,
} from "lucide-react";
import { useHeroMotion } from "@/hooks/use-hero-motion";
import { credentials } from "@/data/copy";
import { MotionToggle } from "./motion-toggle";
import styles from "./hero.module.css";

export function NeuralField({ tracks }: { tracks: string[] }) {
  const field = useRef<HTMLDivElement>(null);
  const playing = useHeroMotion(field);
  const signal = useRef<SVGSVGElement>(null);
  const [highlighted, setHighlighted] = useState(false);
  useEffect(() => {
    const target = signal.current;
    if (!target || playing) return;
    target.getAnimations().forEach((animation) => animation.cancel());
  }, [playing]);
  function send() {
    const target = signal.current;
    if (!target) return;
    if (!playing) {
      setHighlighted((value) => !value);
      return;
    }
    target.getAnimations({ subtree: true }).forEach((animation) => {
      animation.currentTime = 0;
    });
    target.animate(
      [{ opacity: 1 }, { opacity: 1, offset: 0.7 }, { opacity: 0 }],
      { duration: 1750 },
    );
  }
  return (
    <div className={styles.field} ref={field} data-playing={playing}>
      <div
        className={styles.scene}
        aria-hidden="true"
        onPointerMove={(event) => {
          if (!playing || event.pointerType !== "mouse") return;
          const box = event.currentTarget.getBoundingClientRect();
          event.currentTarget.style.setProperty(
            "--pitch",
            ((event.clientY - box.top) / box.height - 0.5) * -14 + "deg",
          );
          event.currentTarget.style.setProperty(
            "--turn",
            ((event.clientX - box.left) / box.width - 0.5) * 16 + "deg",
          );
        }}
        onPointerLeave={(event) => {
          event.currentTarget.style.removeProperty("--pitch");
          event.currentTarget.style.removeProperty("--turn");
        }}
        onClick={send}
      >
        <div className={styles.knot}>
          <Image
            src="/neural-knot.webp"
            width={1600}
            height={1600}
            alt=""
            unoptimized
            preload
            draggable={false}
          />
          <svg viewBox="0 0 800 800" className={styles.currents}>
            {tracks.map((d, i) => (
              <path
                key={i}
                d={d}
                pathLength="100"
                style={{ animationDelay: -i * 2.3 + "s" }}
              />
            ))}
          </svg>
          <svg
            viewBox="0 0 800 800"
            ref={signal}
            data-highlight={!playing && highlighted ? "true" : undefined}
            className={styles.flash}
          >
            {tracks.map((d, i) => (
              <path
                key={i}
                d={d}
                pathLength="100"
                style={{ animationDelay: i * 0.08 + "s" }}
              />
            ))}
          </svg>
        </div>
      </div>
      <div className={styles.controls}>
        <button
          type="button"
          aria-pressed={playing ? undefined : highlighted}
          onClick={send}
        >
          <Activity size={16} />
          {playing ? "Send signal" : "Highlight paths"}
        </button>
        <MotionToggle />
      </div>
    </div>
  );
}

const icons = [CalendarRange, UsersRound, Globe2, Layers3];
export function Credentials() {
  const row = useRef<HTMLDListElement>(null);
  useEffect(() => {
    const bar = row.current;
    if (!bar || !window.IntersectionObserver) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const digits = bar.querySelectorAll("strong");
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      function progress(now: number) {
        const stopped =
          reduced.matches || document.documentElement.dataset.motion === "off";
        const t = stopped ? 1 : Math.max(0, Math.min(1, (now - start) / 780));
        digits.forEach((digit, i) => {
          digit.textContent = String(
            Math.round(credentials[i].value * (1 - (1 - t) ** 3)),
          );
        });
        if (t < 1) frame = requestAnimationFrame(progress);
      }
      frame = requestAnimationFrame(progress);
    });
    observer.observe(bar);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <div className={styles.proof}>
      <dl className={styles.stats} ref={row}>
        {credentials.map(({ label, value, suffix }, i) => {
          const Icon = icons[i];
          return (
            <div key={label}>
              <dt>{label}</dt>
              <dd>
                <Icon aria-hidden="true" strokeWidth={1.5} />
                <span>
                  <strong>{value}</strong>
                  {suffix}
                </span>
              </dd>
            </div>
          );
        })}
      </dl>
      <p>
        Experience across banking, FinTech, healthcare, e-commerce and
        logistics. Prior engagements anonymised.
      </p>
    </div>
  );
}

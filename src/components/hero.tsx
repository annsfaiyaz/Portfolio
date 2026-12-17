import { ArrowDown, ArrowUpRight, ShieldCheck } from "lucide-react";
import { copy } from "@/data/copy";
import { signalPath } from "@/lib/neural-topology";
import { NeuralField, Credentials } from "./neural-field";
import styles from "./hero.module.css";

// Only the server generates SVG coordinates. The browser receives the same
// path strings during hydration, regardless of floating point precision.
const tracks = [0.2, 1.5, 2.9, 4.7].map(signalPath);

export function Hero() {
  return (
    <section
      id="intro"
      className={"night bleed " + styles.hero}
      aria-labelledby="hero-title"
    >
      <div className="frame">
        <div className={styles.composition}>
          <div className={styles.editorial}>
            <p className={"kicker " + styles.eyebrow}>
              <span />
              {copy.hero.eyebrow}
            </p>
            <h1 id="hero-title">
              AI and software
              <br />
              that makes your
              <br />
              business <em>run smarter.</em>
            </h1>
            <p className={styles.description}>{copy.hero.description}</p>
            <div className={styles.actions}>
              <a href="#contact" className="action">
                {copy.cta} <ArrowUpRight size={19} />
              </a>
              <a href="#work" className="action-secondary">
                See our work <ArrowDown size={18} />
              </a>
            </div>
            <div className={styles.standards}>
              <span>
                <ShieldCheck size={18} />
                Experience with
              </span>
              <ul>
                {["PCI DSS", "HIPAA", "SOC 2", "GDPR"].map((text) => (
                  <li key={text}>{text}</li>
                ))}
              </ul>
            </div>
          </div>
          <NeuralField tracks={tracks} />
        </div>
        <Credentials />
      </div>
    </section>
  );
}

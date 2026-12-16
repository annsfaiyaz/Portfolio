import { copy } from "@/data/copy";
import { site } from "@/data/portfolio";
import { NeuralField } from "./neural-field";
import styles from "./hero.module.css";

function Arrow({ down = false }: { down?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d={down ? "M12 4v16m-6-6 6 6 6-6" : "M5 12h14m-6-6 6 6-6 6"}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Hero() {
  return (
    <section
      className={`hero-reference ${styles.hero}`}
      aria-labelledby="hero-title"
    >
      <div className={styles.inner}>
        <div className={styles.composition}>
          <div className={styles.editorial}>
            <p className={styles.eyebrow}>
              <span aria-hidden="true" />
              {copy.hero.eyebrow}
            </p>
            <h1 id="hero-title" className={styles.title}>
              <span>{copy.hero.heading}</span>{" "}
              <span>{copy.hero.headingSecond}</span> <em>{copy.hero.accent}</em>
            </h1>
            <p className={styles.description}>{copy.hero.description}</p>
            <div className={styles.actions}>
              <a className={styles.primaryAction} href="#work">
                {copy.hero.workCta}
                <Arrow />
              </a>
              <a className={styles.secondaryAction} href="#contact">
                {copy.hero.contactCta}
                <span aria-hidden="true">↗</span>
              </a>
            </div>
            <ul className={styles.expertise} aria-label="Areas of expertise">
              {copy.hero.expertise.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
          <NeuralField />
        </div>
        <div className={styles.footer}>
          <p className={styles.availability}>
            <span aria-hidden="true" />
            {site.availability}
          </p>
          <p className={styles.location}>{site.location}</p>
          <a className={styles.scroll} href="#work">
            {copy.hero.scroll}
            <Arrow down />
          </a>
        </div>
      </div>
    </section>
  );
}

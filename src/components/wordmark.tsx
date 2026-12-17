import Link from "next/link";

export function Wordmark() {
  return (
    <Link className="wordmark" href="/" aria-label="Veluee home">
      <svg viewBox="0 0 42 36" fill="currentColor" aria-hidden="true">
        <path d="M1 3h10.5L22 25l-4 8.5H15Z" opacity=".6" />
        <path d="M15 3h10.5L30 12l-5.3 11.2Z" opacity=".83" />
        <path d="M30.5 3H41L26.6 33.5H16Z" />
      </svg>
      veluee
    </Link>
  );
}

import Link from "next/link";
export default function NotFound() {
  return (
    <main className="detail-page" id="main-content">
      <p className="kicker">404</p>
      <h1>That page isn’t here.</h1>
      <p className="lead">Explore Veluee’s services or browse previous work.</p>
      <Link href="/" className="action">
        Back to home
      </Link>{" "}
      <Link href="/#work" className="action-secondary">
        See our work
      </Link>
    </main>
  );
}

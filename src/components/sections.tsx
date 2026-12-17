import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { site } from "@/data/portfolio";
import { contact } from "@/config/contact";
import { Wordmark } from "./wordmark";

export function Footer() {
  return (
    <footer className="site-footer night bleed">
      <div className="frame">
        <div className="footer-columns">
          <div>
            <Wordmark />
            <p>
              AI automation, financial platforms
              <br />
              and custom software.
            </p>
          </div>
          <div>
            <h2>Explore</h2>
            {site.navigation.slice(0, 3).map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
          </div>
          <div>
            <h2>Practice</h2>
            {site.navigation.slice(3).map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
          </div>
          <div>
            <h2>Get in touch</h2>
            <a href={"mailto:" + site.email}>
              {site.email} <ArrowUpRight size={15} />
            </a>
            <Link href="/#contact">Book a free consultation</Link>
            {contact.linkedIn && (
              <a href={contact.linkedIn}>
                LinkedIn <ArrowUpRight size={15} />
              </a>
            )}
          </div>
        </div>
        <div className="footer-end">
          <span>
            © {new Date().getFullYear()} {site.name}
          </span>
          <Link href="/privacy/">Privacy & security</Link>
          <a href="#top">
            Back to top <ArrowUp size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

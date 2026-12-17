import Link from "next/link";
import { contact } from "@/config/contact";
import { site } from "@/data/portfolio";
import { detailMetadata, DetailSection } from "@/components/solution-detail";
export const metadata = detailMetadata(
  "/privacy/",
  "Privacy and security",
  "How Veluee handles consultation requests, site preferences and project data.",
);
export default function Privacy() {
  return (
    <main id="main-content" className="detail-page">
      <Link className="back-link" href="/">
        ← Home
      </Link>
      <div className="intro-block">
        <p className="kicker">Veluee</p>
        <h1>Privacy and security</h1>
        <p className="lead">
          Describe your workflow in general terms. Keep customer records, health
          information, passwords and payment details out of an initial enquiry.
        </p>
      </div>
      <DetailSection title="Enquiries and email">
        <p>
          {contact.endpoint
            ? "Submitting the contact form sends your details and project description to the form service at " +
              new URL(contact.endpoint).hostname +
              " to handle your request."
            : "The consultation and message forms prepare a draft in your email app. You choose whether to send it."}{" "}
          Veluee uses your contact details to respond to the enquiry. A
          consultation request does not subscribe you to updates.
        </p>
        {contact.bookingUrl && (
          <p>
            Choosing to open the booking calendar loads a separate service at{" "}
            {new URL(contact.bookingUrl).hostname}. Its own privacy terms apply
            to the information you enter there.
          </p>
        )}
        <p>
          Newsletter requests open an email draft. You can ask to stop receiving
          updates at any time by email.
        </p>
      </DetailSection>
      <DetailSection title="On your device">
        <p>
          This site saves light or dark mode and motion preferences in local
          storage. Clear the site’s stored data to reset them. Your readiness
          checklist answers stay in the current page and any copy you download.
        </p>
        <p>
          The site records interaction events in the page’s memory, such as
          opening the contact form, viewing case studies and the broad traffic
          source. These events exclude names, email addresses and message text.
        </p>
      </DetailSection>
      <DetailSection title="Project safeguards">
        <p>
          Before working with live data, we agree on approved systems, who needs
          access, what can be logged and when records should be deleted. For
          sensitive decisions we define approval steps and review records. An
          NDA can be arranged before sharing confidential material.
        </p>
        <p>
          Experience with PCI DSS, HIPAA, SOC 2 and GDPR refers to engineering
          work in those environments. It does not imply independent
          certification of Veluee.
        </p>
      </DetailSection>
      <DetailSection title="Questions and requests">
        <p>
          For help with a previous enquiry, to correct or remove information, or
          to discuss security requirements, email{" "}
          <a className="back-link" href={"mailto:" + site.email}>
            {site.email}
          </a>
          .
        </p>
      </DetailSection>
    </main>
  );
}

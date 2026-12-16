import type { Metadata } from "next";
import { PortfolioSections } from "./page-content";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: { absolute: "Lumio — Creative Intelligence" },
  description:
    "Creative intelligence. A connected foundation for your brand and your creative work.",
  alternates: { canonical: "/portfolio2/" },
  openGraph: {
    title: "Lumio — Creative Intelligence",
    description: "Creative intelligence for your brand and your team.",
    url: "/portfolio2/",
    images: [
      {
        url: "/portfoilo2/red-roadster.webp",
        width: 339,
        height: 259,
        alt: "A red roadster creative study",
      },
    ],
  },
};

export default function Portfolio2() {
  return <PortfolioSections />;
}

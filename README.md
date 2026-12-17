# Veluee

Veluee is an engineer-led practice offering AI automation, financial systems and custom software. The portfolio is a static Next.js App Router site built with TypeScript, Geist, Lucide, Tailwind and CSS modules.

## Local development

Use Node 24 to run both the application and the optional artwork generators. Install the locked dependencies with `npm ci --legacy-peer-deps`. The lock includes ESLint 10 alongside an ESLint plugin with an older peer range.

- `npm run dev` starts the local Next.js server.
- `npm run lint` checks the source.
- `npm run typecheck` checks TypeScript.
- `npm run build` generates the complete static site in `out/`. Serve that directory with a static web server that supports directory indexes. The hosting manifest points at this directory.

## Content and navigation

The homepage in `src/app/page.tsx` links business challenges to services, industries and related work. The approach, technical background, articles and FAQ lead to the consultation form. The header returns when scrolling upward. A compact consultation link appears between the hero and contact section.

| File                       | Edit here                                                            |
| -------------------------- | -------------------------------------------------------------------- |
| `src/data/portfolio.ts`    | Practice name, domain, public email, navigation and site description |
| `src/data/copy.ts`         | Homepage content, evidence bar, approach, tools and FAQ              |
| `src/data/solutions.ts`    | Nine services, five industries and four anonymised engagements       |
| `src/data/insights.ts`     | Articles, related service and case links, and readiness questions    |
| `src/config/theme.ts`      | Light and dark palettes, typography and spacing                      |
| `src/config/contact.ts`    | Optional public contact settings and URL validation                  |
| `src/app/about/page.tsx`   | Engineering background and selected milestones                       |
| `src/app/privacy/page.tsx` | Data handling, project safeguards and contact options                |

Each service, industry, case study and article has its own generated URL. Use stable slugs and update related links together. The sitemap is built from the content arrays. The earlier design study is still available separately at `/portfolio2/` and `/portfoilo2/`. Both aliases are excluded from the sitemap and marked noindex.

## Evidence and publication

The supplied strategy is the source for the 12+ years of experience and the 25-engineer initiative. The other counts refer to the five named sectors in the proof line and four featured engagements. Confirm the biography, public address and permission to publish anonymised work before launch. The practice is presented as led by one engineer. Service descriptions are offers. Startup services describe possibilities rather than a customer history.

No client names, quotes, certification claims or disputed payment volumes and traffic figures have been added. Confirm all performance numbers and their attribution before adding them. If a client does not permit a case study, remove its identifying details and adjust related links or use an approved general pattern.

## Contact and measurement

Without configuration, enquiries and newsletter requests open a draft for the visitor to review and send to `site.email`. The requested consultation time is in the visitor’s local time zone. A time is confirmed by email. Checklists can be downloaded directly as text, including the visitor’s selections. No personal data is required to use the checklist.

Set any of the following public values in `.env.local` or the build environment and restart or rebuild. These values are bundled into the site. Keep secrets on the server.

| Optional setting               | Purpose                                                                                    |
| ------------------------------ | ------------------------------------------------------------------------------------------ |
| `NEXT_PUBLIC_BOOKING_URL`      | HTTPS URL for a calendar that allows embedding. It loads on request and has a direct link. |
| `NEXT_PUBLIC_CONTACT_ENDPOINT` | HTTPS JSON endpoint for real message delivery. It must support CORS for the site origin.   |
| `NEXT_PUBLIC_LINKEDIN_URL`     | Public LinkedIn personal or company profile URL                                            |
| `NEXT_PUBLIC_RESPONSE_TIME`    | An agreed duration such as “two working days”, shown after “Expect a reply within”         |

The form sends a JSON POST with mode, name, email, company, timeline, goal, message, preferredTime, timeZone and source. Only a 2xx response containing `{"ok":true}` confirms receipt. Validate fields and handle delivery and abuse controls in the receiving service. Newsletter requests are separate email opt-ins. No mailing-list service is connected.

`src/components/conversion-events.tsx` queues events on the page’s local `window.dataLayer`. It sends no analytics requests on its own. Events cover consultation clicks, viewing the case studies, form starts, prepared drafts, confirmed submissions, opening the calendar and confirmed bookings. A calendar confirmation requires a matching iframe window and origin plus a provider event, either `calendly.event_scheduled` from Calendly or `veluee.booking_confirmed` from the configured embed. No names, email addresses or message text go into the event queue. Review the privacy page if adding an analytics provider.

## Artwork

The hero uses a pre-rendered network with SVG signals projected from the same geometry. The server supplies the exact path coordinates for hydration. Animation pauses offscreen, in hidden tabs and for reduced-motion preferences. The Motion control and site theme use local storage when available.

- `node scripts/render-network.mjs` regenerates the static neural artwork from `src/lib/neural-topology.ts`.
- `node scripts/render-brand.mjs` generates the social card and favicon from the network, `public/og-source.svg` and `public/icon.svg`.

Generated assets are included in the repository, so these commands are unnecessary for ordinary builds.

# Veluee — a portfolio with feeling

A complete Next.js App Router portfolio built with TypeScript, Tailwind CSS 4, Framer Motion, and a centralized design system. The visual identity pairs warm paper, vermilion, oversized grotesk type, and editorial serif accents. Custom SVG and CSS project mockups remain crisp at every size.

## Local development

```sh
npm install
npm run dev
```

Open the URL printed by Next.js. Use `npm run build` for the production build. This project uses `output: "export"`; deploy the generated `out/` directory on any static host. `next start` does not serve static exports. The Sites manifest in `.openai/hosting.json` points at `out`.

The shared header sticks to the top, hides when scrolling down, and returns when scrolling up. It stays visible near the top of the page and for keyboard navigation. `src/hooks/use-scroll-header.ts` handles direction thresholds, passive scroll events, and cleanup; its measured height sets the anchor-scroll offset. Reduced-motion preferences disable the slide transition.

## Editing the portfolio

Homepage headings, captions, and shared interface labels live in `src/data/copy.ts`.

| File                              | Purpose                                                                                                                                          |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `src/data/portfolio.ts`           | Identity, contact details, navigation, social URLs, project content, services, experience, testimonials, playground labels, and section switches |
| `src/config/theme.ts`             | Light/dark color palettes, fonts, container widths, section spacing, corner radii, transitions, and Framer Motion settings                       |
| `src/app/globals.css`             | Central spacing/type scales, artwork palettes, component styles, and intrinsic layout rules                                                      |
| `src/components/visuals.tsx`      | Original SVG flower and the four art-directed project mockups                                                                                    |
| `src/components/interactions.tsx` | Gallery filters, saved theme preference, scroll reveals, interactive experiments, email copying, and contact form                                |
| `src/components/sections.tsx`     | Shared section headings, footer, structured data                                                                                                 |
| `src/app/work/[slug]/page.tsx`    | Shared project case-study template and project metadata                                                                                          |

The projects, portrait, experience, social profile destinations, and testimonials are **sample content**. Replace them with your own before a public launch. Social URLs currently lead to each platform’s home page. Testimonials and concepts are visibly identified as illustrative on the site.

### Projects

Edit or add entries in `projects`. Each entry needs a unique URL-safe `slug`, title, subtitle, category, tags, year, visual variant, description, challenge, approach, outcome, and deliverables. Build again after adding a project: `generateStaticParams` creates a page for every entry. The gallery and “next project” links update automatically. Categories match the `filters` list.

The four mockups are reusable SVG/CSS artwork, not functioning applications inside the portfolio. Replace `ProjectVisual` with your actual screenshots when ready. Add local assets under `public/images/` and reference them as `/images/your-image.webp` with descriptive alt text and explicit dimensions. For local assets, generate appropriately sized WebP/AVIF files before deployment; the static host has no Next.js image server. Remote sample photos use Unsplash’s image transformation service via `src/lib/image-loader.ts`, including responsive widths, automatic format selection, and lazy loading. Keep the photo URLs in the relevant content entry when replacing them.

### Free shadcn/ui components

The project includes the free, MIT-licensed shadcn/ui Button, Switch, Input, Textarea, and Badge components in `src/components/ui/`, plus `components.json` and `cn` in `src/lib/utils.ts`. Source was obtained from the official `new-york` registry; its license is preserved in `src/components/ui/LICENSE.md`. The Motion control uses Switch, the contact form uses Button/Input/Textarea, and project tags use Badge. Tailwind semantic colors are mapped to the existing design tokens in `globals.css`, and dark variants follow `data-theme`. No shadcn.io Pro plan or paid components are used. Future free components can be added with `npx shadcn@latest add <component>`; review any generated global styles before adopting them.

### AI engineering hero

Edit the identity, headline, description, expertise, and graphic labels in `copy.hero` within `src/data/copy.ts`. The stable HTML heading pairs sans-serif type with an editorial serif accent. The hero has a 1440px maximum frame, including 45px side gutters at that size, and stacks into one column below 760px. Its styles are scoped in `src/components/hero.module.css`.

`src/components/neural-field.tsx` renders an original Canvas 2D neural study with a deterministic SVG fallback. Moving the pointer tilts the network and highlights nearby connections. Clicking a node or using the keyboard-accessible **Send signal** button sends a wave through actual graph connections. **Structure** and **Signal** switch the display. This is an interactive illustration, not an AI inference dashboard. Geometry and graph traversal live in `src/lib/neural-topology.ts`; node count, connections, signal period, and pixel-ratio cap are centralized in `theme.neural`.

The navbar Motion switch pauses rotation and propagation. Animation also pauses offscreen, in background tabs, and for reduced-motion preferences. Controls can still change the static study when motion is paused. Both themes use the shared foreground and accent colors, including when changing themes while paused. No graphics library, paid component, or external font is needed.

### Branding and themes

The navbar, principles strip, service rows, and contact section share the original vector ribbon through `src/components/ribbon-loop.tsx`. Choose its `nav`, `divider`, `service`, or `contact` variant to match the placement. Geometry is defined once in `src/components/ribbon-definitions.tsx` and mounted in the root layout, keeping repeated icons lightweight. Its color follows the accent token; highlight, shadow, placement widths, resting angle, hover angle, lift, and duration are editable in `theme.tokens` using the `ribbon-` keys. Pointer hover and navbar/contact keyboard focus add a gentle tilt and lift. Reduced-motion preferences disable this movement.

Change `theme.light` / `theme.dark` for semantic colors. `theme.tokens` controls font stacks, maximum content width, outer padding, section spacing, radii, transitions, and easing. These values are converted to CSS custom properties once in the root layout. Change the shared scales and artwork colors in the `:root` block of `globals.css` for finer control. The dark theme is saved in the visitor’s local storage. Local system font stacks avoid font downloads and rendering shifts.

Responsive layout uses `clamp`, `min`, Grid, wrapping Flexbox, and component container queries. The hero has scoped viewport breakpoints for its editorial composition. Reduced-motion preferences are respected throughout.

### Sections and navigation

Set a field in `sections` to `false` to hide its section. Keep `site.navigation` aligned with enabled sections. The homepage is assembled from reusable components; editorial heading copy is in `src/data/copy.ts`, while portfolio records are in `src/data/portfolio.ts`. Keep those compositions short when changing headings so that fluid type retains its intended rhythm.

### Contact

Set `site.email` to your working address. The accessible contact form validates name, email, and message, then opens the visitor’s email client with an encoded draft. **It does not send or store messages.** The visitor reviews and sends the draft from their email app. The site clearly explains this behavior. Connect a form service or server endpoint if you need delivery without an installed email client; keep success states tied to confirmed delivery.

### SEO and domain

`site.domain` is `https://veluee.com`. The root layout defines title templates, description, canonical URL, Open Graph, Twitter cards, and the icon. Each project supplies unique metadata and CreativeWork JSON-LD. The home page includes Person and WebSite JSON-LD. `sitemap.ts` and `robots.ts` generate production URLs from the same content.

Edit `public/og-source.svg` and regenerate the social card with:

```sh
node -e "require('sharp')('public/og-source.svg').png().toFile('public/og-image.png')"
```

The production domain in SEO metadata does not connect DNS. Attach `veluee.com` to your chosen hosting provider and set its returned DNS records before the public launch. The initial Sites deployment is an owner-private preview on a `chatgpt.site` address. Public access and custom-domain DNS are separate hosting settings.

## Accessibility and verification

Semantic landmarks and headings, a skip link, visible keyboard focus, associated form labels, project-filter pressed states, sufficient touch targets, and reduced-motion support are included. Project content remains readable without animations. Images reserve space to avoid layout shifts. Verify the real replacement content on narrow screens, with a keyboard, and in both themes before launch.

The production build performs TypeScript checks and prerenders the home page, four case studies, sitemap, robots, and 404 page. Run `npm run typecheck` for an independent TypeScript pass. Browser checks cover the gallery filter, case-study navigation, theme toggle, playground controls, form expansion, and mobile layout. Actual email delivery requires sending the draft from a configured email client.

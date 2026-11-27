# business_portfolio

Premium developer portfolio for **Partho Bepary** — a **100% static frontend**.
No backend, no API, no database, no CMS, no authentication, no server-side form handling.

Built with **Nuxt 4**, **Vue 3**, **TypeScript**, **Tailwind CSS 4**, **VueUse Motion** and **Lucide** icons.

---

## Quick start

```bash
npm install          # install dependencies
npm run dev          # dev server at http://localhost:3000
npm run generate     # static build -> .output/public
npm run preview      # preview the generated static site
```

---

## How the content is edited

Everything lives in local TypeScript files under `app/data/` — no admin panel, no database.

| File                   | What it holds                                                    |
| ---------------------- | ---------------------------------------------------------------- |
| `app/data/site.ts`     | Name, role, contact details, socials, stats, nav links, CV path    |
| `app/data/projects.ts` | Project showcase — title, description, thumbnail, tech, category, live URL, GitHub URL |
| `app/data/skills.ts`   | Skill groups, tech marquee, services                              |
| `app/data/experience.ts` | Career timeline, education, contact-form dropdown options       |

### Adding a project

Append an object to `projects` in `app/data/projects.ts`:

```ts
{
  id: 'my-project',
  title: 'My Project',
  description: 'What it does, in one or two sentences.',
  thumbnail: '/images/projects/my-project.png', // or '' for the generated gradient cover
  technologies: ['Laravel', 'Nuxt 3'],
  category: 'SaaS',          // 'SaaS' | 'Education' | 'eCommerce' | 'CRM'
  liveUrl: 'https://example.com',
  githubUrl: 'https://github.com/parthobepary/my-project',
  highlights: ['Key feature', 'Another one'],
  year: '2026',
  featured: true,
}
```

Screenshots go in `public/images/projects/`. Leave `thumbnail: ''` and the card
renders a generated gradient cover with the project initials instead.

To add a new category, extend the `ProjectCategory` union and the `categories`
array in the same file — the filter buttons update automatically.

---

## The contact form

There is **no backend**, so the form never "sends" anything itself and never pretends to.

On submit it:

1. Validates name, email, project type, budget and message on the client.
2. Builds an encoded `mailto:` URL with the subject and body prefilled.
3. Opens the visitor's own email application.
4. Shows an honest status message: *nothing has been sent yet — press send in your mail client*.

Fallbacks if no mail app opens: **Copy message**, **Copy email address**, and a
**WhatsApp** button that prefills the same details via a `wa.me` link.

Other direct channels: `tel:` call link, `mailto:` link, WhatsApp, GitHub, LinkedIn.

---

## Deployment

`npm run generate` outputs a plain static site to `.output/public`. Any static host works.

| Host                 | Build command      | Output directory   | Notes                       |
| -------------------- | ------------------ | ------------------ | --------------------------- |
| **Cloudflare Pages** | `npm run generate` | `.output/public`   | Nothing else needed         |
| **Netlify**          | `npm run generate` | `.output/public`   | `netlify.toml` included     |
| **Vercel**           | `npm run generate` | `.output/public`   | Set framework to "Other"    |
| **GitHub Pages**     | see below          | `.output/public`   | Needs a base URL            |

### GitHub Pages

Pages serves the repo from `/<repo-name>/`, so the base URL must be set at build time:

```bash
NUXT_APP_BASE_URL=/business_portfolio/ npm run generate
```

Then publish `.output/public` (a `.nojekyll` file is included so asset folders
beginning with `_` are served correctly).

---

## Static-only guarantees

- `ssr: true` + `nuxt generate` → every route prerendered to static HTML
- No `server/` directory, no API routes, no Nitro runtime handlers
- No runtime data fetching — all content is imported from local TS files at build time
- Theme preference uses `localStorage`; everything else is stateless
- Deployable to any CDN or static host with zero configuration

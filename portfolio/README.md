# Ridmi Liyanage — Portfolio (Next.js)

A rebuild of the portfolio using **Next.js (App Router) + Tailwind CSS + Framer Motion**,
with a QA/dev "terminal" theme that ties into your focus on Quality Assurance and
Frontend Development.

## What's included

- `app/` — pages, layout, global styles, and the `/api/contact` route
- `components/` — Navbar, Hero, About, Skills, Services, Projects, Contact, Footer
- `public/profile.png` — your photo (cropped from your uploaded screenshot — feel free
  to replace with a higher-resolution version)

## 1. Install dependencies

```bash
npm install
```

## 2. Run locally

```bash
npm run dev
```

Then open http://localhost:3000

## 3. Customize content

Everything is plain JSX, so you can edit text directly:

- **Hero** (`components/Hero.jsx`) — name, tagline, social links, CV download link
- **About** (`components/About.jsx`) — the `about-me.json` card and bio text
- **Skills** (`components/Skills.jsx`) — the `suites` array (skills + coverage %)
- **Services** (`components/Services.jsx`) — the `services` array
- **Projects** (`components/Projects.jsx`) — the `projects` array (replace placeholder
  titles, descriptions, tags, and links to your repos/live demos)
- **Contact** (`components/Contact.jsx`) — email and location text

### Adding your CV

Place your CV PDF in the `public/` folder, e.g. `public/Ridmi_Liyanage_CV.pdf`
(the Hero "Download CV" button already links to this path).

### Adding project screenshots

Drop images into `public/projects/` and swap the gradient placeholder `<div>` in
`components/Projects.jsx` for a Next.js `<Image>` component, e.g.:

```jsx
import Image from 'next/image'

<Image src="/projects/my-project.png" alt="My project" fill className="object-cover" />
```

## 4. Contact form (optional)

The contact form posts to `app/api/contact/route.js`, which sends an email via
[Resend](https://resend.com) (free tier is plenty for a portfolio).

1. Create a free Resend account and get an API key
2. Copy `.env.local.example` to `.env.local` and fill in:
   ```
   RESEND_API_KEY=your_key_here
   CONTACT_TO_EMAIL=your_real_email@example.com
   ```
3. Restart `npm run dev`

If you skip this step, the form UI still works but will show an error message
since no email service is configured — visitors can still email you directly using
the address shown in the Contact section.

## 5. Deploy

The easiest option is [Vercel](https://vercel.com) (made by the Next.js team, free for
personal projects):

1. Push this project to a GitHub repo
2. Go to vercel.com → "Add New Project" → import the repo
3. Add the `RESEND_API_KEY` and `CONTACT_TO_EMAIL` environment variables (if using the
   contact form)
4. Deploy — you'll get a live URL you can put on your CV/LinkedIn

## Design notes

- Colors, fonts, and the "terminal window" component live in `tailwind.config.js` and
  `app/globals.css` — change the `cyan` / `pass` colors there to retheme the whole site
- Animations use Framer Motion's `whileInView` (see `components/Reveal.jsx`) and respect
  `prefers-reduced-motion`

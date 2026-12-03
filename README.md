# EverAfter — Digital Wedding Invitations

A responsive multi-page React + Vite website concept for a digital wedding invitation service.

## Pages
- Home
- Services
- Design Gallery (with category filters)
- Pricing
- About
- Contact (enquiry form opens a pre-filled email in the visitor's mail app)
- FAQ (interactive accordion)

## Run locally

```bash
npm install
npm run dev
```

Create a production build:

```bash
npm run build
npm run preview
```

## Customise before launch

1. Replace the demo brand name `EverAfter` and sample copy with your business details.
2. Update the contact email (`hello@everafter.lk`) and WhatsApp number (`94770000000`) in `src/components/Footer.jsx` and `src/pages/Contact.jsx`.
3. Replace sample package prices and inclusions in `src/pages/Pricing.jsx`.
4. Connect the contact form to your preferred backend or form service if you want enquiries delivered without opening the visitor's email app.
5. Replace the Unsplash image URLs with your own licensed wedding photography.

## Stack
React 18, Vite, React Router, Framer Motion, Lucide React.

The website is a front-end starter. It does not include a database, admin dashboard, user accounts, or a live RSVP backend.

## Deploy to GitHub Pages
1. Push this project to GitHub (branch `main`).
2. In the repo go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. The included workflow (`.github/workflows/deploy.yml`) builds and publishes the site on every push.
4. Your site will be at `https://<username>.github.io/<repo>/`.

Do not point Pages at the source files — it must serve the built `dist` output (the workflow does this for you).

# Portfolio

My final capstone project from the six-month Frontend Development Internship at Vyreo Innovations (May – November 2026).

**Live site:** https://efe-bright-portfolio-kappa.vercel.app

A one-page portfolio with a Hero, About (my learning journey), Skills, My Practice (four exercises from the programme, shown as screenshots) and a working Contact form.

## Built with

- [Next.js](https://nextjs.org) (App Router)
- TypeScript
- Tailwind CSS
- [Formspree](https://formspree.io) for the contact form
- Deployed on [Vercel](https://vercel.com)

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Project structure

```
app/          layout.tsx, page.tsx, globals.css
components/   Navbar, Hero, About, Skills, Practice, PracticeCard, Contact, Footer
data/         site.ts (name, links, Formspree ID), skills.ts, practice.ts
public/practice/   the 8 exercise screenshots
```

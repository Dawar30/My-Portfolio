# Dawar Abbas — Developer Portfolio

A premium, production-ready developer portfolio built with **React (Vite)**, **Tailwind CSS** and **Framer Motion**. Dark-themed, fully responsive, animated, and SEO-optimized.

![Portfolio](https://github.com/Dawar30.png)

## ✨ Features

- **Dark, glassmorphic UI** inspired by Vercel / Linear / Aceternity
- **Animated hero** with typing effect and glowing avatar ring
- **Sections:** About, Skills, Projects, Experience timeline, Contact
- **Per-project case-study pages** (`/project/:slug`) with route-based code splitting
- **Framer Motion** throughout — scroll reveals, page transitions, hover lift, scroll progress bar, cursor glow, floating blobs
- **Contact form** with validation (react-hook-form) + EmailJS integration point
- **SEO** via react-helmet-async (Open Graph, Twitter cards, sitemap, robots.txt)
- **Accessible** — semantic HTML, keyboard nav, focus states, reduced-motion support
- **Mobile-first responsive** from 320px to 4K

## 🛠 Tech Stack

React · React Router · Tailwind CSS · Framer Motion · Lucide Icons · React CountUp · React Hook Form · React Helmet Async

## 🚀 Getting Started

```bash
npm install      # install dependencies
npm run dev      # start dev server (http://localhost:5173)
npm run build    # production build → dist/
npm run preview  # preview the production build
```

## ✏️ Customization

**All content lives in one file:** [`src/data/portfolioData.js`](src/data/portfolioData.js).
Edit your name, roles, skills, projects, experience and links there — no component changes needed. Placeholder values are marked with `// TODO`.

### Swap in your real projects
Replace the entries in the `projects` array. Set `image` to a screenshot URL (or leave `null` for an auto-generated gradient cover), and update `github` / `demo` links.

### Hook up the contact form (EmailJS)
1. `npm i @emailjs/browser`
2. In `src/components/Contact.jsx`, follow the commented instructions in `onSubmit` and add your `SERVICE_ID`, `TEMPLATE_ID`, `PUBLIC_KEY`.

### Profile photo
The avatar loads from your GitHub (`https://github.com/Dawar30.png`) with a gradient-initials fallback. To use a custom image, drop it in `public/` and update `personalInfo.avatar` in the data file.

### Resume
The **Download Resume** button serves `public/Dawar-Abbas-Resume.pdf` (your uploaded CV). Replace that file to update it.

## ☁️ Deployment

**Vercel:** import the repo — zero config. `vercel.json` handles SPA routing.
**Netlify:** build command `npm run build`, publish directory `dist`. `public/_redirects` handles SPA routing.

---

© Dawar Abbas

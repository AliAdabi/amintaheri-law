# Law Office of Kamran Amintaheri — Website

Professional law firm website built with **React + Vite**, CSS Modules, and React Router.

---

## Tech Stack

- React 18 + Vite
- React Router DOM v6
- CSS Modules + CSS Variables
- Google Fonts (Cormorant Garamond + Jost)
- Deploy: Vercel (recommended)

---

## Project Structure

```
src/
  components/
    layout/      Navbar, Footer, FloatingCall
    sections/    Hero, PracticeAreas, About, StatsBar,
                 Testimonials, CtaBanner, FAQ, Contact
    ui/          Button, SectionHeader, ScalesLogo, Reveal
  data/
    siteData.js  All site content - edit this first
  hooks/
    useScrollReveal.js
    useActiveSection.js
  pages/
    Home.jsx, Privacy.jsx, Disclaimer.jsx
  styles/
    globals.css
```

---

## Getting Started

```bash
npm install
npm run dev       # dev server at localhost:5173
npm run build     # production build -> dist/
npm run preview   # preview the build locally
```

---

## Fill In Your Details (Do This First)

Open `src/data/siteData.js` and update:

```js
phone:     '(619) 555-0000',
phoneHref: 'tel:+16195550000',
email:     'info@amintaheri.law',
address:   '123 Broadway, Suite 400, San Diego, CA 92101',
```

Everything on the site pulls from this one file.

---

## Swap the Attorney Photo

1. Add photo to `src/assets/kamran.jpg`
2. In `src/components/sections/About.jsx`:

```jsx
import kamranPhoto from '../../assets/kamran.jpg';
// ...
<img src={kamranPhoto} alt="Attorney Kamran Amintaheri" />
```

---

## Deploy to Vercel

1. Push repo to GitHub
2. Go to vercel.com, click New Project, import the repo
3. Leave all defaults — Vercel detects Vite automatically
4. Click Deploy

### Connect amintaheri.law domain

In Vercel: Settings > Domains > Add domain.
In your domain registrar DNS:
- A record:     @ -> 76.76.21.21
- CNAME record: www -> cname.vercel-dns.com

SSL is automatic.

---

## 15-Commit GitHub Plan

| # | Commit Message |
|---|----------------|
| 1 | init: scaffold React + Vite project |
| 2 | setup: add global CSS variables and font imports |
| 3 | data: add siteData content file |
| 4 | hooks: add useScrollReveal and useActiveSection |
| 5 | ui: add Button, SectionHeader, ScalesLogo, Reveal components |
| 6 | layout: add Navbar with mobile drawer and scroll behavior |
| 7 | layout: add Footer with columns and legal disclaimer |
| 8 | layout: add FloatingCall button |
| 9 | sections: add Hero with stats and commitment card |
| 10 | sections: add PracticeAreas grid with icons |
| 11 | sections: add About, StatsBar, and CtaBanner |
| 12 | sections: add Testimonials and FAQ accordion |
| 13 | sections: add Contact form with validation |
| 14 | pages: add Home, Privacy, Disclaimer and router setup |
| 15 | deploy: production build verified, add README |

---

## Legal Notices (Already in site)

- Contact form does not create attorney-client relationship
- Past results do not guarantee future outcomes
- Content is for informational purposes only
- Attorney licensed in California

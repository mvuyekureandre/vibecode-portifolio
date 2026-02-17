# Andre's Portfolio Website

A production-ready personal portfolio for **Andre**, Electronics and Telecommunication Engineer. Built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion** (animations)
- **React Icons**
- **EmailJS** (contact form - free tier)
- ** gray-matter + remark** (Markdown blog)

## Features

- Fully responsive (mobile-first)
- Dark mode by default with toggle
- Electric blue accent on navy background
- Smooth scroll navigation
- Section reveal animations
- SEO optimized (meta tags, Open Graph, JSON-LD)
- Sitemap + robots.txt
- Custom 404 page
- Loading animation
- Accessible (ARIA labels)
- Dynamic projects from JSON
- Markdown-based blog
- EmailJS contact form

## Project Structure

```
├── content/
│   └── blog/           # Markdown blog posts
├── public/             # Static assets
├── src/
│   ├── app/            # Next.js App Router
│   │   ├── blog/       # Blog pages
│   │   └── ...
│   ├── components/     # React components
│   ├── context/        # Theme context
│   ├── data/           # JSON & TS data files
│   ├── lib/            # Utilities (blog parsing)
│   └── types/          # TypeScript types
└── ...
```

## Setup

### Prerequisites

- Node.js 18+ and npm

### Installation

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Add your CV:** Place your resume PDF as `public/cv.pdf` for the Download CV button.

3. **OG Image (optional):** Add `public/og-image.png` (1200×630 px) for social previews. Use [Canva](https://canva.com) or similar to create one.

4. **Configure EmailJS (for contact form):**
   - Sign up at [emailjs.com](https://www.emailjs.com/) (free)
   - Create an Email Service (e.g. Gmail)
   - Create an Email Template with variables: `from_name`, `from_email`, `subject`, `message`
   - Create `.env.local`:
     ```
     NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
     NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
     NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
     ```

5. **Update content:**
   - Edit `src/data/projects.json` for projects
   - Edit `src/data/experience.ts`, `certifications.ts`, `services.ts`, `skills.ts`
   - Update social links in `src/components/Contact.tsx` and `src/components/Footer.tsx`
   - Update `src/app/layout.tsx` metadata (site URL)

### Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build for production

```bash
npm run build
npm start
```

---

## Deployment (FREE)

### Step 1: Install Node.js

Download and install [Node.js](https://nodejs.org/) (LTS). Verify:

```bash
node -v
npm -v
```

### Step 2: Create Next.js Project (if starting fresh)

```bash
npx create-next-app@latest my-portfolio --typescript --tailwind --eslint --app --src-dir --use-npm
cd my-portfolio
```

Then replace the generated files with this project's code.

### Step 3: Push to GitHub

1. Create a new repository on [GitHub](https://github.com/new)
2. Initialize and push:

   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```

### Step 4: Deploy on Vercel (FREE)

1. Go to [vercel.com](https://vercel.com) and sign up with GitHub
2. Click **Add New** → **Project**
3. Import your GitHub repository
4. Leave default settings (Framework: Next.js)
5. Add environment variables (if using EmailJS):
   - `NEXT_PUBLIC_EMAILJS_SERVICE_ID`
   - `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`
   - `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`
6. Add `NEXT_PUBLIC_SITE_URL` = your Vercel URL (e.g. `https://andre-portfolio.vercel.app`)
7. Click **Deploy**

Your site will be live in minutes!

### Custom Domain (Optional)

1. In Vercel project → **Settings** → **Domains**
2. Add your domain (e.g. `andre.dev`)
3. Update DNS as instructed (add A/CNAME records)
4. Vercel provides free SSL

### Staying Within Free Limits

- **Vercel:** 100GB bandwidth, unlimited deployments on Hobby plan
- **EmailJS:** 200 emails/month free
- **GitHub:** Unlimited public repos
- No backend = no hosting costs

---

## EmailJS Setup (Step-by-Step)

1. **Sign up:** [emailjs.com](https://www.emailjs.com/)
2. **Email Service:**
   - Dashboard → Email Services → Add New
   - Choose Gmail (or other)
   - Connect your Gmail account
   - Copy **Service ID**
3. **Email Template:**
   - Dashboard → Email Templates → Create
   - Use variables: `{{from_name}}`, `{{from_email}}`, `{{subject}}`, `{{message}}`
   - Copy **Template ID**
4. **Account → General → Public Key** — copy it
5. Add all three to `.env.local` as shown above

---

## Adding Blog Posts

Create a new `.md` file in `content/blog/`:

```markdown
---
title: Your Post Title
date: 2024-02-15
excerpt: Short description for previews.
---

# Your content here

Use Markdown freely.
```

---

## License

MIT

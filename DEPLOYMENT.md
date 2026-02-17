# Free Deployment Guide - Andre's Portfolio

This guide walks you through deploying your portfolio for **FREE** using GitHub and Vercel.

---

## Prerequisites

- **Node.js** (v18 or newer) - [Download](https://nodejs.org/)
- **Git** - [Download](https://git-scm.com/)
- **GitHub account** - [Sign up](https://github.com/join)
- **Vercel account** - [Sign up](https://vercel.com/signup) (use GitHub to log in)

---

## STEP 1: Install Node.js

1. Go to [nodejs.org](https://nodejs.org/)
2. Download the **LTS** version
3. Run the installer and follow the prompts
4. Verify installation in terminal:
   ```bash
   node -v   # Should show v18.x or higher
   npm -v    # Should show 9.x or higher
   ```

---

## STEP 2: Set Up the Project

If you have the project files already:

```bash
cd "c:\Users\lenovo\Documents\vibecoding class\portifolio website"
npm install
```

To test locally:
```bash
npm run dev
```
Open http://localhost:3000

---

## STEP 3: Push to GitHub

### Create a new repository

1. Go to [github.com/new](https://github.com/new)
2. Name it `portfolio` or `andre-portfolio`
3. Set to **Public**
4. **Do not** initialize with README (you already have files)
5. Click **Create repository**

### Push your code

```bash
cd "c:\Users\lenovo\Documents\vibecoding class\portifolio website"
git init
git add .
git commit -m "Initial commit - Portfolio website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

Replace `YOUR_USERNAME` and `YOUR_REPO_NAME` with your GitHub details.

---

## STEP 4: Deploy on Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click **Sign Up** or **Log In** (use **Continue with GitHub**)
3. Click **Add New** → **Project**
4. Select your portfolio repository
5. Vercel will auto-detect Next.js - leave settings as default
6. **Environment Variables** (optional, for EmailJS):
   - `NEXT_PUBLIC_EMAILJS_SERVICE_ID`
   - `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`
   - `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`
   - `NEXT_PUBLIC_SITE_URL` = `https://your-site.vercel.app` (update after first deploy)
7. Click **Deploy**
8. Wait 1–2 minutes. Your site will be live!

---

## STEP 5: Post-Deploy Setup

1. Copy your Vercel URL (e.g. `https://andre-portfolio.vercel.app`)
2. In Vercel → Project → **Settings** → **Environment Variables**
3. Add `NEXT_PUBLIC_SITE_URL` = your full URL
4. Redeploy (Deployments → three dots → Redeploy)

---

## Custom Domain (Optional)

1. In Vercel → Your Project → **Settings** → **Domains**
2. Add your domain (e.g. `andre.dev`)
3. Follow the DNS instructions (add A or CNAME record)
4. Vercel provides **free SSL** automatically

---

## Staying Within Free Limits

| Service | Free Tier |
|---------|-----------|
| **Vercel** | 100GB bandwidth/month, unlimited deployments |
| **EmailJS** | 200 emails/month |
| **GitHub** | Unlimited public repositories |

**Tips:**
- No backend server = no hosting costs
- Static assets and Next.js are served from Vercel's CDN
- EmailJS free tier is enough for a portfolio contact form

---

## Updating Your Site

After making changes:

```bash
git add .
git commit -m "Update portfolio"
git push
```

Vercel will automatically rebuild and redeploy.

---

## Troubleshooting

**Build fails**
- Check the build log in Vercel
- Run `npm run build` locally to see errors

**Contact form not working**
- Verify EmailJS env vars in Vercel
- Check EmailJS dashboard for errors
- Ensure template variables match: `from_name`, `from_email`, `subject`, `message`

**404 on blog posts**
- Ensure `content/blog/*.md` files are in the repo
- Check file names match the slug in the URL

---

## Need Help?

- [Vercel Docs](https://vercel.com/docs)
- [Next.js Docs](https://nextjs.org/docs)
- [EmailJS Docs](https://www.emailjs.com/docs/)

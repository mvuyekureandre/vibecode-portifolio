# Deploy to Cloudflare Pages

## Project is ready for Cloudflare Pages (static export)

This project includes:
- `.nvmrc` – pins Node.js 18 for the build
- `output: 'export'` in next.config.js – generates static files to `out/`

**IMPORTANT:** Do NOT add a wrangler config – use dashboard settings only for static sites.

---

## Steps to Connect & Deploy

### 1. Open Cloudflare Dashboard

Go to: **https://dash.cloudflare.com**

Navigate to: **Workers & Pages** (in the left sidebar)

---

### 2. Create a New Pages Project

1. Click **Create application**
2. Click **Pages**
3. Click **Connect to Git**

---

### 3. Connect GitHub

1. If asked, click **Connect GitHub**
2. Authorize Cloudflare to access your GitHub account
3. Choose **mvuyekureandre** (or your GitHub username)
4. Select repository: **vibecode-portifolio**
5. Click **Begin setup**

---

### 4. Build Configuration (CRITICAL – must match exactly)

| Setting | Value |
|---------|-------|
| **Project name** | `vibecode-portfolio` |
| **Production branch** | `main` |
| **Framework preset** | **Next.js (Static HTML)** |
| **Build command** | `npm run build` |
| **Build output directory** | `out` *(type exactly, no `./`)* |
| **Root directory** | *(leave empty)* |

If "No active routes" appears, the Build output directory is wrong – it must be `out`.

---

### 5. Environment Variables (Optional)

Click **Add variable** if you use EmailJS:

- `NEXT_PUBLIC_EMAILJS_SERVICE_ID` = your service ID
- `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` = your template ID  
- `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` = your public key

Add after first deploy:
- `NEXT_PUBLIC_SITE_URL` = `https://vibecode-portfolio.pages.dev` (or your actual URL)

---

### 6. Deploy

1. Click **Save and Deploy**
2. Wait 2–5 minutes for the build
3. Your site will be live at: `https://vibecode-portfolio.pages.dev`

---

### Troubleshooting: "No active routes" or build fails

1. **Build output directory must be `out`** – Go to Settings → Builds & deployments → Build configuration. Set "Build output directory" to exactly `out` (not `./out`, not `dist`).

2. **Use Git integration, not Direct Upload** – The project must be connected via Git. Direct Upload uses Wrangler and can cause "No active routes".

3. **Add NODE_VERSION** – Settings → Environment variables → Add: `NODE_VERSION` = `18`

4. **Retry build** – After changing settings, go to Deployments → click the failed build → Retry build.

---

## Push Changes First

Before deploying, ensure your latest code is on GitHub:

```powershell
cd "c:\Users\lenovo\Documents\vibecoding class\portifolio website"
git add .
git commit -m "Add Cloudflare Pages static export config"
git push origin main
```

---

## Your Live URL

After deployment: **https://vibecode-portfolio.pages.dev**  
(Replace `vibecode-portfolio` with your project name if different)

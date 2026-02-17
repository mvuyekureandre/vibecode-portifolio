# EmailJS Setup - Step by Step

EmailJS lets you send emails from the contact form **without a backend**. Free tier: 200 emails/month.

---

## Step 1: Create Account

1. Go to [emailjs.com](https://www.emailjs.com/)
2. Click **Sign Up**
3. Register with email or Google

---

## Step 2: Add Email Service

1. In the dashboard, go to **Email Services**
2. Click **Add New Service**
3. Choose **Gmail** (or your preferred provider)
4. Connect your Gmail account (the one that will receive form submissions)
5. Copy the **Service ID** (e.g. `service_abc123`)
6. Save

---

## Step 3: Create Email Template

1. Go to **Email Templates**
2. Click **Create New Template**
3. Set up the template:

   **To Email:** Your email (the one receiving messages)

   **Subject:** `{{subject}}` (use the variable)

   **Content (Body):**
   ```
   New message from {{from_name}}
   Email: {{from_email}}

   Subject: {{subject}}

   Message:
   {{message}}
   ```

4. Copy the **Template ID** (e.g. `template_xyz789`)
5. Save

---

## Step 4: Get Public Key

1. Go to **Account** → **General**
2. Find **Public Key**
3. Copy it (e.g. `AbCdEfGh123456`)

---

## Step 5: Add to Your Project

Create `.env.local` in the project root (copy from `.env.example`):

```
NEXT_PUBLIC_EMAILJS_SERVICE_ID=service_abc123
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=template_xyz789
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=AbCdEfGh123456
```

**Important:** Use your actual IDs. The `NEXT_PUBLIC_` prefix is required for client-side use.

---

## Step 6: For Vercel Deployment

1. In Vercel → Your Project → **Settings** → **Environment Variables**
2. Add each variable:
   - `NEXT_PUBLIC_EMAILJS_SERVICE_ID`
   - `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`
   - `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`
3. Redeploy the project

---

## Troubleshooting

**"Failed to send"**
- Verify all three env variables are set
- Check the template variables match: `from_name`, `from_email`, `subject`, `message`
- Check EmailJS dashboard for error logs

**Emails not received**
- Check spam folder
- Verify "To Email" in template is correct
- Ensure Gmail service is connected

**CORS / Blocked**
- EmailJS handles CORS. Ensure you're not blocking their domain.
- Check browser console for specific errors.

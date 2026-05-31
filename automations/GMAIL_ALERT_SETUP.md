# Gmail Job Alert Setup Guide
From zero to running in ~15 minutes.

---

## Step 1 — Create your Telegram bot (3 minutes)

1. Open Telegram → search **@BotFather**
2. Send `/newbot`
3. Name it: `Valenza Assistant`
4. Username: `valenza_fazal_bot` (or anything ending in _bot)
5. BotFather gives you a **token** like: `7123456789:AAFxxx...` — save this

6. Now get your Chat ID:
   - Search **@userinfobot** on Telegram
   - Send it any message
   - It replies with your **Chat ID** (a number like `912345678`) — save this

---

## Step 2 — Set up n8n (if not already running)

**Easiest: n8n Cloud (free trial)**
1. Go to app.n8n.cloud → sign up
2. Create a new workflow

**Or self-host locally:**
```
npx n8n
```
Opens at http://localhost:5678

---

## Step 3 — Add credentials in n8n

### Gmail OAuth2
1. n8n → Settings → Credentials → New → Gmail OAuth2
2. Follow Google OAuth2 setup:
   - Go to console.cloud.google.com
   - Create project → Enable Gmail API
   - OAuth consent screen → External → add your email
   - Credentials → Create OAuth 2.0 Client ID → Web Application
   - Redirect URI: your n8n URL + `/rest/oauth2-credential/callback`
   - Copy Client ID + Secret into n8n
3. Click Connect → authorize with gdfazal.aries@gmail.com

### Telegram Bot
1. n8n → Settings → Credentials → New → Telegram API
2. Paste your bot token from Step 1

---

## Step 4 — Set environment variables in n8n

In n8n Settings → Environment Variables, add:
```
GEMINI_API_KEY = (paste your Gemini API key from aistudio.google.com)
TELEGRAM_CHAT_ID = (your chat ID from Step 1)
```

---

## Step 5 — Import and activate the workflow

1. In n8n → click **+** → **Import from file**
2. Select `gmail-job-alert-workflow.json`
3. Assign credentials:
   - "Fetch Job Emails from Gmail" → select your Gmail credential
   - "Mark Emails as Read" → same Gmail credential
   - "Send to Telegram" → select your Telegram credential
4. Click **Activate** (toggle top right)

---

## What happens now

Every hour, the workflow:
1. Checks your Gmail for unread emails with keywords: interview, offer, application, hiring, opportunity, position, recruit, job, CTC, salary, joining, HR, shortlisted, selected, rejected
2. If any found → sends them to Gemini 2.5 Flash for summarization
3. Sends you a Telegram message like:

```
📬 Job Email Summary — 01 Jun, 03:00 PM

📋 3 job-related emails found:

1. ✅ Interview invite from Infosys HR — Python Dev role, 
   interview on 5th June at 11 AM

2. 📩 Application update from Zoho — Application under review

3. 🔴 Urgent: Offer letter from startup XYZ — 
   needs response by tomorrow

👉 Recommendation: Reply to Infosys to confirm the interview first.

— Valenza Auto-Assistant
```

4. Marks those emails as read so you don't get duplicate alerts

---

## Customize job keywords

To add more keywords, edit the Gmail node's filter query:
```
subject:internship OR subject:placement OR subject:freelance OR subject:contract
```

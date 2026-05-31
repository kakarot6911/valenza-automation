# n8n Auto-Poster Setup Guide
Get the workflow running in ~1 hour.

---

## Step 1 — Create the Google Sheet (content calendar)

Create a new Google Sheet with these exact column headers in Row 1:

| PostID | Platform | ScheduledDate | Content | ImageURL | Status | PostedAt |
|--------|----------|---------------|---------|----------|--------|----------|

- **PostID** — LI-01, IG-01, TW-01, etc.
- **Platform** — LinkedIn / Twitter / Instagram
- **ScheduledDate** — YYYY-MM-DD format (e.g. 2026-06-01)
- **Content** — The full post text (from 30_POSTS.md)
- **ImageURL** — Public image URL (for Instagram only, leave blank for text posts)
- **Status** — Set to "READY" for posts ready to go
- **PostedAt** — Leave blank, workflow fills this in

Copy the 30 posts from `30_POSTS.md` into the sheet following the calendar in `CONTENT_CALENDAR.md`.

---

## Step 2 — Set up credentials in n8n

In your n8n instance, add these credentials:

### Google Sheets
1. n8n → Credentials → New → Google Sheets OAuth2
2. Connect your Google account
3. Name it "Google Sheets"

### LinkedIn
1. Go to LinkedIn Developer Portal → Create App
2. Add "Share on LinkedIn" product
3. n8n → Credentials → New → LinkedIn OAuth2
4. Client ID + Secret from LinkedIn developer portal
5. Redirect URI: your n8n URL + /rest/oauth2-credential/callback

### Twitter / X
1. Go to developer.twitter.com → Create Project + App
2. Enable OAuth 2.0, set permissions to "Read and Write"
3. n8n → Credentials → New → Twitter OAuth2
4. Client ID + Secret from Twitter developer portal
> Note: Twitter API requires Basic tier ($100/month) for write access.
> Alternative: Use Buffer (free tier) instead — see below.

### Instagram (via Facebook Graph API)
1. Go to developers.facebook.com → Create App
2. Add Instagram Graph API product
3. Connect your Instagram Business account
4. Generate a long-lived access token
5. Replace YOUR_IG_USER_ID and YOUR_INSTAGRAM_ACCESS_TOKEN in the workflow

---

## Step 3 — Import the workflow

1. Open your n8n instance
2. Click "+" → Import from file
3. Select `n8n-autoposter-workflow.json`
4. Update the Google Sheet ID in both Google Sheets nodes
5. Assign the credentials you created in Step 2
6. Activate the workflow

---

## Alternative: Use Buffer (Easier, Free)

If setting up individual platform APIs is too complex, use Buffer:

1. Sign up at buffer.com (free — 3 channels, 10 scheduled posts)
2. Connect LinkedIn, Twitter, Instagram
3. Replace the LinkedIn/Twitter/Instagram nodes in n8n with:
   - HTTP Request node → POST to Buffer API
   - Buffer API docs: buffer.com/developers/api

Buffer n8n node (simple version):
```
Method: POST
URL: https://api.bufferapp.com/1/updates/create.json
Body:
  text: {{ $json.Content }}
  profile_ids[]: YOUR_BUFFER_PROFILE_ID
  scheduled_at: {{ $json.ScheduledDate }}T09:00:00+05:30
  access_token: YOUR_BUFFER_ACCESS_TOKEN
```

---

## Optional: Telegram notifications

1. Create a Telegram bot via @BotFather
2. Get your bot token and chat ID
3. Add these to n8n environment variables:
   - TELEGRAM_BOT_TOKEN
   - TELEGRAM_CHAT_ID

You'll get a Telegram message every time a post goes live.

---

## Maintenance

- Every Sunday: fill in next week's posts in the Google Sheet, set Status = "READY"
- The workflow runs at 9 AM IST every day and posts whatever is scheduled for that date
- After posting, Status auto-updates to "POSTED" so nothing gets double-posted

// Fazal Ahmad — Automated Job Application Email Sender
// Run: node send-emails.js
// Requires: npm install nodemailer
// Setup: Add your Gmail App Password below
// Get app password: myaccount.google.com > Security > 2-Step Verification > App Passwords

const nodemailer = require('nodemailer');
const fs = require('fs');
const path = require('path');

// ─── CONFIG ──────────────────────────────────────────────────────────────────
const GMAIL = 'gdfazal.aries@gmail.com';
const APP_PASSWORD = 'PASTE_YOUR_GMAIL_APP_PASSWORD_HERE'; // 16 chars, e.g. "abcd efgh ijkl mnop"
const RESUME_PATH = path.join(__dirname, 'resume.pdf'); // Print resume.html to PDF first
// ─────────────────────────────────────────────────────────────────────────────

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: { user: GMAIL, pass: APP_PASSWORD.replace(/\s/g, '') },
});

const emails = [
  {
    to: 'info@payatu.com',
    subject: 'Cybersecurity Intern Application — Symbiosis University, Pune | Phishing Simulation + Secure App Dev',
    company: 'Payatu Technologies',
    role: 'Cybersecurity Intern',
    body: `Hi Payatu Team,

I'm Fazal Ahmad, a third-year B.Tech Computer Science (Cybersecurity) student at Symbiosis University, Pune — and I'd love to intern at Payatu.

Here's why I think there's a strong fit:

At my last internship (Fusion Fly Pvt. Ltd., Mumbai), I built PhishTrip — an integrated platform combining AI-powered travel planning with a live phishing simulation system designed to train corporate staff to detect social engineering attacks. I handled the full stack: secure Flask backend, Streamlit dashboard, input validation, and LLM-powered content generation.

Beyond internships, I run Valenza — an AI automation consultancy where I've delivered 50+ workflows and 12+ client projects. This means I understand how attackers think about systems AND how businesses actually operate — which makes me useful in security work that goes beyond lab exercises.

My relevant skills for Payatu:
• Phishing simulation design and deployment (real corporate environment)
• Secure API routing, input validation, application security architecture
• Python, Flask, REST APIs, Linux systems
• Certified: Ethical Hacking Essentials — EC-Council

I'd genuinely love to work on real security assessments and learn from Payatu's team. I'm available for a call any time this week.

Resume attached. Thank you for reading.

Fazal Ahmad
+91 74638 99559 | gdfazal.aries@gmail.com
github.com/kakarot6911 | valenza-website.vercel.app`,
  },

  {
    to: 'careers@cloudsek.com',
    subject: 'Internship Application — Cyber Threat Intelligence / SDE Intern | B.Tech Cybersecurity, Symbiosis',
    company: 'CloudSEK',
    role: 'CTI / SDE Intern',
    body: `Hi CloudSEK Hiring Team,

I'm applying for an internship at CloudSEK — specifically the Cyber Threat Intelligence or SDE Intern role.

My background makes me genuinely useful here, not just academically eligible:

I'm a third-year B.Tech Cybersecurity student at Symbiosis University, Pune with two prior internships and an active business. At Fusion Fly (Mumbai), I built a phishing simulation system and an LLM-powered application with secure API routing. I also run Valenza, an AI automation consultancy, where I've built 50+ production-grade workflows for clients across India — which means I'm comfortable working with APIs, webhooks, data pipelines, and real business environments.

What I'd bring to CloudSEK's CTI work:
• Comfort with OSINT principles and security research mindset
• Python development (data cleaning, APIs, automation, ML pipelines)
• LLM/AI integration experience — relevant for AI-based threat detection
• Attention to how real attackers approach real systems, not just CVEs

I've reviewed CloudSEK's EWYL program and your work in external threat intelligence — it's exactly the kind of applied security work I want to be doing.

I'm based in Pune, available to work remotely or in-office, and can start immediately.

Resume attached. Looking forward to hearing from you.

Fazal Ahmad
+91 74638 99559 | gdfazal.aries@gmail.com
github.com/kakarot6911`,
  },

  {
    to: 'careers@aiindia.ai',
    subject: 'n8n Automation Intern Application — Founder with 50+ Live Workflows | Pune',
    company: 'AI India Innovations',
    role: 'n8n Automation Intern',
    body: `Hi AI India Innovations Team,

I'm applying for your n8n Automation Intern position in Pune.

I'll get straight to the point: I don't just know n8n — I've built a consultancy around it. Valenza is my AI automation business where I've delivered 50+ n8n workflows to 12+ clients across education, healthcare, and real estate in India. These aren't demo projects — they're production systems handling real leads, payments, and operations daily.

What I've built with n8n:
• Lead capture → CRM → WhatsApp auto-response (60 seconds, zero manual)
• Payment → Zoho Books invoice → student WhatsApp receipt → ledger (0 human steps)
• Multi-platform lead routing with round-robin agent assignment
• Monday morning KPI PDF reports auto-emailed to management
• Appointment reminder bots (reduced clinic no-shows from 30% to 8%)

Beyond n8n, I'm a B.Tech Cybersecurity student at Symbiosis University, Pune with internships at Fusion Fly (AI + phishing simulation) and Missalah (full-stack development + AI/ML integration).

I'd love to contribute to your client projects while learning from your team. I'm available to start immediately and can work from your Pune office or remotely.

Resume attached.

Fazal Ahmad
+91 74638 99559 | gdfazal.aries@gmail.com
valenza-website.vercel.app | github.com/kakarot6911`,
  },

  {
    to: 'jobs@n8n.io',
    subject: 'Open Application — n8n Power User & Automation Consultant | India',
    company: 'n8n',
    role: 'Open Role',
    body: `Hi n8n Team,

I'm Fazal Ahmad — a Cybersecurity undergraduate and founder of Valenza, an AI automation consultancy in India built entirely on n8n.

I'm reaching out because n8n is genuinely at the centre of my work, and I'd love to be part of the team that builds it.

My relationship with n8n:
• Built and maintain 50+ production workflows for 12+ clients across India
• Use n8n daily for lead management, CRM sync, WhatsApp automation, payment pipelines, and automated reporting
• Have hit real edge cases, debugged complex workflow failures, and worked around platform limitations — I understand what real users struggle with
• Recently built an AI chat assistant using n8n's HTTP Request node + Gemini API integration for a client-facing product

I'm a B.Tech Cybersecurity student (Symbiosis University, Pune) — so I also bring a security perspective to automation work, which matters as n8n grows in enterprise use.

I'd be excited to contribute to engineering, developer relations, customer success, or partnerships — especially around n8n's India and Asia-Pacific growth. I understand the Indian SME market deeply (it's who I build for).

Resume and portfolio attached. I'd welcome a conversation whenever it suits your team.

Fazal Ahmad
gdfazal.aries@gmail.com | +91 74638 99559
valenza-website.vercel.app`,
  },
];

async function sendAll() {
  console.log('\n🚀 Valenza Job Application Sender');
  console.log('━'.repeat(50));

  if (!fs.existsSync(RESUME_PATH)) {
    console.error('\n❌ resume.pdf not found.');
    console.error('   → Open resume.html in Chrome → Cmd+P → Save as PDF → save as resume.pdf in this folder\n');
    process.exit(1);
  }

  if (APP_PASSWORD === 'PASTE_YOUR_GMAIL_APP_PASSWORD_HERE') {
    console.error('\n❌ Add your Gmail App Password to this file first.');
    console.error('   → myaccount.google.com → Security → 2-Step Verification → App Passwords\n');
    process.exit(1);
  }

  const attachment = {
    filename: 'Fazal_Ahmad_Resume.pdf',
    path: RESUME_PATH,
    contentType: 'application/pdf',
  };

  let sent = 0;
  for (const email of emails) {
    try {
      process.stdout.write(`Sending to ${email.company} (${email.to})...`);
      await transporter.sendMail({
        from: `"Fazal Ahmad" <${GMAIL}>`,
        to: email.to,
        subject: email.subject,
        text: email.body,
        attachments: [attachment],
      });
      console.log(' ✅ Sent');
      sent++;
      await new Promise(r => setTimeout(r, 3000)); // 3s delay between sends
    } catch (err) {
      console.log(` ❌ Failed: ${err.message}`);
    }
  }

  console.log('\n━'.repeat(50));
  console.log(`✅ Done. ${sent}/${emails.length} emails sent from ${GMAIL}`);
  console.log('Check your Gmail Sent folder to confirm.\n');
}

sendAll();

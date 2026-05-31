import { Resend } from "resend";

const SUPABASE_URL = "https://psxmhkzlpbnlwsuanfpq.supabase.co";
const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBzeG1oa3pscGJubHdzdWFuZnBxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk5MDU1NDUsImV4cCI6MjA5NTQ4MTU0NX0.BmIATdIMBneIbweFI6KIYqBkOBcHHPNm3OAFxFfE8Fk";

export async function POST(req: Request) {
  const body = await req.json();
  const { name, email, phone, business, message } = body;

  if (!name || !email || !message) {
    return Response.json({ error: "Missing required fields" }, { status: 400 });
  }

  // Save to Supabase
  const res = await fetch(`${SUPABASE_URL}/rest/v1/leads`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      Prefer: "return=minimal",
    },
    body: JSON.stringify({ name, email, phone, business, message, source: "website" }),
  });

  if (!res.ok) {
    return Response.json({ error: "Failed to save lead" }, { status: 500 });
  }

  // Send email notification if Resend is configured
  if (process.env.RESEND_API_KEY) {
    try {
      const resend = new Resend(process.env.RESEND_API_KEY);
      await resend.emails.send({
        from: "Valenza Website <onboarding@resend.dev>",
        to: "gdfazal.aries@gmail.com",
        subject: `🔥 New lead: ${name} (${business || "no biz name"})`,
        html: `
          <h2>New contact form submission</h2>
          <table cellpadding="8" style="border-collapse:collapse;width:100%">
            <tr><td><strong>Name</strong></td><td>${name}</td></tr>
            <tr><td><strong>Email</strong></td><td><a href="mailto:${email}">${email}</a></td></tr>
            <tr><td><strong>Phone</strong></td><td><a href="https://wa.me/91${phone?.replace(/\D/g, '')}">${phone || '—'}</a></td></tr>
            <tr><td><strong>Business</strong></td><td>${business || '—'}</td></tr>
            <tr><td><strong>Message</strong></td><td>${message}</td></tr>
          </table>
          <p style="margin-top:20px">
            <a href="https://wa.me/91${phone?.replace(/\D/g, '')}?text=Hi ${encodeURIComponent(name)}, thanks for reaching out to Valenza!"
               style="background:#25D366;color:white;padding:10px 20px;text-decoration:none;border-radius:4px">
              Reply on WhatsApp
            </a>
          </p>
        `,
      });
    } catch {
      // Email failed — lead is still saved, don't block the response
    }
  }

  return Response.json({ success: true });
}

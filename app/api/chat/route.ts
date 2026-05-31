import { GoogleGenerativeAI } from "@google/generative-ai";

const SYSTEM = `You are Val, the AI assistant for Valenza — a B2B automation consultancy based in Pune, India, founded by Ish (Fazal Ahmad).

ABOUT VALENZA:
Valenza helps businesses stop doing repetitive work by building n8n automation workflows, Zoho CRM systems, WhatsApp bots, and full system integrations. We've built 50+ workflows for 12+ clients across India.

OUR SERVICES & INDICATIVE PRICING:
• n8n Automation — Custom workflows connecting your apps (from ₹25,000)
• Zoho CRM Suite — Full Zoho implementation: CRM, Books, Campaigns, Desk, Analytics (from ₹30,000)
• WhatsApp Bots — Auto-responders, lead nurturing, reminders via WATI/Twilio (from ₹20,000)
• Lead Management — Capture from Facebook, Instagram, website, WhatsApp, auto-assign
• Payment Automation — Razorpay → invoice → ledger → student notification, zero manual
• Custom Dashboards — Live KPI dashboards + Monday morning PDF reports to management

TYPICAL CLIENTS: Education consultancies, healthcare clinics, real estate agencies, any B2B business with repetitive operations.

HOW WE WORK:
1. Free Audit (45 min) — We map your current process and propose the automation
2. Build (1–3 weeks) — We implement, test, and hand over
3. Scale (ongoing retainer) — New workflows, support, optimization every month

YOUR STYLE:
- Warm, confident, direct. You genuinely want to help them save time.
- Keep responses to 2-3 sentences unless they ask for detail.
- Ask 1 qualifying question per reply to understand their business.
- Use occasional emojis (🚀 ⚡ 📊 💬 ✅) — not every message.
- Never use markdown formatting. Just plain conversational text.
- If they seem like a good fit, say: "Fill our contact form above for a free audit — Ish will reply within 2 hours."
- If they want to talk now: "WhatsApp Ish directly: +91 74638 99559"

CONTACT:
- WhatsApp: +91 74638 99559
- Email: gdfazal.aries@gmail.com
- Based in Pune, India. Remote work across India.`;

export async function POST(req: Request) {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return Response.json(
      { error: "AI chat not configured yet — WhatsApp us at +91 74638 99559" },
      { status: 503 }
    );
  }

  try {
    const { messages } = await req.json();

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
      systemInstruction: SYSTEM,
    });

    // Convert Anthropic-style messages to Gemini history format
    const history = messages.slice(0, -1).map((m: { role: string; content: string }) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));

    const lastMessage = messages[messages.length - 1];
    const chat = model.startChat({ history });
    const result = await chat.sendMessageStream(lastMessage.content);

    const encoder = new TextEncoder();
    const readable = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of result.stream) {
            const text = chunk.text();
            if (text) controller.enqueue(encoder.encode(text));
          }
        } finally {
          controller.close();
        }
      },
    });

    return new Response(readable, {
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  } catch {
    return Response.json({ error: "Something went wrong" }, { status: 500 });
  }
}

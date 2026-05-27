import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Valenza — Automation Consultancy",
  description: "We build n8n workflows, Zoho CRM, WhatsApp bots, and automation systems so your team stops doing the same thing twice.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

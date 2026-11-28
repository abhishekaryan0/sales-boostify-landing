import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SalesBoostify | One Platform. Every Lead. More Sales.",
  description:
    "SalesBoostify brings CRM, omnichannel customer communication, bulk SMS, sales automation, AI calling, call center operations, AI QA, and workforce management together in one unified business platform.",
  keywords: [
    "SalesBoostify",
    "SaaS CRM",
    "Sales Automation",
    "AI Calling",
    "Bulk SMS",
    "Omnichannel Inbox",
    "Predictive Dialer",
    "Workforce Management",
    "AI Quality Assurance",
  ],
  openGraph: {
    title: "SalesBoostify | Turn Every Lead Into a Sales Opportunity",
    description:
      "One platform for sales, customer engagement, AI calling, call center operations, and team performance.",
    type: "website",
    siteName: "SalesBoostify",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${jetbrains.variable} antialiased`}
    >
      <body className="min-h-screen bg-[var(--sb-surface)] text-[var(--sb-text-primary)] selection:bg-electric-100 selection:text-navy-900">
        {children}
      </body>
    </html>
  );
}

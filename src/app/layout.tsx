import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import MotionProvider from "@/components/MotionProvider";
import CursorSpotlight from "@/components/ui/CursorSpotlight";
import "./globals.css";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

// Space Grotesk is the display face — a geometric grotesk with technical
// character for headings on the dark "Signal" theme. Body copy stays Inter.
const spaceGrotesk = Space_Grotesk({
  variable: "--font-display-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const POSITIONING =
  "Rushikesh Hulage — software engineer with 3+ years in customer identity and access management at Telstra (Java, Spring Boot, OAuth 2.0, OpenID Connect, PingFederate) who also builds and runs agentic AI systems in Python: a live RAG platform and a published MCP server.";

export const metadata: Metadata = {
  title: "Rushikesh Hulage — Software Engineer, Customer Identity & Agentic AI",
  description: POSITIONING,
  keywords: [
    "Rushikesh Hulage",
    "Software Engineer",
    "Identity & Access Management",
    "OAuth2",
    "OpenID Connect",
    "Backend Engineer",
    "AWS",
    "Agentic AI",
    "PingFederate",
    "Java",
    "Spring Boot",
    "RAG",
    "Portfolio",
  ],
  authors: [{ name: "Rushikesh Hulage" }],
  openGraph: {
    title: "Rushikesh Hulage — Software Engineer, Customer Identity & Agentic AI",
    description: POSITIONING,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rushikesh Hulage — Software Engineer, Customer Identity & Agentic AI",
    description: POSITIONING,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} antialiased`}
      >
        <CursorSpotlight />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}

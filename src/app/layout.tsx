import type { Metadata } from "next";
import "./globals.css";
import { ReducedMotionProvider } from "@/components/providers/ReducedMotionProvider";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";

export const metadata: Metadata = {
  title: "Vijay Kovvali — Developer & Designer",
  description:
    "Vijay Kovvali builds systems that read, retrieve, and respond. Explore his work in document intelligence, interface design, and real-time multiplayer systems.",
  keywords: [
    "Vijay Kovvali",
    "portfolio",
    "developer",
    "MarkPDF",
    "document intelligence",
    "RAG",
    "React",
    "Next.js",
  ],
  authors: [{ name: "Vijay Kovvali" }],
  openGraph: {
    title: "Vijay Kovvali — Developer & Designer",
    description:
      "Systems that read, retrieve, and respond. Document intelligence, interface design, real-time multiplayer.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Google Fonts loaded via CDN — next/font/google fails when
            fonts.googleapis.com is unreachable at build time */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,100..900;1,9..144,100..900&family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-ink text-paper font-body antialiased">
        <ReducedMotionProvider>
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
        </ReducedMotionProvider>
      </body>
    </html>
  );
}

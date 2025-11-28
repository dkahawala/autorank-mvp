import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AutoRank - AI Visibility for E-commerce",
  description: "See how your products rank in AI recommendations. Get automated optimization for ChatGPT, Perplexity, and Google AI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}


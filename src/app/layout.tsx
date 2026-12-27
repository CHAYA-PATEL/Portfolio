import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chhaya's Profile",
  description:
    "Portfolio of Chhaya Patel — Software Developer in Mumbai exploring LLM and Generative AI applications.",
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

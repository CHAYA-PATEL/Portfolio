import type { Metadata } from "next";
import { PROFILE } from "@/data/resume";
import "./globals.css";

export const metadata: Metadata = {
  title: `${PROFILE.name} | Software Developer`,
  description: PROFILE.summary,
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

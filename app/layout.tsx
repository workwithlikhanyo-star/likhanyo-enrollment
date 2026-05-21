import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Likhanyo — Enrollment Portal",
  description: "Enroll in Likhanyo's world-class programs. Start your journey today.",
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

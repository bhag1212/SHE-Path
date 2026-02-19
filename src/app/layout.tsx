import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Safety Radius | Job search within your reach",
  description:
    "Find jobs that fit your safety radius and working hours. Employment that respects your mobility and time.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased bg-stone-50 text-stone-900">
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "In-Ya-House Solutions | In-Home Tech Support",
  description:
    "Local in-home technology support for computers, Wi-Fi, routers, smart-home devices, printers, backups, and basic cybersecurity. Free estimates available.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}

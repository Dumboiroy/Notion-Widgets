import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Week Number Widget",
  description: "Display current week number from Notion",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

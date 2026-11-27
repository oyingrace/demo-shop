import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cora Demo Shop",
  description: "A demo storefront powered by Cora virtual cards",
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


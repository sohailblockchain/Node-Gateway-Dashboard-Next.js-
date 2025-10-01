import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Node Gateway Dashboard",
  description: "Proxy UI for Ethereum & TRON nodes",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

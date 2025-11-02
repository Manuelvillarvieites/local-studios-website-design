import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Local Studios | Swiss Web & IT Solutions for SMEs",
  description: "Professional websites and IT solutions for small and medium-sized Swiss companies. Quality Swiss development with personal service and local expertise.",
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

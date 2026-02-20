import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "JINX - Premium Clothing Brand",
  description: "Discover premium quality clothing at JINX. T-shirts, Hoodies, Pyjamas, Shorts, and Track Pants.",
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

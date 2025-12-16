import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ZipZip Admin Panel",
  description: "Admin panel for managing ZipZip Artisan Pickles website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
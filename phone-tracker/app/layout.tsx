import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Phone Tracker - Lacak Nomor Telepon",
  description: "Aplikasi untuk melacak dan mengelola nomor telepon yang tersimpan",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}

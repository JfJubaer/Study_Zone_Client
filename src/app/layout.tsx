import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Study Zone",
  description:
    "Study Zone is a platform that helps students manage their study schedules and resources effectively.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar />
        <main className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100">
          {children}
        </main>
      </body>
    </html>
  );
}

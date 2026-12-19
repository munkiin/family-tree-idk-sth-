import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { FamilyCodeProvider } from "./context/FamilyCodeContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ургийн Мод",
  description: "Гэр бүлийн ургийн бичиг",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-800 antialiased">
        <FamilyCodeProvider>{children}</FamilyCodeProvider>
      </body>
    </html>
  );
}

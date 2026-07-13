import type { Metadata } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import { Nav } from "@/components/shared/Nav";
import { Footer } from "@/components/shared/Footer";
import { AnimatedBackground } from "@/components/shared/AnimatedBackground";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Unbored — AI Experience Designer",
  description:
    "Curated evenings for when you're bored or overwhelmed. Get a complete experience — movie, playlist, food, activity, and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${fraunces.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased">
        <AnimatedBackground />
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

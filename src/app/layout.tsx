import type { Metadata } from "next";
import { Inter, Dancing_Script } from "next/font/google";
import "./globals.css";
import { FloatingOrb } from "@/components/common/FloatingOrb";
import { AudioToggle } from "@/components/common/AudioToggle";
import { ThemeBackground } from "@/components/common/ThemeBackground";
import { ScrollVines } from "@/components/common/ScrollVines";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const dancingScript = Dancing_Script({
  variable: "--font-dancing",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Happy Birthday My Love 💜",
  description: "A magical journey created just for you.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${dancingScript.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-purple-950 text-purple-50 overflow-x-hidden selection:bg-purple-500/30 w-full relative">
        {/* Global UI Overlays */}
        <ThemeBackground />
        <ScrollVines />
        <FloatingOrb />
        <AudioToggle />
        
        {/* Main Content */}
        <main className="relative z-10 flex-grow w-full flex flex-col">
          {children}
        </main>
      </body>
    </html>
  );
}

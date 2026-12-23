import type { Metadata } from "next";
import { Inter, Geist } from "next/font/google";
import "./globals.css";
import Background from "./components/Background";
import { cn } from "@/lib/utils";
import PageLoader from "./components/PageLoader";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)}>
      <body className={inter.className}>
        <PageLoader />
        <Background />
        {children}
      </body>
    </html>
  );
}

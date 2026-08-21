import type { Metadata } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollProgress from "@/components/ScrollProgress";
import CustomCursor from "@/components/CustomCursor";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ahmed Shahbaz — Software Engineer, Web Developer & Data Analyst",
  description:
    "Portfolio of Ahmed Shahbaz. Software Engineer specializing in scalable web applications, React dashboards, backend APIs (Flask, FastAPI), and data analytics.",
  keywords: [
    "Ahmed Shahbaz",
    "Software Engineer",
    "Web Developer",
    "Data Analyst",
    "React",
    "Python",
    "Flask",
    "FastAPI",
    "Portfolio",
  ],
  authors: [{ name: "Ahmed Shahbaz" }],
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="bg-paper text-ink font-sans antialiased min-h-screen selection:bg-teal selection:text-paper">
        <SmoothScroll>
          <ScrollProgress />
          <CustomCursor />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}

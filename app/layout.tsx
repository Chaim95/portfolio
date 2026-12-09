import type { Metadata, Viewport } from "next";
import { Recursive } from "next/font/google";
import "./globals.css";

// One variable family with a MONO axis: proportional for people, monospace for machine values.
const recursive = Recursive({
  subsets: ["latin"],
  axes: ["MONO", "CASL"],
  variable: "--font-recursive",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Chaim Ashkenazi – Software Engineer",
  description:
    "Software engineer building real-time C++ services that stay fast and reliable under load.",
};

export const viewport: Viewport = {
  themeColor: "#14181d",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={recursive.variable}>
      <body className="bg-ground text-ink font-sans">{children}</body>
    </html>
  );
}

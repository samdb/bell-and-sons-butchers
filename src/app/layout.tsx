import type { Metadata } from "next";
import { Karla, Lora } from "next/font/google";
import "./globals.css";

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const karla = Karla({
  variable: "--font-karla",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bell & Sons Butchers | Bermondsey and Hextable",
  description:
    "A modern butchers with classic values. Family-run at The Blue in Bermondsey since 2013, with a second shop opening soon in Hextable.",
  // The GitHub Pages copy is a private preview: keep it out of search engines.
  robots:
    process.env.GITHUB_PAGES === "true" ? { index: false, follow: false } : undefined,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-GB"
      className={`${lora.variable} ${karla.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">{children}</body>
    </html>
  );
}

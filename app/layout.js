import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers/Providers";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "Pathly",
  description: "Find your path. Build your career.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="pathly" className={`${inter.variable} ${manrope.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-base-100 text-base-content">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
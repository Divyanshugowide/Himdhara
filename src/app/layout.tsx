import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans-var",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-serif-var",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "HimDhara — Pure Himalayan Spring Water",
  description:
    "Saved by Himalaya, preserved by us. Authentic Himalayan spring water sourced from the untouched springs of Uttarakhand.",
  keywords: [
    "Himalayan water",
    "pure spring water",
    "HimDhara",
    "Uttarakhand spring water",
    "Saved by Himalaya",
  ],
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    apple: [
      { url: '/apple-touch-icon.svg', type: 'image/svg+xml' },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${playfair.variable} antialiased font-sans`}
        suppressHydrationWarning
      >
        <Navbar />
        <main className="relative">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

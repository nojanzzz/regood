import { Inter } from "next/font/google";
import { AuthProvider } from "@/context/AuthProvider";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "ReGoods — Premium Preloved Marketplace",
  description:
    "Buy and sell quality preloved items on ReGoods. Give your unused goods a second life and discover amazing deals on pre-owned products.",
  keywords: "preloved, secondhand, marketplace, sustainable, reuse, sell, buy",
  openGraph: {
    title: "ReGoods — Premium Preloved Marketplace",
    description:
      "Give your unused goods a second life. Discover amazing deals on quality pre-owned products.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}

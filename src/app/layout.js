import SmoothScroll from "@/components/SmoothScroll.jsx";
import "./globals.css";
import "lenis/dist/lenis.css";
import { Inter, JetBrains_Mono } from "next/font/google";
import Navbar from "@/components/Navbar.jsx";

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

export const metadata = {
  title: "Portfolio",
  description: "My Portfolio Project",
};

export default function RootLayout({ children }) {
  return (
    <html 
      lang="en" 
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased bg-white`}
    >
      <body className="min-h-full flex flex-col font-sans bg-white text-[#0a0a0a]">
        <Navbar />
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}

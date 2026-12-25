import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Courier_Prime } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { SideRail } from "@/components/SideRail";
import { ClientChatBot } from "@/components/ClientChatBot";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  fallback: ["system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
  fallback: ["ui-monospace", "SFMono-Regular", "Menlo", "Monaco", "monospace"],
});

const courierPrime = Courier_Prime({
  subsets: ["latin"],
  variable: "--font-typewriter",
  weight: ["400", "700"],
  display: "swap",
  fallback: ["Courier New", "monospace"],
});

export const metadata: Metadata = {
  title: "Tharun S — Data Engineering Intern @ Aptean & GenAI Specialist",
  description:
    "Portfolio of Tharun S - Data Engineering Intern at Aptean (TLX) & B.Tech AI & Data Science (CGPA 8.95). Specialized in enterprise T-SQL synchronization, Model Context Protocol (MCP) AI agents, Microsoft Fabric, and high-performance database architectures.",
  keywords: [
    "Tharun S",
    "Data Engineer",
    "Aptean",
    "TLX",
    "GenAI",
    "Model Context Protocol",
    "MCP",
    "SQL Server",
    "T-SQL",
    "Microsoft Fabric",
    "Java",
    "NPTEL Top 1%",
    "Bannari Amman Institute of Technology",
  ],
  authors: [{ name: "Tharun S" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${inter.variable} ${jetbrainsMono.variable} ${courierPrime.variable}`}
    >
      <body className="font-sans bg-[#f7f5f1] text-[#2f355c] antialiased overflow-x-hidden min-h-screen relative">
        <SideRail />
        <div className="relative flex flex-col min-h-screen">
          <Navbar />
          <div className="flex-grow">{children}</div>
        </div>
        <ClientChatBot />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "ClearCraft — Thoughtful Design. Intelligent Systems.",
  description:
    "We build clean, modern websites and intelligent business systems that help growing companies look sharper and operate smarter.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${plusJakartaSans.variable} ${spaceGrotesk.variable}`}>
      <body className="antialiased selection:bg-indigo-500 selection:text-white min-h-screen">
        {/* UnicornStudio animated background */}
        <div
          className="aura-background-component top-0 w-full h-screen -z-10 absolute"
          style={{
            maskImage:
              "linear-gradient(to bottom, transparent, black 0%, black 80%, transparent)",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent, black 0%, black 80%, transparent)",
          }}
        >
          <div className="aura-background-component top-0 w-full -z-10 absolute h-full">
            <div
              data-us-project="ty3N7ZPaIU7KlWixQFIc"
              className="absolute w-full h-full left-0 top-0 -z-10"
            />
          </div>
        </div>

        {/* Fixed grid overlay */}
        <div className="fixed inset-0 z-0 pointer-events-none flex justify-center w-full h-full select-none">
          <div className="w-full max-w-7xl h-full mx-auto px-6 md:px-8">
            <div className="w-full h-full border-x border-[#E2E6EE]/50 grid grid-cols-4">
              <div className="border-r border-[#E2E6EE]/50 h-full" />
              <div className="border-r border-[#E2E6EE]/50 h-full" />
              <div className="border-r border-[#E2E6EE]/50 h-full" />
              <div className="h-full" />
            </div>
          </div>
        </div>


        {children}

        {/* UnicornStudio loader */}
        <Script
          id="unicorn-studio"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `!function(){if(!window.UnicornStudio){window.UnicornStudio={isInitialized:!1};var i=document.createElement("script");i.src="https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v1.4.29/dist/unicornStudio.umd.js",i.onload=function(){window.UnicornStudio.isInitialized||(UnicornStudio.init(),window.UnicornStudio.isInitialized=!0)},(document.head||document.body).appendChild(i)}}();`,
          }}
        />
      </body>
    </html>
  );
}

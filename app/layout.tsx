import type { Metadata } from "next";
import { Bowlby_One, Caveat_Brush, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";
import { PointerAmbient } from "@/components/PointerAmbient";
import { Reveal } from "@/components/Reveal";

const bowlby = Bowlby_One({ variable: "--font-bowlby", weight: "400", subsets: ["latin"] });
const hanken = Hanken_Grotesk({ variable: "--font-hanken", weight: ["400", "700"], subsets: ["latin"] });
const caveat = Caveat_Brush({ variable: "--font-caveat", weight: "400", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://rahmandhika.com"),
  title: `Rahmandhika · ${site.headline}`,
  description: site.tagline,
  openGraph: { title: `Rahmandhika · ${site.headline}`, description: site.tagline, url: "/", siteName: "Rahmandhika" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${bowlby.variable} ${hanken.variable} ${caveat.variable} antialiased`}>
      <head>
        {/* Set the theme before first paint so dark mode never flashes light. shortcut: reads the system theme once per load, add a matchMedia listener if live following is wanted. */}
        <script dangerouslySetInnerHTML={{ __html: `try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t;if(localStorage.getItem("motion")==="paused")document.documentElement.dataset.motion="paused"}catch(e){}` }} />
      </head>
      <body className="bg-cream text-ink font-body min-h-screen">
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
          <div className="bg-blob bg-blob-a" />
          <div className="bg-floor" />
          <div className="bg-spot" />
          <div className="bg-blob bg-blob-b" />
        </div>
        <PointerAmbient />
        <Reveal />
        {children}
      </body>
    </html>
  );
}

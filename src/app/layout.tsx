import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Schibsted_Grotesk } from "next/font/google";
import { identity } from "@/data/content";
import "lenis/dist/lenis.css";
import "./globals.css";

const display = Schibsted_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const mono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

// Set NEXT_PUBLIC_SITE_URL (e.g. https://yourname.dev) once the domain is live.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
const title = `${identity.name} — ${identity.role}`;
const description = `${identity.intro[0]} ${identity.intro[1]}`;

export const metadata: Metadata = {
  ...(siteUrl && { metadataBase: new URL(siteUrl), alternates: { canonical: "/" } }),
  title,
  description,
  authors: [{ name: identity.name }],
  openGraph: {
    type: "website",
    title,
    description,
    siteName: identity.name,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f1ede3" },
    { media: "(prefers-color-scheme: dark)", color: "#0d2140" },
  ],
};

// Runs before first paint: opt into the hero draft-in only when motion is
// allowed, and fall back to the static drawing if JS never takes over.
const motionGate = `(function(){try{var d=document.documentElement;if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;d.classList.add('motion');setTimeout(function(){if(!d.classList.contains('motion-ready'))d.classList.remove('motion')},2500)}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionGate }} />
      </head>
      <body className="min-h-full">{children}</body>
    </html>
  );
}

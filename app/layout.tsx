import type { Metadata, Viewport } from "next";
import "@fontsource-variable/newsreader/wght.css";
import "@fontsource-variable/newsreader/wght-italic.css";
import "@fontsource-variable/dm-sans/wght.css";
import "@fontsource/dm-mono/400.css";
import "./globals.css";
import { siteUrl } from "@/data/profile";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Angelia Aju Mathai | Research & Engineering", template: "%s | Angelia Aju Mathai" },
  description: "Research and engineering portfolio of Angelia Aju Mathai, Electronics and Communication Engineering undergraduate at NIT Calicut.",
  openGraph: { title: "Angelia Aju Mathai", description: "Research · Engineering · Intelligent Systems", type: "website", siteName: "Angelia Aju Mathai" },
  twitter: { card: "summary", title: "Angelia Aju Mathai", description: "Research · Engineering · Intelligent Systems" }
};
export const viewport: Viewport = { width: "device-width", initialScale: 1 };

const themeScript = `(function(){var d=document.documentElement;try{var ok=["light","dark","slate","sepia","contrast"];var t=localStorage.getItem("theme");if(ok.indexOf(t)<0){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}d.dataset.theme=t}catch(e){d.dataset.theme="light"}d.classList.add("js")})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        {children}
      </body>
    </html>
  );
}

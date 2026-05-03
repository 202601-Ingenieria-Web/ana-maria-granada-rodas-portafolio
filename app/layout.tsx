import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import Script from "next/script";
import { I18nProvider } from "@/components/providers/I18nProvider";
import "./globals.css";

// Fuente principal del sitio.
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Ana María Granada · Ingeniera de Sistemas",
  description:
    "Hoja de vida interactiva de Ana María Granada Rodas, Ingeniera de Sistemas y desarrolladora full-stack.",
};

// Script inline: fija tema e idioma antes del primer paint para evitar flash y mismatch.
const themeInitScript = `(function(){try{var s=localStorage.getItem('theme');var m=window.matchMedia('(prefers-color-scheme: dark)').matches;var t=s||(m?'dark':'light');document.documentElement.dataset.theme=t;}catch(e){}})();`;
const localeInitScript = `(function(){try{var s=localStorage.getItem('locale');if(s!=='es'&&s!=='en'){var n=(navigator.language||'es').toLowerCase();s=n.startsWith('en')?'en':'es';}document.documentElement.lang=s;}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${poppins.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full bg-background font-sans text-foreground">
        <Script
          id="theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: themeInitScript }}
        />
        <Script
          id="locale-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: localeInitScript }}
        />
        <I18nProvider>{children}</I18nProvider>
      </body>
    </html>
  );
}

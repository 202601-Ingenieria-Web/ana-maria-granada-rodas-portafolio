import type { Metadata } from "next";
import { Poppins } from "next/font/google";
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${poppins.variable} h-full antialiased`}>
      <body className="min-h-full bg-background font-sans text-foreground">
        {children}
      </body>
    </html>
  );
}

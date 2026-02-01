import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nesso Digitale Lab | Soluzioni Digitali Su Misura",
  description:
    "Sviluppiamo software su misura e forniamo sviluppatori e DevOps on-demand. Qualità da software house, flessibilità globale per il tuo business.",
  keywords: [
    "sviluppo software",
    "web development",
    "DevOps",
    "team on-demand",
    "digital transformation",
    "Milano",
  ],
  authors: [{ name: "Nesso Digitale" }],
  openGraph: {
    title: "Nesso Digitale Lab | Soluzioni Digitali Su Misura",
    description:
      "Sviluppiamo software su misura e forniamo sviluppatori e DevOps on-demand per rafforzare il tuo team.",
    url: "https://nessodigitale.com",
    siteName: "Nesso Digitale",
    locale: "it_IT",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nesso Digitale Lab | Soluzioni Digitali Su Misura",
    description:
      "Sviluppiamo software su misura e forniamo sviluppatori e DevOps on-demand per rafforzare il tuo team.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

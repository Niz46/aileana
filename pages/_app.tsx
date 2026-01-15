import type { AppProps } from "next/app";
import "../pages/globals.css";
import Header from "@/src/components/ui/Header";
import Preloader from "@/src/components/ui/Preloader";
import useScrollReveal from "@/src/hooks/useScrollReveal";
import { Geist, Geist_Mono } from "next/font/google";
import { useEffect } from "react";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export default function App({ Component, pageProps }: AppProps) {
  useScrollReveal();

  // Optional: if you need any global listeners (e.g., close mobile by Escape), add them here.
  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        // broadcast an event to components (Header listens to this if you'd like)
        window.dispatchEvent(new CustomEvent("global-escape"));
      }
    };
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, []);

  return (
    <div className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <Preloader />
      <Header />
      <main className="pt-20 min-h-screen">
        <Component {...pageProps} />
      </main>
    </div>
  );
}

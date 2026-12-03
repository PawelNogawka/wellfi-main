import { Suspense } from "react";
import { Bricolage_Grotesque, Schibsted_Grotesk } from "next/font/google";
import Footer from "../components/footerElements/Footer";
import Navbar from "@/components/navbarComponents/Navbar";
import '../styles/global.scss';

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
});

const schibsted = Schibsted_Grotesk({
  variable: "--font-schibsted",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "Beauva | Mobilny Salon Masażu",
  description: "Wysokiej klasy mobilne usługi masażu w Twoim domu.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pl" className={`${bricolage.variable} ${schibsted.variable}`}>
      <body>
        <Suspense fallback={null}>
          <Navbar />
        </Suspense>
        
        {children}
        
        <Footer dark />
      </body>
    </html>
  );
}
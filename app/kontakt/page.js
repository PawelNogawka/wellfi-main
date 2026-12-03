import React from "react";
import ContactPage from "@/components/pageComponents/ContactPage";

// 1. Metadane SEO – jasna informacja w opisie o obsłudze po angielsku
export const metadata = {
  title: "Kontakt | Wellfi - Masaż z Dojazdem Podhale i Pieniny",
  description:
    "Skontaktuj się i umów mobilny masaż z dojazdem. Zadzwóń lub napisz.",
  alternates: {
    canonical: "/kontakt",
  },
  openGraph: {
    title: "Kontakt | Wellfi - Masaż z Dojazdem Podhale i Pieniny",
    description:
      "Skontaktuj się z Wellfi i umów mobilny masaż. Mówimy po polsku i po angielsku / We speak English.",
    url: "/kontakt",
    siteName: "Wellfi",
    locale: "pl_PL",
    alternateLocale: ["en_US"],
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const Page = () => {
  // 2. Schema.org – informacja dla Google, że odbierasz zgłoszenia po polsku i angielsku
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HealthAndBeautyBusiness",
    name: "Wellfi",
    url: "https://wellfi.pl",
    telephone: "+48570650222",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+48570650222",
      contactType: "customer service",
      availableLanguage: ["Polish", "English"],
    },
    areaServed: ["Nowy Targ", "Łącko", "Krościenko nad Dunajcem", "Szczawnica", "Podhale", "Pieniny"],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ContactPage />
    </>
  );
};

export default Page;
import React from "react";
import { client } from "@/sanity/lib/client";
import { defineQuery } from "next-sanity";

import CommuteBanner from "@/components/locationComponents/CommuteBanner";
import LocationsSection from "@/components/locationComponents/LocationSection";
import ServicesSection from "@/components/servicesComponents/ServicesSection";
import ValuesSection from "@/components/sharedComponents/ValuesSection";
import BookCta from "@/components/ctaComponents/BookCta";
import FAQ from "@/components/sharedComponents/FAQ";

export const metadata = {
  title: "Dojazd Masażysty | Nowy Targ, Łącko, Krościenko, Szczawnica | Wellfi",
  description:
    "Masaż relaksacyjny z dojazdem do mieszkania, domu, pensjonatu lub domku na wynajem. Nowy Targ, Łącko, Krościenko, Szczawnica i okolice. Sprawdź, czy dojazd obejmuje Twoją miejscowość.",
  alternates: {
    canonical: "/dojazd",
  },
  openGraph: {
    title: "Dojazd Masażysty na Podhalu i w Pieninach",
    description:
      "Nowy Targ, Łącko, Krościenko, Szczawnica i okolice. Masaż relaksacyjny pod wskazanym adresem.",
    url: "/dojazd",
    siteName: "Wellfi",
    locale: "pl_PL",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

// Zapytanie GROQ do pobrania kart usług z Sanity
const SERVICES_QUERY = defineQuery(`*[_type == "servicesCard"]{
  _id,
  title,
  "subtitle": category,
  "imgSrc": image.asset->url,
  "link": "/oferta/" + slug.current
}`);

// Pytania i odpowiedzi na podstronę o dojeździe
const commuteFaqData = [
  {
    question: "Do jakich miejscowości jest dojazd?",
    answer:
      "Nowy Targ, Łącko, Krościenko, Szczawnica i okolice. Możliwość dojazdu, termin i koszt potwierdzam indywidualnie.",
  },
  {
    question: "Mojej miejscowości nie ma na liście. Co robić?",
    answer:
      "Napisz lub zadzwoń i podaj, gdzie jesteś. Warto zapytać, bo często da się dojechać także do miejscowości spoza listy. Sprawdzę trasę i dam znać, czy mogę przyjechać.",
  },
  {
    question: "Gdzie może odbyć się masaż?",
    answer:
      "W mieszkaniu w bloku, w domu, w pensjonacie albo w domku na wynajem. Wystarczy wolne miejsce w pokoju na rozłożenie stołu.",
  },
  {
    question: "Czy trzeba przygotować sprzęt?",
    answer:
      "Nie. Wszystko przywiozę ze sobą, ale dobrze przygotować 1-2 duże własne ręczniki do okrycia ciała.",
  },
  {
    question: "Ile czasu wcześniej trzeba umówić masaż?",
    answer:
      "Najlepiej dzień wcześniej. Jeśli termin jest pilny, warto zadzwonić, bo może uda się umówić na ten sam dzień.",
  },
  {
    question: "Jakie warunki trzeba zapewnić w pomieszczeniu?",
    answer: "Miejsce, w którym zmieści się składany stół (około 2 x 1 metra).",
  },
   {
    question: "W jakich godzinach jest dojazd?",
    answer:
      "Od poniedziałku do piątku w godzinach 10:00-21:00, w soboty 10:00-20:00. Niedziele do uzgodnienia.",
  },
];

export default async function Page() {
  // Pobranie usług z Sanity
  const servicesData = await client.fetch(SERVICES_QUERY);

  return (
    <main>
      <CommuteBanner />
      <LocationsSection />
      <ValuesSection />
      <ServicesSection services={servicesData} />
      <FAQ
        faqData={commuteFaqData}
        firstHeading="Pytania o"
        secondHeading=" Dojazd"
        subtitleText="Gdzie dojeżdżam, jak się umówić i co trzeba przygotować."
      />
      <BookCta />
    </main>
  );
}
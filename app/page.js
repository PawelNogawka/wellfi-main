import React from "react";
import Image from "next/image";
import { client } from "@/sanity/lib/client"; // Ścieżka do Twojego klienta Sanity
import { defineQuery } from "next-sanity";

import Banner from "../components/heroComponents/Banner";
import HeroCta from "../components/ctaComponents/HeroCta";
import ServicesSection from "../components/servicesComponents/ServicesSection";
import Features from "../components/sharedComponents/Features";
import CounterSection from "../components/sharedComponents/CounterSection";
import OneTestimonial from "../components/testimonialsComponents/OneTestimonial";
import Proccess from "../components/sharedComponents/Proccess";
import PricingSection from "../components/pricingComponents/PricingSection";
import BookCta from "../components/ctaComponents/BookCta";
import NewsCtaLight from "@/components/newsletterComponents/NewsCtaLight";
import FAQ from "@/components/sharedComponents/FAQ";

export const metadata = {
  metadataBase: new URL("https://wellfi.pl"),
  title: "Masaż Relaksacyjny z Dojazdem | Podhale i Pieniny | Wellfi",
  description:
    "Masaż relaksacyjny z dojazdem do mieszkania, domu, pensjonatu lub domku na wynajem. Nowy Targ, Łącko, Krościenko, Szczawnica i okolice. Umów termin telefonicznie.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Masaż Relaksacyjny z Dojazdem | Podhale i Pieniny",
    description:
      "Masaż relaksacyjny z dojazdem w Nowym Targu, Łącku, Krościenku, Szczawnicy i okolicy. Sprawdź ofertę i umów termin.",
    url: "/",
    siteName: "Wellfi",
    locale: "pl_PL",
    type: "website",
    images: [
      {
        url: "/2.jpg",
        width: 1200,
        height: 630,
        alt: "Masaż relaksacyjny z dojazdem do klienta",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HealthAndBeautyBusiness",
  name: "Wellfi",
  description: "Masaż relaksacyjny z dojazdem na Podhalu i w Pieninach.",
  url: "https://wellfi.pl",
  telephone: "+48570650222",
  areaServed: [
    "Nowy Targ",
    "Łącko",
    "Krościenko nad Dunajcem",
    "Szczawnica",
  ],
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "08:00",
    closes: "20:00",
  },
};

// GROQ Query dopasowane do schematu 'servicesCard'
const SERVICES_QUERY = defineQuery(`*[_type == "servicesCard"]{
  _id,
  title,
  "subtitle": category,
  "imgSrc": image.asset->url,
  "link": "/oferta/" + slug.current
}`);

export default async function Home() {
  // Pobieranie usług z Sanity
  const servicesData = await client.fetch(SERVICES_QUERY);


const homeFaqData = [
  {
    question: "Na czym polega masaż z dojazdem?",
    answer:
      "Przyjeżdżam pod wskazany adres z całym sprzętem: stołem, olejkami, ręcznikami i głośnikiem. Masaż odbywa się u Ciebie, więc nigdzie nie musisz jechać.",
  },
  {
    question: "Gdzie dojeżdżasz i ile kosztuje dojazd?",
    answer:
      "Nowy Targ, Łącko, Krościenko, Szczawnica i okolice. Jeśli Twojej miejscowości nie ma na liście, napisz, często da się dojechać także dalej. Dojazd jest wliczony w cenę masażu, więc nie płacisz za niego osobno.",
  },
  {
    question: "Gdzie może odbyć się masaż?",
    answer:
      "W domu, domku na wynajem, apartamencie, pensjonacie, hotelu albo mieszkaniu w bloku. Może też być na zewnątrz, np. w ogrodzie czy na tarasie. Potrzebuję miejsca na rozłożenie stołu, około 2 x 1 metra.",
  },
  {
    question: "Jak przygotować się do masażu?",
    answer:
      "Zdejmij biżuterię i zegarek. Nie jedz ciężkostrawnych posiłków, najlepiej zjedz coś lekkiego 1-2 godziny wcześniej. Nie pij alkoholu przed masażem ani w dniu masażu. Przygotuj 1-2 duże własne ręczniki do okrycia ciała. Nie planuj nic na po masażu, bo najlepiej zostać w spokoju i odpocząć. Po masażu wypij wodę.",
  },
  {
    question: "Jak się umówić i z jakim wyprzedzeniem?",
    answer:
      "Napisz lub zadzwoń. Najlepiej dzień wcześniej, ale przy pilnym terminie warto zapytać, bo czasem da się umówić na ten sam dzień.",
  },
  {
    question: "W jakich godzinach przyjeżdżasz?",
    answer:
      "Od poniedziałku do piątku 10:00-21:00, w soboty 10:00-20:00. Niedziele do uzgodnienia.",
  },
];
  const leftFeatures = [
  {
    id: 1,
    title: "Własny stół",
    text: "Przywożę składany stół do masażu i rozkładam go w kilka minut. Nie musisz mieć w domu nic specjalnego.",
    icon: "/stol.svg"
  },
  {
    id: 2,
    title: "Naturalne olejki",
    text: "Masuję na naturalnych olejkach. Szybko się wchłaniają i nie zostawiają tłustej warstwy na skórze.",
    icon: "/olejki-do-masazu.svg"
  },
  {
    id: 3,
    title: "Muzyka",
    text: "Mam własny głośnik i playlistę ze spokojną muzyką. Jeśli wolisz ciszę albo coś innego, daj znać.",
    icon: "/relaksujaca-muzyka.svg"
  }
];

const rightFeatures = [
   {
    id: 4,
    title: "Ręczniki",
    text: "Ręczniki do masażu mam swoje. Dobrze, jeśli przygotujesz 1-2 duże własne ręczniki do okrycia po masażu.",
    icon: "/recznik.svg"
  },
  {
    id: 5,
    title: "Świece",
    text: "Mam ze sobą świece, bo przy przyćmionym świetle łatwiej się odprężyć. Jeśli wolisz jaśniej, daj znać.",
    icon: "/swiece.svg"
  },
  {
    id: 6,
    title: "Higiena",
    text: "Używam jednorazowych podkładów i prześcieradeł. Sprzęt dezynfekuję po każdej wizycie, a ręce myję przed masażem i po nim.",
    icon: "/dezynfekcja.svg"
  }
];

  const counterData = [
    { id: 1, number: '60 min', label: 'Czas masażu' },
    { id: 2, number: '0 zł', label: 'Za Dojazd' },
    { id: 3, number: '7 dni', label: 'W Tygodniu' },
    { id: 4, number: '6', label: 'Rodzajów Masażu w Ofercie' }
  ];

const pricingData = [
  {
    id: 1,
    title: "Pojedynczy Masaż",
    description: "Dobry na start, jeśli chcesz sprawdzić, jak pracuję.",
    price: "od 180 zł",
    period: " / masaż",
    features: [
      "Dowolny masaż z oferty",
      "Bez zobowiązań"
    ],
    buttonLink: "/kontakt?pakiet=1", // <--- zmiana
    buttonText: "Umów Masaż"
  },
  {
    id: 2,
    title: "Pakiet 5 Masaży",
    description: "Wybierasz masaż, a przy pięciu wizytach płacisz mniej.",
    price: "-5%",
    period: " na każdy masaż",
    features: [
      "5 masaży z oferty",
      "Taniej niż przy pojedynczych wizytach",
      "Pierwszeństwo w terminach",
      "Możesz wybierać różne rodzaje masażu"
    ],
    buttonLink: "/kontakt?pakiet=5", // <--- zmiana
    buttonText: "Wybieram Pakiet 5"
  },
  {
    id: 3,
    title: "Pakiet 10 Masaży",
    description: "Najtańszy masaż w przeliczeniu na jedną wizytę.",
    price: "-10%",
    period: " na każdy masaż",
    features: [
      "10 masaży z oferty",
      "Najniższa cena za jeden masaż",
      "Pierwszeństwo w terminach",
      "Możesz wybierać różne rodzaje masażu"
    ],
    buttonLink: "/kontakt?pakiet=10", // <--- zmiana
    buttonText: "Wybieram Pakiet 10"
  }
];


  return (
    <div>
      <main>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Banner />
        <HeroCta />
        <ServicesSection services={servicesData} />
        <Features
          leftFeatures={leftFeatures}
          rightFeatures={rightFeatures}
          imageSrc="/2.jpg"
          imageAlt="Masaż relaksacyjny z dojazdem do klienta"
        />
        <CounterSection
          firstText="Masaż "
          secondText="w Pigułce"
          boldText="Trwa od 30 minut do 75 minut, zależnie od rodzaju. Większość trwa godzinę. "
          descriptionText="Dojeżdżam bez dodatkowej opłaty, a zadzwonić możesz o każdej porze."
          counters={counterData}
        />
        <OneTestimonial />
        <Proccess />
        <PricingSection pricingList={pricingData} />
          <FAQ faqData={homeFaqData}  />
        <BookCta />
        <NewsCtaLight />

      </main>
    </div>
  );
}
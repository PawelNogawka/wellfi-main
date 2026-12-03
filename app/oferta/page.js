import React from 'react';
import { client } from '@/sanity/lib/client';
import ServicesPage from '../../components/pageComponents/ServicesPage';

export const metadata = {
  title: "Rodzaje Masażu Relaksacyjnego z Dojazdem | Podhale i Pieniny | Wellfi",
  description:
    "Masaż aromaterapeutyczny, kobido, klasyczny relaksacyjny, gorącymi kamieniami, ciepłą świecą i inne. Dojazd do domu, apartamentu lub pensjonatu. Sprawdź ofertę i ceny.",
  alternates: {
    canonical: "/oferta",
  },
  openGraph: {
    title: "Rodzaje Masażu Relaksacyjnego z Dojazdem",
    description:
      "Wybierz masaż relaksacyjny i umów termin. Nowy Targ, Łącko, Krościenko, Szczawnica i okolice.",
    url: "/oferta",
    siteName: "Wellfi",
    locale: "pl_PL",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

// Zapytanie GROQ pobierające karty usług z Sanity
const SERVICES_QUERY = `*[_type == "servicesCard"]{
  _id,
  category,
  title,
  description,
  "image": image.asset->url,
  "slug": slug.current
}`;

const Page = async () => {
  // Pobieramy dane bezpośrednio w pliku strony
  const services = await client.fetch(SERVICES_QUERY, {}, { next: { revalidate: 0 } });

  return <ServicesPage services={services} />;
};

export default Page;
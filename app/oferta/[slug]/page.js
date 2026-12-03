import React from "react";
import { notFound } from "next/navigation";
import { client } from "@/sanity/lib/client";
import ServicePage from "@/components/pageComponents/ServicePage";

// 1. Zapytanie do Sanity
const SERVICE_QUERY = `*[_type == "service" && slug.current == $slug][0]{
  _id,
  title,
  "slug": slug.current,
  subtitle,
  heroImage,
  shortDescription,
  duration,
  schedule,
  price,
  bookingButtonText,
  aboutService,
  whatToExpectTitle,
  steps,
  preparationTitle,
  preparationSteps,
  benefits,
  gallery,
  faq,
  seoTitle,
  seoDescription
}`;

// Zapytanie do pobrania wszystkich slugów pod statyczne generowanie
const SLUGS_QUERY = `*[_type == "service" && defined(slug.current)]{ "slug": slug.current }`;

// Funkcja pobierająca pojedynczą usługę
const getService = async (slug) => {
  return await client.fetch(
    SERVICE_QUERY,
    { slug },
    {
      next: {
        revalidate: 360, // Odświeżanie cache co 3 sekundy
      },
    }
  );
};

// Generowanie statycznych ścieżek dla optymalizacji Next.js
export async function generateStaticParams() {
  const slugs = await client.fetch(SLUGS_QUERY);
  return slugs.map((item) => ({ slug: item.slug }));
}

// 2. Dynamiczne generowanie metadanych SEO dla każdej usługi
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = await getService(slug);

  if (!service) {
    return {
      title: "Nie znaleziono usługi",
      description: "Szukana usługa nie istnieje w naszej ofercie.",
    };
  }

  const title = service.seoTitle || `${service.title} | Wellfi`;
  const description = service.seoDescription || service.subtitle;

  return {
    title,
    description,
    alternates: {
      canonical: `/oferta/${service.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `/oferta/${service.slug}`,
      siteName: "Wellfi",
      locale: "pl_PL",
      type: "website",
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

// 3. Główny komponent strony usługi
export default async function Page({ params }) {
  const { slug } = await params;
  const service = await getService(slug);

  // Jeśli usługa nie zostanie znaleziona w bazie Sanity
  if (!service) {
    notFound();
  }

  // Dane strukturalne Schema.org
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.seoDescription || service.subtitle,
    provider: {
      "@type": "HealthAndBeautyBusiness",
      name: "Wellfi",
      url: "https://wellfi.pl",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ServicePage service={service} />
    </>
  );
}
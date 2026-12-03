export default {
  name: 'service',
  title: 'Usługi (Masaże)',
  type: 'document',
  groups: [
    { name: 'hero', title: '1. Sekcja Główna (Hero)' },
    { name: 'details', title: '2. Panel Boczny (Service Details)' },
    { name: 'about', title: '3. O usłudze & Etapy' },
    { name: 'preparation', title: '4. Jak się przygotować' },
    { name: 'benefits', title: '5. Korzyści (Benefits)' },
    { name: 'gallery', title: '6. Galeria zdjęć' },
    { name: 'faq', title: '7. Najczęściej zadawane pytania (FAQ)' },
    { name: 'seo', title: '8. Metadane & SEO' },
  ],
  fields: [
    // ================= 1. HERO =================
    {
      name: 'title',
      title: 'Tytuł Usługi',
      type: 'string',
      group: 'hero',
      description: 'np. Aromatherapy Massage',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'slug',
      title: 'URL Slug',
      type: 'slug',
      group: 'hero',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'subtitle',
      title: 'Podtytuł w Hero',
      type: 'text',
      rows: 2,
      group: 'hero',
      description: 'np. Soothing touch meets the healing power of essential oils...',
    },
    {
      name: 'heroImage',
      title: 'Główne zdjęcie (Hero Image)',
      type: 'image',
      group: 'hero',
      options: { hotspot: true },
      fields: [
        {
          name: 'alt',
          title: 'Tekst alternatywny (ALT)',
          type: 'string',
        },
      ],
      validation: (Rule) => Rule.required(),
    },

    // ================= 2. SERVICE DETAILS (CIEMNY PANEL BOCZNY) =================
    {
      name: 'shortDescription',
      title: 'Krótki opis w widgetcie (Ideal for...)',
      type: 'text',
      rows: 4,
      group: 'details',
      description: 'np. Ideal for individuals experiencing stress, fatigue, anxiety...',
    },
    {
      name: 'duration',
      title: 'Czas trwania (Duration)',
      type: 'string',
      group: 'details',
      description: 'np. 60 minutes',
    },
    {
      name: 'schedule',
      title: 'Godziny / Dni (Schedule)',
      type: 'string',
      group: 'details',
      description: 'np. Monday–Saturday, 10 AM – 7 PM',
    },
    {
      name: 'price',
      title: 'Cena (Price)',
      type: 'string',
      group: 'details',
      description: 'np. $85 per session lub 220 zł / 60 min',
    },
    {
      name: 'bookingButtonText',
      title: 'Tekst przycisku rezerwacji',
      type: 'string',
      group: 'details',
      initialValue: 'Book Now',
    },

    // ================= 3. ABOUT & WHAT TO EXPECT =================
    {
      name: 'aboutService',
      title: 'Opis sekcji "About the Service"',
      type: 'text',
      rows: 5,
      group: 'about',
      description: 'Główny akapit z opisem zabiegu pod zdjęciem.',
    },
    {
      name: 'whatToExpectTitle',
      title: 'Nagłówek sekcji etapów',
      type: 'string',
      group: 'about',
      initialValue: 'What to Expect During Your Session',
    },
    {
      name: 'steps',
      title: 'Lista Etapów / Kroki (What to Expect)',
      type: 'array',
      group: 'about',
      of: [
        {
          type: 'object',
          title: 'Krok',
          fields: [
            {
              name: 'stepNumber',
              title: 'Numer kroku',
              type: 'number',
              description: 'np. 1, 2, 3...',
            },
            {
              name: 'title',
              title: 'Tytuł kroku',
              type: 'string',
              description: 'np. Consultation & Oil Selection',
            },
            {
              name: 'description',
              title: 'Opis kroku',
              type: 'text',
              rows: 3,
            },
          ],
          preview: {
            select: {
              title: 'title',
              step: 'stepNumber',
            },
            prepare({ title, step }) {
              return {
                title: `${step ? step + '. ' : ''}${title || 'Bez tytułu'}`,
              };
            },
          },
        },
      ],
    },

    // ================= 4. JAK SIĘ PRZYGOTOWAĆ =================
    {
      name: 'preparationTitle',
      title: 'Tytuł sekcji przygotowania',
      type: 'string',
      group: 'preparation',
      initialValue: 'Jak przygotować się do masażu',
    },
    {
      name: 'preparationSteps',
      title: 'Kroki przygotowania',
      type: 'array',
      group: 'preparation',
      of: [
        {
          type: 'object',
          title: 'Krok',
          fields: [
            {
              name: 'stepNumber',
              title: 'Numer kroku',
              type: 'number',
              description: 'np. 1, 2, 3...',
            },
            {
              name: 'title',
              title: 'Tytuł kroku',
              type: 'string',
              description: 'np. Zdejmij biżuterię',
            },
            {
              name: 'description',
              title: 'Opis kroku',
              type: 'text',
              rows: 3,
            },
          ],
          preview: {
            select: {
              title: 'title',
              step: 'stepNumber',
            },
            prepare({ title, step }) {
              return {
                title: `${step ? step + '. ' : ''}${title || 'Bez tytułu'}`,
              };
            },
          },
        },
      ],
    },

    // ================= 5. BENEFITS =================
    {
      name: 'benefits',
      title: 'Lista korzyści (Benefits)',
      type: 'array',
      group: 'benefits',
      of: [{ type: 'string' }],
      description: 'Wpisz pojedyncze zalety (np. "Reduces stress and anxiety"). Na stronie ułożą się w dwukolumnową checklistę z ptaszkami.',
    },

    // ================= 6. GALLERY =================
    {
      name: 'gallery',
      title: 'Galeria zdjęć (Grid 6 kafelków)',
      type: 'array',
      group: 'gallery',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            {
              name: 'alt',
              title: 'Tekst alternatywny (ALT)',
              type: 'string',
            },
          ],
        },
      ],
      options: {
        layout: 'grid',
      },
    },

    // ================= 7. FAQ =================
    {
      name: 'faq',
      title: 'Pytania i Odpowiedzi (FAQ)',
      type: 'array',
      group: 'faq',
      of: [
        {
          type: 'object',
          title: 'Pytanie & Odpowiedź',
          fields: [
            {
              name: 'question',
              title: 'Pytanie',
              type: 'string',
            },
            {
              name: 'answer',
              title: 'Odpowiedź',
              type: 'text',
              rows: 3,
            },
          ],
        },
      ],
    },

    // ================= 8. SEO METADATA =================
    {
      name: 'seoTitle',
      title: 'Tytuł SEO (Meta Title)',
      type: 'string',
      group: 'seo',
    },
    {
      name: 'seoDescription',
      title: 'Opis SEO (Meta Description)',
      type: 'text',
      rows: 3,
      group: 'seo',
    },
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'price',
      media: 'heroImage',
    },
  },
};
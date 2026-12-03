import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'servicesCard',
  title: 'Karta Usługi (Sekcja Główna)',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Tytuł usługi',
      type: 'string',
      validation: (Rule) => Rule.required().error('Tytuł jest wymagany.'),
    }),
    defineField({
      name: 'slug',
      title: 'Adres URL (Slug)',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required().error('Slug jest wymagany.'),
    }),
    defineField({
      name: 'category',
      title: 'Kategoria / Nadtytuł',
      type: 'string',
      description: 'np. "Rytuały relaksacyjne" lub "Twarz i ciało"',
      initialValue: 'Masaż',
    }),
    defineField({
      name: 'description',
      title: 'Krótki opis (po najechaniu)',
      type: 'text',
      rows: 3,
      description: 'Tekst, który pojawia się na tle po najechaniu myszką na kartę.',
    }),
    defineField({
      name: 'image',
      title: 'Zdjęcie karty',
      type: 'image',
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: 'alt',
          type: 'string',
          title: 'Tekst alternatywny (ALT)',
        },
      ],
      validation: (Rule) => Rule.required().error('Zdjęcie jest wymagane.'),
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'category',
      media: 'image',
    },
  },
});
import React from 'react';
import { Metadata } from 'next';
import { getCategoryName } from '@/lib/data/products';
import { CategoryClient } from './CategoryClient';

type Props = {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata(
  { params }: Props
): Promise<Metadata> {
  const slug = (await params).slug;
  const categoryName = getCategoryName(slug);

  return {
    title: `${categoryName} Products | Luxiq`,
    description: `Shop the best ${categoryName} products from verified sellers on Luxiq.`,
    openGraph: {
      title: `${categoryName} | Luxiq`,
      description: `Shop the best ${categoryName} products from verified sellers on Luxiq.`,
      type: 'website',
    },
  }
}

export default async function CategoryPage({ params }: Props) {
  const slug = (await params).slug;
  const categoryName = getCategoryName(slug);

  // Generate JSON-LD Breadcrumb Schema
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://luxiq.vercel.app/'
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: categoryName,
        item: `https://luxiq.vercel.app/categories/${slug}`
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CategoryClient slug={slug} />
    </>
  );
}

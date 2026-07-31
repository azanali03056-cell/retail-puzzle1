import React from 'react';
import { Metadata } from 'next';
import { getSellerBySlug } from '@/lib/data/sellers';
import { StorefrontClient } from './StorefrontClient';

type Props = {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata(
  { params }: Props
): Promise<Metadata> {
  const slug = (await params).slug;
  const seller = getSellerBySlug(slug);

  if (!seller) {
    return {
      title: 'Store Not Found | Retail Puzzle',
      description: 'The store you are looking for does not exist.',
    }
  }

  return {
    title: `${seller.storeName} | Retail Puzzle`,
    description: seller.description,
    openGraph: {
      title: `${seller.storeName} on Retail Puzzle`,
      description: seller.description,
      type: 'website',
    },
  }
}

export default async function StorePage({ params }: Props) {
  const slug = (await params).slug;
  const seller = getSellerBySlug(slug);

  if (!seller) {
    return <StorefrontClient slug={slug} />;
  }

  // Generate JSON-LD Schema
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: seller.storeName,
    description: seller.description,
    url: `https://retail-puzzle.vercel.app/store/${seller.storeSlug}`,
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: seller.rating,
      reviewCount: seller.reviewCount
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: seller.city,
      addressRegion: seller.province,
      addressCountry: 'PK'
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <StorefrontClient slug={slug} />
    </>
  );
}

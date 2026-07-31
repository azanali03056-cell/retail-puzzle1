import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { PRODUCTS } from '@/lib/data/products';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { MobileNav } from '@/components/layout/MobileNav';
import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { ProductGallery } from '@/components/product/ProductGallery';
import { ProductInfo } from '@/components/product/ProductInfo';
import { ProductTabs } from '@/components/product/ProductTabs';
import { RelatedProducts } from '@/components/product/RelatedProducts';

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata(
  { params }: Props
): Promise<Metadata> {
  const slug = (await params).slug;
  const product = PRODUCTS.find(p => p.slug === slug || p.id === slug);

  if (!product) {
    return {
      title: 'Product Not Found | Retail Puzzle',
      description: 'The product you are looking for does not exist.',
    }
  }

  const images = product.image ? [product.image] : [];

  const productDesc = `Buy ${product.title} by ${product.brand} on Retail Puzzle for Rs. ${product.price.toLocaleString()}.`;

  return {
    title: `${product.title} | Retail Puzzle`,
    description: productDesc,
    openGraph: {
      title: product.title,
      description: productDesc,
      images: images.map(img => ({ url: img })),
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: product.title,
      description: productDesc,
      images: images.map(img => ({ url: img })),
    }
  }
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = PRODUCTS.find(p => p.slug === slug || p.id === slug);

  if (!product) {
    return (
      <>
        <Header />
        <div className="min-h-screen bg-[#F8F4EE] flex items-center justify-center flex-col gap-4">
          <h1 className="font-[family-name:var(--font-display)] text-4xl text-[#1A1510]">Product Not Found</h1>
          <Link href="/" className="font-[family-name:var(--font-body)] text-[#C8963A] underline">Return to Home</Link>
        </div>
        <Footer />
      </>
    );
  }

  const categoryName = product.category.charAt(0).toUpperCase() + product.category.slice(1);
  const productDesc = `Buy ${product.title} by ${product.brand} on Retail Puzzle for Rs. ${product.price.toLocaleString()}.`;

  // Generate JSON-LD Schema
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    image: product.image ? [product.image] : [],
    description: productDesc,
    sku: product.id,
    brand: {
      '@type': 'Brand',
      name: product.brand,
    },
    offers: {
      '@type': 'Offer',
      url: `https://retail-puzzle.vercel.app/products/${product.slug || product.id}`,
      priceCurrency: 'PKR',
      price: product.price,
      itemCondition: 'https://schema.org/NewCondition',
      availability: product.stockCount > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AnnouncementBar />
      <Header />
      <main className="min-h-screen bg-[#F8F4EE] pt-20">
        <div className="max-w-7xl mx-auto px-4 md:px-16 py-8">
          
          {/* Breadcrumb */}
          <nav className="font-[family-name:var(--font-heading)] font-medium text-[11px] uppercase tracking-wider mb-6">
            <Link href="/" className="text-[#9C8E80] hover:text-[#1A1510] transition-colors">Home</Link>
            <span className="text-[#C8963A] mx-2">/</span>
            <Link href={`/categories/${product.category}`} className="text-[#9C8E80] hover:text-[#1A1510] transition-colors">{categoryName}</Link>
            <span className="text-[#C8963A] mx-2">/</span>
            <span className="text-[#6B5E4E]">{product.title}</span>
          </nav>
          
          {/* 2-col layout */}
          <div className="flex flex-col lg:flex-row gap-12 mt-6">
            <div className="lg:w-[55%] lg:sticky lg:top-24 lg:self-start">
              <ProductGallery product={product} />
            </div>
            <div className="lg:w-[45%]">
              <ProductInfo product={product} />
            </div>
          </div>
          
          {/* Full width below */}
          <ProductTabs product={product} />
          <RelatedProducts 
            category={product.category} 
            excludeId={product.id} 
          />
        </div>
      </main>
      <Footer />
      <MobileNav />
    </>
  );
}

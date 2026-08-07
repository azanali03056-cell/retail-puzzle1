'use client'

import React, { useState } from 'react';
import { ZoomIn, Link2 } from 'lucide-react';
import { SiWhatsapp } from 'react-icons/si';
import { Product } from '@/lib/data/products';

export function ProductGallery({ product }: { product: Product }) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [showToast, setShowToast] = useState(false);

  const getGradient = (category: string) => {
    switch (category) {
      case 'fashion': return 'linear-gradient(135deg, #2C1810, #6B3A2A)';
      case 'electronics': return 'linear-gradient(135deg, #0D1B2A, #1B3A5C)';
      case 'beauty': return 'linear-gradient(135deg, #2D1520, #6B2D45)';
      case 'home': return 'linear-gradient(135deg, #1A1F0D, #3D4A1F)';
      case 'jewelry': return 'linear-gradient(135deg, #1A1208, #4A3520)';
      default: return 'linear-gradient(135deg, #2C1810, #6B3A2A)';
    }
  };

  // If the product has an image, use it for the gallery, otherwise use gradients
  const images = Array(5).fill(product.image || getGradient(product.category));

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 2000);
    } catch (err) {
      console.error('Failed to copy link', err);
    }
  };

  const whatsappMessage = encodeURIComponent(`Hi, I'm interested in ${product.title}`);

  const hasImage = !!product.image;
  const imageSource = product.image;

  return (
    <div className="flex flex-col gap-4 relative">
      {/* Main Image */}
      <div 
        className="group relative w-full aspect-[4/5] bg-[#EFE9DE] rounded-lg overflow-hidden cursor-zoom-in" 
        style={!hasImage ? { background: images[selectedImage] } : undefined}
      >
        {hasImage && (
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img 
            src={imageSource} 
            alt={product.title} 
            className="absolute inset-0 w-full h-full object-cover" 
          />
        )}
        <div className="absolute top-4 right-4 bg-[#FDFAF6]/80 backdrop-blur rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity hidden md:block z-10">
          <ZoomIn size={20} className="text-[#1A1510]" />
        </div>
      </div>

      {/* Thumbnails (Desktop) */}
      <div className="hidden md:flex gap-3">
        {images.map((bg, idx) => (
          <button
            key={idx}
            onClick={() => setSelectedImage(idx)}
            className={`w-[64px] h-[64px] relative rounded border overflow-hidden shrink-0 transition-all ${selectedImage === idx ? 'border-2 border-[#C8963A]' : 'border-[#DDD4C4] hover:border-[#1A1510]'}`}
          >
            {hasImage ? (
               {/* eslint-disable-next-line @next/next/no-img-element */}
               <img src={imageSource} alt="" className="absolute inset-0 w-full h-full object-cover" />
            ) : (
               <div className="w-full h-full bg-[#EFE9DE]" style={{ background: bg }}></div>
            )}
          </button>
        ))}
      </div>

      {/* Mobile swipe indicators */}
      <div className="flex md:hidden justify-center gap-2 py-2">
        {images.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setSelectedImage(idx)}
            className={`w-2 h-2 rounded-full transition-all ${selectedImage === idx ? 'bg-[#C8963A] w-4' : 'bg-[#DDD4C4]'}`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>

      {/* Share Row */}
      <div className="flex items-center gap-4 mt-2">
        <span className="font-[family-name:var(--font-body)] text-[13px] text-[#9C8E80]">Share:</span>
        <a 
          href={`https://wa.me/?text=${whatsappMessage}`} 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-[#6B5E4E] hover:text-[#25D366] transition-colors"
          aria-label="Share on WhatsApp"
        >
          <SiWhatsapp size={18} />
        </a>
        <button 
          onClick={handleCopyLink}
          className="text-[#6B5E4E] hover:text-[#1A1510] transition-colors relative"
          aria-label="Copy Link"
        >
          <Link2 size={16} />
        </button>
      </div>

      {/* Toast Notification */}
      {showToast && (
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 bg-[#0D0B08] text-[#FDFAF6] px-4 py-2 rounded font-[family-name:var(--font-body)] text-[13px] animate-in fade-in slide-in-from-bottom-2">
          Copied!
        </div>
      )}
    </div>
  );
}

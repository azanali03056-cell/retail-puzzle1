export interface Seller {
  id: string;
  storeSlug: string;
  storeName: string;
  description: string;
  city: string;
  province: string;
  memberSince: string;
  rating: number;
  reviewCount: number;
  totalSales: number;
  responseRate: number;
  responseTime: string;
  isVerified: boolean;
  bannerGradient: string;
  categories: string[];
  policies: {
    returns: string;
    shipping: string;
    authentic: string;
  };
  status?: 'approved' | 'pending' | 'suspended';
}

export const SELLERS: Seller[] = [
  {
    id: 's4',
    storeSlug: 'origins-pk',
    storeName: 'Origins PK',
    description:
      'We source premium fabrics and handcrafted goods from local Pakistani artisans. Every product is a story of craftsmanship, heritage, and timeless quality. Based in Lahore, we have been serving customers across Pakistan since 2022.',
    city: 'Lahore',
    province: 'Punjab',
    memberSince: 'March 2022',
    rating: 4.8,
    reviewCount: 342,
    totalSales: 1847,
    responseRate: 98,
    responseTime: 'within 1 hour',
    isVerified: true,
    bannerGradient:
      'linear-gradient(135deg, #1A0F08 0%, #3D2410 50%, #6B3A1A 100%)',
    categories: ['Fashion', 'Home & Lifestyle'],
    policies: {
      returns: '7-day hassle-free returns on all items',
      shipping: 'Free shipping on orders above PKR 2,000',
      authentic: '100% authentic handcrafted products',
    },
    status: 'approved',
  },
  {
    id: 's1',
    storeSlug: 'khaadi-official',
    storeName: 'Khaadi Official',
    description:
      "Pakistan's most beloved fashion brand bringing you premium lawn, khaddar, and chiffon collections. Quality fabric, authentic Pakistani designs, delivered to your doorstep.",
    city: 'Karachi',
    province: 'Sindh',
    memberSince: 'January 2023',
    rating: 4.5,
    reviewCount: 892,
    totalSales: 5234,
    responseRate: 95,
    responseTime: 'within 2 hours',
    isVerified: true,
    bannerGradient:
      'linear-gradient(135deg, #0D1A0F 0%, #1A3320 50%, #2D4A2A 100%)',
    categories: ['Fashion'],
    policies: {
      returns: '14-day return policy',
      shipping: 'Free shipping on orders above PKR 3,000',
      authentic: 'Official Khaadi store on Retail Puzzle',
    },
    status: 'approved',
  },
  {
    id: 's10',
    storeSlug: 'samsung-pk',
    storeName: 'Samsung Pakistan',
    description:
      'Official Samsung store on Retail Puzzle. Shop the latest Galaxy phones, tablets, audio, and accessories with official warranty and genuine products.',
    city: 'Islamabad',
    province: 'ICT',
    memberSince: 'June 2023',
    rating: 4.6,
    reviewCount: 1243,
    totalSales: 3891,
    responseRate: 99,
    responseTime: 'within 30 minutes',
    isVerified: true,
    bannerGradient:
      'linear-gradient(135deg, #0A0F1A 0%, #0D1B35 50%, #1A2D52 100%)',
    categories: ['Electronics'],
    policies: {
      returns: '30-day return on electronics',
      shipping: 'Free shipping nationwide',
      authentic: 'Official Samsung authorized reseller',
    },
    status: 'approved',
  },
  {
    id: 's11',
    storeSlug: 'skechers-pk',
    storeName: 'Skechers PK',
    description:
      'Global footwear brand bringing comfortable and stylish shoes.',
    city: 'Lahore',
    province: 'Punjab',
    memberSince: 'August 2023',
    rating: 3.2,
    reviewCount: 56,
    totalSales: 120,
    responseRate: 60,
    responseTime: 'within 24 hours',
    isVerified: false,
    bannerGradient:
      'linear-gradient(135deg, #1A1A1A 0%, #333333 50%, #4D4D4D 100%)',
    categories: ['Footwear'],
    policies: {
      returns: '14-day return on unworn shoes',
      shipping: 'Free shipping above PKR 5,000',
      authentic: 'Authorized Skechers retailer',
    },
    status: 'suspended',
  },
];

export function getSellerBySlug(slug: string): Seller | undefined {
  return SELLERS.find((s) => s.storeSlug === slug);
}

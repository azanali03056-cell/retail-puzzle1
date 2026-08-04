export interface Product {
  id: string
  title: string
  brand: string
  price: number
  comparePrice?: number
  category: string
  slug: string
  rating: number
  reviewCount: number
  isNew: boolean
  isSale: boolean
  inStock: boolean
  stockCount: number
  storeSlug: string
  sellerId: string
  image?: string
}

export const PRODUCTS: Product[] = [
  // FASHION
  { id: '1', title: 'Embroidered Lawn Suit 3-Piece', brand: 'Khaadi', price: 5490, comparePrice: 7200, category: 'fashion', slug: 'khaadi-lawn-suit', rating: 4.5, reviewCount: 128, isNew: false, isSale: true, inStock: true, stockCount: 24, storeSlug: 'khaadi-official', sellerId: 's1', image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&q=80' },
  { id: '2', title: 'Printed Cotton Kurta', brand: 'Gul Ahmed', price: 3200, category: 'fashion', slug: 'gul-ahmed-kurta', rating: 4.2, reviewCount: 89, isNew: true, isSale: false, inStock: true, stockCount: 15, storeSlug: 'gul-ahmed', sellerId: 's2', image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&q=80' },
  { id: '3', title: 'Embroidered Chiffon Dupatta', brand: 'Sapphire', price: 2800, comparePrice: 3500, category: 'fashion', slug: 'sapphire-dupatta', rating: 4.7, reviewCount: 203, isNew: false, isSale: true, inStock: true, stockCount: 8, storeSlug: 'sapphire-pk', sellerId: 's3', image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400&q=80' },
  { id: '4', title: 'Leather Crossbody Bag', brand: 'Origins PK', price: 7850, category: 'fashion', slug: 'origins-crossbody-bag', rating: 4.8, reviewCount: 67, isNew: true, isSale: false, inStock: true, stockCount: 5, storeSlug: 'origins-pk', sellerId: 's4', image: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?w=400&q=80' },
  { id: '5', title: 'Premium Denim Jacket', brand: 'Outfitters', price: 6990, comparePrice: 8500, category: 'fashion', slug: 'outfitters-denim-jacket', rating: 4.3, reviewCount: 45, isNew: false, isSale: true, inStock: true, stockCount: 12, storeSlug: 'outfitters', sellerId: 's5', image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&q=80' },
  { id: '6', title: 'Silk Formal Maxi', brand: 'Limelight', price: 12990, category: 'fashion', slug: 'limelight-silk-maxi', rating: 4.6, reviewCount: 156, isNew: true, isSale: false, inStock: true, stockCount: 3, storeSlug: 'limelight', sellerId: 's6', image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&q=80' },
  { id: '7', title: 'Block Heel Sandals', brand: 'Bata', price: 4490, comparePrice: 5200, category: 'fashion', slug: 'bata-block-heels', rating: 4.1, reviewCount: 92, isNew: false, isSale: true, inStock: true, stockCount: 18, storeSlug: 'bata-pk', sellerId: 's7', image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&q=80' },
  { id: '8', title: 'Hand-Embroidered Pashmina Shawl', brand: 'Origins PK', price: 28500, category: 'fashion', slug: 'origins-pashmina-shawl', rating: 5.0, reviewCount: 34, isNew: false, isSale: false, inStock: true, stockCount: 2, storeSlug: 'origins-pk', sellerId: 's4', image: 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=400&q=80' },
  { id: '9', title: 'Digital Printed Lawn 3-Piece', brand: 'Alkaram', price: 4790, comparePrice: 5990, category: 'fashion', slug: 'alkaram-lawn-3piece', rating: 4.4, reviewCount: 178, isNew: false, isSale: true, inStock: true, stockCount: 30, storeSlug: 'alkaram', sellerId: 's8', image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&q=80' },
  { id: '10', title: 'Running Shoes', brand: 'Skechers', price: 12500, category: 'fashion', slug: 'skechers-running', rating: 4.6, reviewCount: 211, isNew: true, isSale: false, inStock: false, stockCount: 0, storeSlug: 'skechers-pk', sellerId: 's9', image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400&q=80' },
  // ELECTRONICS
  { id: '11', title: 'Galaxy Buds Pro', brand: 'Samsung', price: 42999, comparePrice: 49999, category: 'electronics', slug: 'samsung-galaxy-buds-pro', rating: 4.5, reviewCount: 445, isNew: false, isSale: true, inStock: true, stockCount: 7, storeSlug: 'samsung-pk', sellerId: 's10', image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&q=80' },
  { id: '12', title: 'Hot 50 Pro+ 5G', brand: 'Infinix', price: 37999, category: 'electronics', slug: 'infinix-hot50-pro', rating: 4.2, reviewCount: 289, isNew: true, isSale: false, inStock: true, stockCount: 22, storeSlug: 'infinix-pk', sellerId: 's11', image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&q=80' },
  { id: '13', title: 'Spark 9C 5G', brand: 'Tecno', price: 44999, comparePrice: 52000, category: 'electronics', slug: 'tecno-spark9c', rating: 4.0, reviewCount: 167, isNew: false, isSale: true, inStock: true, stockCount: 14, storeSlug: 'tecno-pk', sellerId: 's12', image: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=400&q=80' },
  { id: '14', title: 'Redmi Note 14 Pro', brand: 'Xiaomi', price: 65000, category: 'electronics', slug: 'xiaomi-redmi-note14', rating: 4.7, reviewCount: 534, isNew: true, isSale: false, inStock: true, stockCount: 9, storeSlug: 'xiaomi-pk', sellerId: 's13', image: 'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=400&q=80' },
  { id: '15', title: 'Wireless Gaming Headset', brand: 'Havit', price: 8500, comparePrice: 11000, category: 'electronics', slug: 'havit-gaming-headset', rating: 4.3, reviewCount: 78, isNew: false, isSale: true, inStock: true, stockCount: 11, storeSlug: 'havit-pk', sellerId: 's14', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80' },
  { id: '16', title: 'Smart LED TV 43"', brand: 'TCL', price: 89999, comparePrice: 105000, category: 'electronics', slug: 'tcl-43-led-tv', rating: 4.5, reviewCount: 312, isNew: false, isSale: true, inStock: true, stockCount: 4, storeSlug: 'tcl-pk', sellerId: 's15', image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&q=80' },
  // BEAUTY
  { id: '17', title: 'Musk Oud Perfume 100ml', brand: 'Hemani', price: 2450, category: 'beauty', slug: 'hemani-musk-oud', rating: 4.6, reviewCount: 234, isNew: false, isSale: false, inStock: true, stockCount: 45, storeSlug: 'hemani', sellerId: 's16', image: 'https://images.unsplash.com/photo-1541643600914-78b084683702?w=400&q=80' },
  { id: '18', title: 'Tea Tree Face Wash 200ml', brand: 'WB by Hemani', price: 890, comparePrice: 1100, category: 'beauty', slug: 'wb-tea-tree-facewash', rating: 4.4, reviewCount: 189, isNew: false, isSale: true, inStock: true, stockCount: 60, storeSlug: 'wb-hemani', sellerId: 's17', image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&q=80' },
  { id: '19', title: 'Skin Whitening Serum 30ml', brand: 'Derma Clear', price: 1890, category: 'beauty', slug: 'derma-clear-serum', rating: 4.2, reviewCount: 145, isNew: true, isSale: false, inStock: true, stockCount: 28, storeSlug: 'derma-clear', sellerId: 's18', image: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=400&q=80' },
  { id: '20', title: 'Rose Water Toner 200ml', brand: 'Saeed Ghani', price: 650, comparePrice: 850, category: 'beauty', slug: 'saeed-ghani-rose-toner', rating: 4.7, reviewCount: 421, isNew: false, isSale: true, inStock: true, stockCount: 75, storeSlug: 'saeed-ghani', sellerId: 's19', image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400&q=80' },
  { id: '21', title: 'Argan Oil Hair Serum', brand: 'Jovees', price: 1250, category: 'beauty', slug: 'jovees-argan-serum', rating: 4.3, reviewCount: 98, isNew: true, isSale: false, inStock: true, stockCount: 33, storeSlug: 'jovees-pk', sellerId: 's20', image: 'https://images.unsplash.com/photo-1527799820374-87036042d99f?w=400&q=80' },
  // HOME
  { id: '22', title: 'Velvet Cushion Covers Set of 5', brand: 'Ideas', price: 2490, comparePrice: 3200, category: 'home', slug: 'ideas-velvet-cushions', rating: 4.5, reviewCount: 167, isNew: false, isSale: true, inStock: true, stockCount: 19, storeSlug: 'ideas-pk', sellerId: 's21', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80' },
  { id: '23', title: 'Hand-Woven Silk Scarf', brand: 'Origins PK', price: 4200, category: 'home', slug: 'origins-silk-scarf', rating: 4.9, reviewCount: 43, isNew: true, isSale: false, inStock: true, stockCount: 6, storeSlug: 'origins-pk', sellerId: 's4', image: 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=400&q=80' },
  { id: '24', title: 'Ajrak Print Table Runner', brand: 'Khaadi Home', price: 2800, comparePrice: 3500, category: 'home', slug: 'khaadi-ajrak-runner', rating: 4.6, reviewCount: 89, isNew: false, isSale: true, inStock: true, stockCount: 14, storeSlug: 'khaadi-home', sellerId: 's22', image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&q=80' },
  // JEWELRY
  { id: '25', title: 'Cambric Printed Shirt', brand: 'Zeen', price: 2990, category: 'jewelry', slug: 'zeen-cambric-shirt', rating: 4.3, reviewCount: 112, isNew: true, isSale: false, inStock: true, stockCount: 27, storeSlug: 'zeen-pk', sellerId: 's23', image: 'https://images.unsplash.com/photo-1515347619362-7ddfe8fcc35e?w=400&q=80' },
  { id: '26', title: 'Handcrafted Craft Ceramic Set', brand: 'Multan Crafts', price: 5900, category: 'jewelry', slug: 'multan-ceramic-set', rating: 4.8, reviewCount: 56, isNew: false, isSale: false, inStock: true, stockCount: 4, storeSlug: 'multan-crafts', sellerId: 's24', image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=400&q=80' },
]

export const CATEGORIES = [
  { name: 'Fashion', slug: 'fashion', count: 10, image: '/images/fashion.png' },
  { name: 'Electronics', slug: 'electronics', count: 6, image: '/images/electronics.png' },
  { name: 'Beauty', slug: 'beauty', count: 5, image: '/images/beauty.png' },
  { name: 'Home & Lifestyle', slug: 'home', count: 3, image: '/images/home.png' },
  { name: 'Jewelry', slug: 'jewelry', count: 2, image: '/images/jewelry.png' },
]

export function getProductsByCategory(category: string): Product[] {
  if (category === 'all') return PRODUCTS
  return PRODUCTS.filter(p => p.category === category)
}

export function getCategoryName(slug: string): string {
  const map: Record<string, string> = {
    fashion: 'Fashion',
    electronics: 'Electronics',
    beauty: 'Beauty',
    home: 'Home & Lifestyle',
    jewelry: 'Jewelry',
    all: 'All Products',
  }
  return map[slug] || slug.charAt(0).toUpperCase() + slug.slice(1)
}

export function getCustomProducts(): Product[] {
  if (typeof window === 'undefined') return []
  try {
    const stored = localStorage.getItem('rp_custom_products')
    return stored ? JSON.parse(stored) : []
  } catch {
    return []
  }
}

export function saveCustomProduct(product: Product) {
  if (typeof window === 'undefined') return
  try {
    const current = getCustomProducts()
    const updated = [product, ...current.filter(p => p.id !== product.id)]
    localStorage.setItem('rp_custom_products', JSON.stringify(updated))
  } catch (e) {
    console.error('Failed to save product to localStorage', e)
  }
}

export function getHomepageProducts(section: 'newArrivals' | 'trending' | 'premium' | 'all'): Product[] {
  const custom = getCustomProducts()
  // Filter products by brand "Retail Puzzle"
  const rpProducts = custom.filter(
    p => p.brand.toLowerCase() === 'retail puzzle' || p.storeSlug === 'retail-puzzle'
  )

  let placeholders: Product[] = []
  if (section === 'newArrivals') {
    placeholders = PRODUCTS.filter(p => p.isNew).slice(0, 8)
  } else if (section === 'trending') {
    placeholders = PRODUCTS.filter(p => p.reviewCount > 100).slice(0, 8)
  } else if (section === 'premium') {
    placeholders = PRODUCTS.filter(p => p.price > 10000).slice(0, 4)
  } else {
    placeholders = PRODUCTS
  }

  if (rpProducts.length > 0) {
    const result = [...placeholders]
    rpProducts.forEach((rpProd, index) => {
      if (index < result.length) {
        result[index] = rpProd
      } else {
        result.push(rpProd)
      }
    })
    return result
  }

  return placeholders;
}
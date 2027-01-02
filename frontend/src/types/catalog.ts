export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  itemCount: number;
  image: string;
}

export interface Brand {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  productCount: number;
  initials: string;
  accent: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  modelNumber: string;
  sku: string;
  moq: number;
  unitPrice: number;
  originalPrice?: number;
  discountPercent?: number;
  badge?: string;
  image: string;
  inStock: boolean;
  isDeal?: boolean;
  isPopular?: boolean;
  description: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

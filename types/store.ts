export type ProductCategory = 'accessories' | 'cosmetics' | 'boosters' | 'donations';

export interface StoreProduct {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  category: ProductCategory;
  price: number; // in points
  stock: number;
  featured: boolean;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

export interface CartItem {
  product: StoreProduct;
  quantity: number;
}

export interface Purchase {
  id: string;
  userId: string;
  items: CartItem[];
  totalPoints: number;
  purchasedAt: Date;
  status: 'pending' | 'completed' | 'cancelled';
}

export interface StoreState {
  products: StoreProduct[];
  cart: CartItem[];
  purchases: Purchase[];
  featuredProducts: StoreProduct[];
}

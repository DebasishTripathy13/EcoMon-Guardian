'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Sidebar } from '@/components/layout/sidebar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ProductCard } from '@/components/store/product-card';
import { Cart } from '@/components/store/cart';
import { CheckoutModal } from '@/components/store/checkout-modal';
import { useEcoMonStore } from '@/stores/ecomon-store';
import { useUserStore } from '@/stores/user-store';
import type { StoreProduct, CartItem } from '@/types/store';
import { STORE_CATEGORIES } from '@/lib/constants';
import { ShoppingBag, Star } from 'lucide-react';
import toast from 'react-hot-toast';

// Mock products
const mockProducts: StoreProduct[] = [
  {
    id: '1',
    name: 'Golden Crown',
    description: 'A majestic crown for your EcoMon',
    imageUrl: '👑',
    category: 'accessories',
    price: 500,
    stock: 10,
    featured: true,
    rarity: 'legendary',
  },
  {
    id: '2',
    name: 'Nature Bow',
    description: 'A beautiful bow made from sustainable materials',
    imageUrl: '🎀',
    category: 'accessories',
    price: 100,
    stock: 50,
    featured: false,
    rarity: 'common',
  },
  {
    id: '3',
    name: 'Sparkle Effect',
    description: 'Add sparkles to your EcoMon\'s animations',
    imageUrl: '✨',
    category: 'cosmetics',
    price: 200,
    stock: 30,
    featured: true,
    rarity: 'rare',
  },
  {
    id: '4',
    name: 'Rainbow Aura',
    description: 'A beautiful rainbow aura effect',
    imageUrl: '🌈',
    category: 'cosmetics',
    price: 350,
    stock: 15,
    featured: false,
    rarity: 'epic',
  },
  {
    id: '5',
    name: 'XP Boost (24h)',
    description: 'Double experience for 24 hours',
    imageUrl: '⚡',
    category: 'boosters',
    price: 150,
    stock: 100,
    featured: true,
    rarity: 'common',
  },
  {
    id: '6',
    name: 'Point Multiplier',
    description: '1.5x points for all activities (7 days)',
    imageUrl: '🎯',
    category: 'boosters',
    price: 400,
    stock: 20,
    featured: false,
    rarity: 'rare',
  },
  {
    id: '7',
    name: 'Plant a Tree',
    description: 'We\'ll plant a real tree in your name',
    imageUrl: '🌳',
    category: 'donations',
    price: 100,
    stock: 999,
    featured: true,
    rarity: 'common',
  },
  {
    id: '8',
    name: 'Ocean Cleanup',
    description: 'Fund ocean cleanup for 1 lb of plastic',
    imageUrl: '🌊',
    category: 'donations',
    price: 200,
    stock: 999,
    featured: true,
    rarity: 'rare',
  },
];

export default function StorePage() {
  const router = useRouter();
  const { isHatched } = useEcoMonStore();
  const { user, addPoints } = useUserStore();
  
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showCheckout, setShowCheckout] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('all');

  useEffect(() => {
    if (!isHatched) {
      router.push('/dashboard');
    }
  }, [isHatched, router]);

  if (!isHatched || !user) {
    return null;
  }

  const handleAddToCart = (product: StoreProduct) => {
    const existingItem = cart.find((item) => item.product.id === product.id);
    
    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { product, quantity: 1 }]);
    }
    
    toast.success(`${product.name} added to cart!`);
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart(cart.filter((item) => item.product.id !== productId));
  };

  const handleCheckout = () => {
    const total = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    
    if (total > user.points) {
      toast.error('Not enough points!');
      return;
    }

    // Deduct points (negative value)
    addPoints(-total);
    setShowCheckout(true);
  };

  const handleCloseCheckout = () => {
    setShowCheckout(false);
    setCart([]);
  };

  const filteredProducts = activeCategory === 'all'
    ? mockProducts
    : mockProducts.filter((p) => p.category === activeCategory);

  const total = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <div className="min-h-screen pt-16">
      <Sidebar />
      
      <div className="lg:pl-64 p-4 lg:p-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                  <ShoppingBag className="w-8 h-8 text-pink-400" />
                  EcoStore
                </h1>
                <p className="text-white/60 mt-1">
                  Redeem your points for exclusive rewards
                </p>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10">
                <Star className="w-5 h-5 text-yellow-400" />
                <span className="text-white font-bold">{user.points}</span>
                <span className="text-white/60">points available</span>
              </div>
            </div>
          </motion.div>

          <div className="grid lg:grid-cols-4 gap-8">
            {/* Products Grid */}
            <div className="lg:col-span-3">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <Tabs defaultValue="all" onValueChange={setActiveCategory}>
                  <TabsList className="mb-6">
                    <TabsTrigger value="all">All Items</TabsTrigger>
                    {STORE_CATEGORIES.map((cat) => (
                      <TabsTrigger key={cat.id} value={cat.id}>
                        {cat.icon} {cat.name}
                      </TabsTrigger>
                    ))}
                  </TabsList>

                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredProducts.map((product, index) => (
                      <motion.div
                        key={product.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <ProductCard
                          product={product}
                          onAddToCart={handleAddToCart}
                          userPoints={user.points}
                        />
                      </motion.div>
                    ))}
                  </div>
                </Tabs>
              </motion.div>
            </div>

            {/* Cart Sidebar */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="sticky top-24"
              >
                <Cart
                  items={cart}
                  onRemoveItem={handleRemoveFromCart}
                  onCheckout={handleCheckout}
                  userPoints={user.points}
                />
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={showCheckout}
        onClose={handleCloseCheckout}
        items={cart}
        totalPoints={total}
        newBalance={user.points}
      />
    </div>
  );
}
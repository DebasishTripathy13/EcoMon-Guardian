'use client';

import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { StoreProduct } from '@/types/store';
import { Star, ShoppingCart } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ProductCardProps {
  product: StoreProduct;
  onAddToCart: (product: StoreProduct) => void;
  userPoints: number;
}

export function ProductCard({ product, onAddToCart, userPoints }: ProductCardProps) {
  const canAfford = userPoints >= product.price;
  const isOutOfStock = product.stock === 0;

  const rarityColors = {
    common: 'border-white/20',
    rare: 'border-blue-500/50',
    epic: 'border-purple-500/50',
    legendary: 'border-yellow-500/50',
  };

  const rarityGradients = {
    common: 'from-gray-500/10 to-slate-500/10',
    rare: 'from-blue-500/10 to-cyan-500/10',
    epic: 'from-purple-500/10 to-pink-500/10',
    legendary: 'from-yellow-500/10 to-orange-500/10',
  };

  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
    >
      <Card className={cn('overflow-hidden border-2', rarityColors[product.rarity])}>
        <div className={cn('h-40 bg-gradient-to-br flex items-center justify-center', rarityGradients[product.rarity])}>
          <span className="text-6xl">{product.imageUrl || '🎁'}</span>
        </div>
        <CardContent className="p-4">
          <div className="flex items-start justify-between mb-2">
            <h3 className="text-white font-semibold">{product.name}</h3>
            <Badge variant={product.rarity === 'legendary' ? 'gold' : product.rarity === 'epic' ? 'purple' : 'secondary'} className="capitalize">
              {product.rarity}
            </Badge>
          </div>
          <p className="text-white/60 text-sm mb-4 line-clamp-2">{product.description}</p>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-yellow-400" />
              <span className={cn('font-bold', canAfford ? 'text-white' : 'text-red-400')}>
                {product.price}
              </span>
            </div>
            <Button
              size="sm"
              onClick={() => onAddToCart(product)}
              disabled={!canAfford || isOutOfStock}
              className="gap-1"
            >
              <ShoppingCart className="w-4 h-4" />
              {isOutOfStock ? 'Sold Out' : canAfford ? 'Add' : 'Not Enough'}
            </Button>
          </div>
          
          {product.stock <= 5 && product.stock > 0 && (
            <p className="text-orange-400 text-xs mt-2">Only {product.stock} left!</p>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}

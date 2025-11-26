'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { CartItem } from '@/types/store';
import { Trash2, Star, ShoppingBag } from 'lucide-react';

interface CartProps {
  items: CartItem[];
  onRemoveItem: (productId: string) => void;
  onCheckout: () => void;
  userPoints: number;
}

export function Cart({ items, onRemoveItem, onCheckout, userPoints }: CartProps) {
  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const canCheckout = total > 0 && total <= userPoints;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ShoppingBag className="w-5 h-5" />
          Cart
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {items.length === 0 ? (
          <div className="text-center py-8">
            <ShoppingBag className="w-12 h-12 text-white/20 mx-auto mb-3" />
            <p className="text-white/60">Your cart is empty</p>
          </div>
        ) : (
          <AnimatePresence>
            {items.map((item) => (
              <motion.div
                key={item.product.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="flex items-center gap-4 p-3 rounded-lg bg-white/5"
              >
                <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center text-2xl">
                  {item.product.imageUrl || '🎁'}
                </div>
                <div className="flex-1">
                  <h4 className="text-white font-medium text-sm">{item.product.name}</h4>
                  <p className="text-white/60 text-xs">Qty: {item.quantity}</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 text-yellow-400" />
                    <span className="text-white font-medium text-sm">
                      {item.product.price * item.quantity}
                    </span>
                  </div>
                  <button
                    onClick={() => onRemoveItem(item.product.id)}
                    className="p-1 rounded hover:bg-white/10 text-white/60 hover:text-red-400 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        )}
      </CardContent>
      
      {items.length > 0 && (
        <CardFooter className="flex-col gap-4 border-t border-white/10 pt-4">
          <div className="flex items-center justify-between w-full">
            <span className="text-white/60">Total</span>
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-yellow-400" />
              <span className="text-white font-bold text-lg">{total}</span>
            </div>
          </div>
          <div className="flex items-center justify-between w-full text-sm">
            <span className="text-white/60">Your balance</span>
            <span className="text-white">{userPoints} pts</span>
          </div>
          <Button
            className="w-full"
            onClick={onCheckout}
            disabled={!canCheckout}
          >
            {!canCheckout && total > userPoints ? 'Not Enough Points' : 'Checkout'}
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}

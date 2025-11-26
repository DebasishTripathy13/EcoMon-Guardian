'use client';

import { motion } from 'framer-motion';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import type { CartItem } from '@/types/store';
import { CheckCircle, Star, ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  totalPoints: number;
  newBalance: number;
}

export function CheckoutModal({
  isOpen,
  onClose,
  items,
  totalPoints,
  newBalance,
}: CheckoutModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader className="text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring' }}
            className="mx-auto w-20 h-20 rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center mb-4"
          >
            <CheckCircle className="w-10 h-10 text-white" />
          </motion.div>
          <DialogTitle>Purchase Complete!</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Items Purchased */}
          <div className="bg-white/5 rounded-xl p-4 space-y-3">
            <p className="text-white/60 text-sm">Items purchased:</p>
            {items.map((item) => (
              <div key={item.product.id} className="flex items-center gap-3">
                <span className="text-2xl">{item.product.imageUrl || '🎁'}</span>
                <span className="text-white flex-1">{item.product.name}</span>
                <span className="text-white/60">x{item.quantity}</span>
              </div>
            ))}
          </div>

          {/* Points Summary */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-white/60">Points spent</span>
              <div className="flex items-center gap-1 text-red-400">
                <Star className="w-4 h-4" />
                <span>-{totalPoints}</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-white/60">New balance</span>
              <div className="flex items-center gap-1 text-white font-bold">
                <Star className="w-4 h-4 text-yellow-400" />
                <span>{newBalance}</span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-3">
            <Link href="/dashboard" className="w-full">
              <Button className="w-full" size="lg">
                <ArrowRight className="w-4 h-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
            <Button variant="outline" onClick={onClose} className="w-full">
              Continue Shopping
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { Leaf, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { useUserStore } from '@/stores/user-store';
import { useEcoMonStore } from '@/stores/ecomon-store';
import { cn } from '@/lib/utils';
import { NAVIGATION_ITEMS } from '@/lib/constants';
import { MobileNav } from './mobile-nav';

export function Navbar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user } = useUserStore();
  const { ecomon } = useEcoMonStore();
  
  const isLandingPage = pathname === '/';

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={cn(
        'fixed top-0 left-0 right-0 z-50 border-b border-white/10',
        isLandingPage ? 'bg-transparent' : 'bg-slate-900/80 backdrop-blur-xl'
      )}
    >
      <nav className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <motion.div
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.5 }}
            className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-emerald-500/25"
          >
            <Leaf className="w-6 h-6 text-white" />
          </motion.div>
          <span className="text-xl font-bold text-white hidden sm:block">
            EcoMon <span className="text-emerald-400">Guardian</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        {!isLandingPage && user && (
          <div className="hidden lg:flex items-center gap-1">
            {NAVIGATION_ITEMS.slice(0, 5).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                  pathname === item.href
                    ? 'bg-emerald-500/20 text-emerald-400'
                    : 'text-white/60 hover:text-white hover:bg-white/10'
                )}
              >
                {item.name}
              </Link>
            ))}
          </div>
        )}

        {/* Right Side */}
        <div className="flex items-center gap-3">
          {user && ecomon ? (
            <>
              {/* Points Display */}
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
                <span className="text-yellow-400">⭐</span>
                <span className="text-white font-medium">{user.points}</span>
              </div>
              
              {/* User Avatar */}
              <Link href="/dashboard" className="flex items-center gap-2">
                <Avatar className="h-9 w-9 border-2 border-emerald-500/50">
                  <AvatarFallback>{ecomon.name.charAt(0)}</AvatarFallback>
                </Avatar>
              </Link>
            </>
          ) : (
            <>
              {isLandingPage ? (
                <Link href="/dashboard">
                  <Button variant="glow" size="lg">
                    Start Your Journey
                  </Button>
                </Link>
              ) : (
                <Link href="/dashboard">
                  <Button>Get Started</Button>
                </Link>
              )}
            </>
          )}

          {/* Mobile Menu Button */}
          {!isLandingPage && (
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-white/10 transition-colors"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 text-white" />
              ) : (
                <Menu className="w-6 h-6 text-white" />
              )}
            </button>
          )}
        </div>
      </nav>

      {/* Mobile Navigation */}
      <MobileNav isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
    </motion.header>
  );
}

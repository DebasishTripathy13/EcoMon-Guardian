import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toast';
import { Navbar } from '@/components/layout/navbar';

export const metadata: Metadata = {
  title: 'EcoMon Guardian - AI-Powered Sustainability Companion',
  description: 'Adopt your AI-powered EcoMon companion that evolves through real-world sustainability actions. Complete eco-quests, chat, and earn rewards!',
  keywords: ['sustainability', 'eco-friendly', 'gamification', 'AI', 'environment'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="bg-slate-950 text-white antialiased font-sans">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Toaster />
      </body>
    </html>
  );
}

'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ParticleBackground } from '@/components/common/particle-background';
import { Footer } from '@/components/layout/footer';
import { MessageCircle, Brain, Sparkles, ShoppingBag, ArrowRight, Check } from 'lucide-react';

const features = [
  {
    icon: '🌱',
    title: 'Adopt Your EcoMon',
    description: 'Choose from Plant, Water, or Tech types and watch them evolve as you complete eco-quests.',
    color: 'from-emerald-500 to-green-500',
  },
  {
    icon: MessageCircle,
    title: 'AI-Powered Chat',
    description: 'Chat with your EcoMon for eco-tips, learning, and encouragement on your sustainability journey.',
    color: 'from-blue-500 to-purple-500',
  },
  {
    icon: Brain,
    title: 'Daily Quiz Challenge',
    description: 'Test your eco-knowledge with AI-generated quizzes. Earn points and build streaks!',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: '📸',
    title: 'Verify Eco-Actions',
    description: 'Upload photos of your eco-actions and let our AI verify them for bonus points.',
    color: 'from-orange-500 to-red-500',
  },
  {
    icon: Sparkles,
    title: 'Evolution System',
    description: 'Your EcoMon evolves through 3 stages based on your sustainable behavior.',
    color: 'from-yellow-500 to-orange-500',
  },
  {
    icon: ShoppingBag,
    title: 'EcoStore Rewards',
    description: 'Redeem your hard-earned points for exclusive rewards and real-world impact.',
    color: 'from-cyan-500 to-blue-500',
  },
];

const ecomonTypes = [
  { type: 'Plant', emoji: '🌱', evolution: ['🌱', '🌿', '🌳'], color: 'from-emerald-500 to-green-500' },
  { type: 'Water', emoji: '💧', evolution: ['💧', '🌊', '🐋'], color: 'from-blue-500 to-cyan-500' },
  { type: 'Tech', emoji: '⚡', evolution: ['⚡', '🔋', '🤖'], color: 'from-purple-500 to-pink-500' },
];

const steps = [
  { step: 1, title: 'Create Account', description: 'Sign up and choose your first EcoMon companion' },
  { step: 2, title: 'Complete Quests', description: 'Take daily eco-quests and verify your actions' },
  { step: 3, title: 'Earn & Evolve', description: 'Gain points, level up, and watch your EcoMon evolve' },
  { step: 4, title: 'Make Impact', description: 'Contribute to real environmental change' },
];

export default function LandingPage() {
  return (
    <div className="relative">
      <ParticleBackground />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/5 via-transparent to-transparent" />
        
        <div className="container mx-auto px-4 py-20 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Floating EcoMons */}
            <div className="flex justify-center gap-8 mb-8">
              {ecomonTypes.map((ecomon, index) => (
                <motion.div
                  key={ecomon.type}
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                  className="text-6xl"
                >
                  {ecomon.emoji}
                </motion.div>
              ))}
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="text-white">Your AI-Powered</span>
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-cyan-400 to-emerald-400">
                Eco Companion
              </span>
            </h1>

            <p className="text-xl text-white/70 max-w-2xl mx-auto mb-8">
              Adopt an EcoMon that evolves through your real-world sustainability actions. 
              Complete quests, chat with AI, take quizzes, and make a real environmental impact!
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/dashboard">
                <Button size="xl" variant="glow" className="group">
                  Start Your Journey
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="#features">
                <Button size="xl" variant="outline">
                  Learn More
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1.5 h-1.5 rounded-full bg-white/60"
            />
          </div>
        </motion.div>
      </section>

      {/* EcoMon Types Section */}
      <section className="py-20 bg-gradient-to-b from-transparent via-slate-900/50 to-transparent">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-white mb-4">Choose Your EcoMon</h2>
            <p className="text-white/60 max-w-xl mx-auto">
              Three unique types, each with their own personality and evolution path
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {ecomonTypes.map((ecomon, index) => (
              <motion.div
                key={ecomon.type}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className={`bg-gradient-to-br ${ecomon.color.replace('from-', 'from-').replace('to-', 'to-')}/10 border-white/10 hover:border-white/20 transition-all`}>
                  <CardContent className="p-8 text-center">
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="text-7xl mb-6"
                    >
                      {ecomon.emoji}
                    </motion.div>
                    <h3 className="text-2xl font-bold text-white mb-4">{ecomon.type} Type</h3>
                    <div className="flex justify-center items-center gap-4 mb-4">
                      {ecomon.evolution.map((emoji, i) => (
                        <span key={i} className="flex items-center">
                          <span className="text-3xl">{emoji}</span>
                          {i < ecomon.evolution.length - 1 && (
                            <ArrowRight className="w-4 h-4 text-white/40 ml-4" />
                          )}
                        </span>
                      ))}
                    </div>
                    <p className="text-white/60 text-sm">3-stage evolution path</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-white mb-4">Everything You Need</h2>
            <p className="text-white/60 max-w-xl mx-auto">
              A complete gamified sustainability platform with AI-powered features
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full hover:border-white/20 transition-all group">
                  <CardContent className="p-6">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                      {typeof feature.icon === 'string' ? (
                        <span className="text-2xl">{feature.icon}</span>
                      ) : (
                        <feature.icon className="w-7 h-7 text-white" />
                      )}
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                    <p className="text-white/60">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-gradient-to-b from-transparent via-slate-900/50 to-transparent">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-white mb-4">How It Works</h2>
            <p className="text-white/60 max-w-xl mx-auto">
              Start your eco-journey in just four simple steps
            </p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center text-2xl font-bold text-white mx-auto mb-4">
                    {step.step}
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">{step.title}</h3>
                  <p className="text-white/60">{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-emerald-500/50 to-transparent" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <Card className="bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 border-emerald-500/30">
              <CardContent className="p-12 text-center">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-7xl mb-6"
                >
                  🌍
                </motion.div>
                <h2 className="text-4xl font-bold text-white mb-4">
                  Ready to Make a Difference?
                </h2>
                <p className="text-white/70 max-w-xl mx-auto mb-8">
                  Join thousands of eco-guardians already making an impact. 
                  Your EcoMon is waiting for you!
                </p>
                <Link href="/dashboard">
                  <Button size="xl" variant="glow" className="group">
                    Start Your Journey Now
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>

                <div className="flex flex-wrap justify-center gap-6 mt-8">
                  {['Free to Start', 'AI-Powered', 'Real Impact', 'Fun & Engaging'].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-white/60">
                      <Check className="w-5 h-5 text-emerald-400" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

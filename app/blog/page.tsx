'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SPRING_BOUNCY, fadeInUp, staggerContainer } from '@/lib/motion-config';
import { ArrowRight, Mail } from 'lucide-react';

const categories = ['All', 'Robotics', 'AI & ML', 'AR/VR', 'Coding', 'Events', 'News'];

const posts = [
  {
    category: 'Robotics',
    title: 'How a Class 3 Student Built Her First Robot in 45 Minutes',
    excerpt: 'When 8-year-old Priya picked up her first Straw Bot Kit, she didn\'t know what a motor was. Forty-five minutes later, she was racing her robot across the classroom.',
    date: 'May 25, 2026',
    readTime: '4 min read',
    color: 'ember' as const,
  },
  {
    category: 'AI & ML',
    title: 'Why Every School Needs an AI Lab by 2027',
    excerpt: 'Artificial Intelligence isn\'t a future skill — it\'s a present necessity. Here\'s why forward-thinking schools are investing in AI education now.',
    date: 'May 20, 2026',
    readTime: '6 min read',
    color: 'plasma' as const,
  },
  {
    category: 'Events',
    title: 'Creonix Robotics Championship 2026: Registration Open',
    excerpt: 'The first-ever inter-school robotics competition powered by Creonix. 50+ schools. 500+ students. One champion.',
    date: 'May 18, 2026',
    readTime: '3 min read',
    color: 'signal' as const,
  },
  {
    category: 'Coding',
    title: 'From Scratch to Python: The Creonix Coding Journey',
    excerpt: 'Our curriculum takes students from visual block coding in Class 3 to building AI applications in Python by Class 10. Here\'s how the progression works.',
    date: 'May 15, 2026',
    readTime: '5 min read',
    color: 'signal' as const,
  },
  {
    category: 'AR/VR',
    title: 'Virtual Field Trips: How AR is Changing Science Education',
    excerpt: 'Imagine dissecting a frog without touching one. Or walking through the solar system in your classroom. AR/VR makes it possible.',
    date: 'May 10, 2026',
    readTime: '4 min read',
    color: 'aurora' as const,
  },
  {
    category: 'News',
    title: 'Creonix Partners with 15 New Schools Across Delhi NCR',
    excerpt: 'We\'re thrilled to announce our expansion into 15 new partner schools, bringing hands-on tech education to over 3,000 additional students.',
    date: 'May 5, 2026',
    readTime: '3 min read',
    color: 'ink-3' as const,
  },
];

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredPosts = posts.filter(
    (post) => activeCategory === 'All' || post.category === activeCategory
  );

  return (
    <>
      <main className="pt-32 pb-24" id="main-content">
        {/* Hero */}
        <section className="px-4 sm:px-6 mb-16 flex flex-col items-center justify-center min-h-[40vh] text-center">
          <motion.div variants={staggerContainer} initial="hidden" animate="visible">
            <motion.span className="label text-ink-3 block mb-6" variants={fadeInUp}>
              BLOG & INSIGHTS
            </motion.span>
            <motion.h1 className="display-xl text-ink-1 mb-6 max-w-4xl mx-auto" variants={fadeInUp}>
              Stories from the <span className="text-signal">lab.</span>
            </motion.h1>
            <motion.p className="body-lg text-ink-2 max-w-2xl mx-auto" variants={fadeInUp}>
              Updates, insights, and stories from Creonix classrooms across India.
            </motion.p>
          </motion.div>
        </section>

        {/* Filters */}
        <section className="px-4 sm:px-6 max-w-6xl mx-auto mb-16 overflow-x-auto pb-4 hide-scrollbar">
          <div className="flex items-center gap-3 w-max mx-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`relative px-5 py-2.5 rounded-full text-sm font-bold transition-colors duration-300 ${
                  activeCategory === cat
                    ? 'text-void'
                    : 'bg-depth-3 text-ink-3 hover:text-ink-1'
                }`}
              >
                {activeCategory === cat && (
                  <motion.div
                    layoutId="activeFilter"
                    className="absolute inset-0 bg-signal rounded-full"
                    transition={SPRING_BOUNCY}
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Grid */}
        <section className="px-4 sm:px-6 max-w-6xl mx-auto mb-32 min-h-[600px]">
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            <AnimatePresence mode="popLayout">
              {filteredPosts.map((post, i) => (
                <motion.div
                  layout
                  key={post.title}
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: 20 }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  className="group relative bg-depth-3 border border-wire rounded-2xl overflow-hidden hover:border-wire-lit hover:-translate-y-1 transition-all duration-300 flex flex-col"
                >
                  <div className={`h-1 w-full bg-${post.color}`} />
                  <div className="p-8 flex flex-col flex-1">
                    <div className="mb-4">
                      <span className={`inline-flex px-2.5 py-1 rounded-md text-[10px] font-mono uppercase tracking-wider bg-${post.color}/10 text-${post.color} border border-${post.color}/20`}>
                        {post.category}
                      </span>
                    </div>
                    
                    <h3 className="text-xl font-display font-bold text-ink-1 mb-3 group-hover:text-signal transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="body-md text-ink-2 mb-8 line-clamp-3 flex-1">
                      {post.excerpt}
                    </p>
                    
                    <div className="flex items-center justify-between mt-auto pt-6 border-t border-wire">
                      <div className="text-xs font-mono text-ink-3">
                        {post.date} · {post.readTime}
                      </div>
                      <ArrowRight className="w-4 h-4 text-ink-3 group-hover:text-signal group-hover:translate-x-1 transition-all" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </section>

        {/* Newsletter CTA */}
        <section className="px-4 sm:px-6 max-w-4xl mx-auto">
          <div className="bg-depth-3 border border-wire rounded-3xl p-8 md:p-12 text-center">
            <h2 className="text-2xl md:text-3xl font-display font-bold text-ink-1 mb-3">
              Stay updated with Creonix
            </h2>
            <p className="text-ink-2 mb-8">Join 500+ educators and parents.</p>
            
            <form className="max-w-md mx-auto flex flex-col sm:flex-row gap-3" onSubmit={(e) => e.preventDefault()}>
              <div className="relative flex-1">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-ink-3" />
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  required
                  className="w-full bg-depth-2 border border-wire rounded-xl pl-12 pr-4 py-3 text-ink-1 focus:outline-none focus:border-signal/50 transition-colors"
                />
              </div>
              <button type="submit" className="bg-signal text-void font-bold px-6 py-3 rounded-xl hover:bg-signal-dim transition-colors shrink-0">
                Subscribe
              </button>
            </form>
          </div>
        </section>
      </main>
    </>
  );
}

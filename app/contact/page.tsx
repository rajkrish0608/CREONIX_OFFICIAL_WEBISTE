'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SPRING_BOUNCY, fadeInUp, staggerContainer } from '@/lib/motion-config';
import { Mail, Phone, MapPin, Send, ChevronDown, Check } from 'lucide-react';

const faqs = [
  {
    q: 'How much does a lab setup cost?',
    a: 'Our lab setup costs vary based on school size and kit requirements. We offer flexible pricing starting from ₹2,00,000 for a basic robotics lab. Contact us for a customized quote.',
  },
  {
    q: 'Do teachers need technical training?',
    a: 'No! Our trained instructors conduct all sessions. Teachers are welcome to observe and learn, but they don\'t need any prior technical knowledge.',
  },
  {
    q: 'What space is required for a lab?',
    a: 'A standard classroom (400-600 sq ft) works perfectly. We design the lab layout to fit your available space and provide all furniture and equipment.',
  },
  {
    q: 'How often are sessions conducted?',
    a: 'Typically 2-3 sessions per week per class, each lasting 45-60 minutes. We customize the schedule to fit your school timetable.',
  },
  {
    q: 'Are the kits safe for young children?',
    a: 'Absolutely. Each kit is designed for a specific age group. Younger students (Class 1-4) use kits with no sharp parts, no soldering, and no small swallowable components.',
  },
  {
    q: 'Can we start with a trial?',
    a: 'Yes! We offer a free 2-week trial program. We\'ll set up a temporary station and conduct demo sessions so you can see student engagement firsthand.',
  },
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <main className="pt-32 pb-24" id="main-content">
        {/* Hero */}
        <section className="px-4 sm:px-6 mb-20 flex flex-col items-center justify-center min-h-[40vh] text-center">
          <motion.div variants={staggerContainer} initial="hidden" animate="visible">
            <motion.span className="label text-ink-3 block mb-6" variants={fadeInUp}>
              GET IN TOUCH
            </motion.span>
            <motion.h1 className="display-xl text-ink-1 mb-8 max-w-4xl mx-auto" variants={fadeInUp}>
              Let&apos;s build your school&apos;s <span className="text-signal">future lab.</span>
            </motion.h1>
            <motion.p className="body-lg text-ink-2 max-w-2xl mx-auto" variants={fadeInUp}>
              Whether you&apos;re a school administrator, parent, or curious student — we&apos;d love to hear from you.
            </motion.p>
          </motion.div>
        </section>

        {/* Contact Grid */}
        <section className="px-4 sm:px-6 max-w-6xl mx-auto mb-32">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            
            {/* Form */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, ...SPRING_BOUNCY }}
              className="bg-depth-3 border border-[rgba(255,255,255,0.06)] rounded-3xl p-8 md:p-10 relative overflow-hidden"
            >
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form 
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-6 relative z-10"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-ink-2">Full Name *</label>
                        <input required type="text" className="w-full bg-depth-2 border border-wire rounded-lg px-4 py-3 text-ink-1 focus:outline-none focus:border-signal/50 transition-colors" placeholder="John Doe" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-ink-2">Email Address *</label>
                        <input required type="email" className="w-full bg-depth-2 border border-wire rounded-lg px-4 py-3 text-ink-1 focus:outline-none focus:border-signal/50 transition-colors" placeholder="john@school.edu" />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-ink-2">Phone Number</label>
                        <input type="tel" className="w-full bg-depth-2 border border-wire rounded-lg px-4 py-3 text-ink-1 focus:outline-none focus:border-signal/50 transition-colors" placeholder="+91 98XXX XXXXX" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-ink-2">School Name</label>
                        <input type="text" className="w-full bg-depth-2 border border-wire rounded-lg px-4 py-3 text-ink-1 focus:outline-none focus:border-signal/50 transition-colors" placeholder="Delhi Public School" />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-ink-2">Interested In</label>
                        <select className="w-full bg-depth-2 border border-wire rounded-lg px-4 py-3 text-ink-1 focus:outline-none focus:border-signal/50 transition-colors appearance-none">
                          <option>Lab Setup</option>
                          <option>Demo Session</option>
                          <option>Partnership</option>
                          <option>Student Enrollment</option>
                          <option>Other</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-ink-2">Grade / Class</label>
                        <select className="w-full bg-depth-2 border border-wire rounded-lg px-4 py-3 text-ink-1 focus:outline-none focus:border-signal/50 transition-colors appearance-none">
                          <option>Class 1-4</option>
                          <option>Class 5-8</option>
                          <option>Class 9-12</option>
                          <option>Multiple Classes</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-ink-2">Message *</label>
                      <textarea required rows={4} className="w-full bg-depth-2 border border-wire rounded-lg px-4 py-3 text-ink-1 focus:outline-none focus:border-signal/50 transition-colors resize-none" placeholder="How can we help you?" />
                    </div>

                    <button type="submit" className="w-full bg-signal text-void font-bold py-4 rounded-xl hover:bg-signal-dim transition-colors flex items-center justify-center gap-2">
                      <Send className="w-5 h-5" />
                      Send Message
                    </button>
                  </motion.form>
                ) : (
                  <motion.div 
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 bg-depth-3 z-20"
                  >
                    <motion.div 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2, type: 'spring' }}
                      className="w-20 h-20 bg-signal/10 text-signal rounded-full flex items-center justify-center mb-6"
                    >
                      <Check className="w-10 h-10" />
                    </motion.div>
                    <h3 className="text-2xl font-display font-bold text-ink-1 mb-2">Message sent!</h3>
                    <p className="text-ink-2">We&apos;ll get back to you within 24 hours.</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Info Cards */}
            <div className="space-y-4">
              {[
                { icon: Mail, title: 'hello@creonix.in', desc: 'We respond within 24 hours' },
                { icon: Phone, title: '+91 98XXX XXXXX', desc: 'Mon-Sat, 9 AM - 6 PM IST' },
                { icon: MapPin, title: 'Creonix Technologies Pvt Ltd', desc: 'New Delhi, India' },
              ].map((info, i) => {
                const Icon = info.icon;
                return (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + (i * 0.1), ...SPRING_BOUNCY }}
                    className="bg-depth-3 border border-wire rounded-2xl p-6 flex items-center gap-6"
                  >
                    <div className="w-12 h-12 rounded-full bg-signal/10 flex items-center justify-center text-signal shrink-0">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-ink-1">{info.title}</h4>
                      <p className="text-sm text-ink-3">{info.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

          </div>
        </section>

        {/* FAQs */}
        <section className="px-4 sm:px-6 max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="display-lg text-ink-1">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-depth-3 border border-wire rounded-2xl overflow-hidden"
              >
                <button 
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                >
                  <span className="font-bold text-ink-1 text-lg pr-8">{faq.q}</span>
                  <motion.div
                    animate={{ rotate: openFaq === i ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="text-ink-3 shrink-0"
                  >
                    <ChevronDown className="w-5 h-5" />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="px-6 pb-6 text-ink-2">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}

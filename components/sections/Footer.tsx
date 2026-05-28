'use client';

import { motion } from 'motion/react';
import { fadeInUp, staggerContainer } from '@/lib/motion-config';
import { Globe, MessageCircle, Heart, Play } from 'lucide-react';

const socialLinks = [
  { icon: Globe, href: '#', label: 'Website' },
  { icon: MessageCircle, href: '#', label: 'Twitter' },
  { icon: Heart, href: '#', label: 'Instagram' },
  { icon: Play, href: '#', label: 'YouTube' },
];

const columns = [
  {
    title: 'Programs',
    links: [
      { label: 'Robotics Lab', href: '/programs' },
      { label: 'AR/VR Lab', href: '/programs' },
      { label: 'AI & ML', href: '/programs' },
      { label: 'Coding Lab', href: '/programs' },
      { label: 'Drone Tech', href: '/programs' },
      { label: '3D Design Lab', href: '/programs' },
    ],
  },
  {
    title: 'Parents',
    links: [
      { label: 'Our Programs', href: '/programs' },
      { label: 'FAQs', href: '/contact' },
      { label: 'Blog', href: '/blog' },
      { label: 'Contact Us', href: '/contact' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '/about' },
      { label: 'Contact', href: '/contact' },
      { label: 'Blog', href: '/blog' },
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Service', href: '#' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative bg-depth-2 border-t border-[rgba(255,255,255,0.06)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-20">
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Brand Column */}
          <motion.div className="sm:col-span-2 lg:col-span-1" variants={fadeInUp} custom={0}>
            <h3 className="text-xl font-bold font-display text-ink-1 tracking-tight mb-3">
              CREONIX
            </h3>
            <p className="body-md text-ink-3 mb-6 max-w-xs">
              The future of learning, today.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="p-2 rounded-lg text-ink-3 hover:text-ink-1 hover:bg-depth-4 transition-all duration-200"
                >
                  <Icon className="w-[18px] h-[18px]" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Link Columns */}
          {columns.map((col, i) => (
            <motion.div key={i} variants={fadeInUp} custom={i + 1}>
              <h4 className="label text-ink-3 mb-4">{col.title.toUpperCase()}</h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-ink-3 hover:text-ink-1 transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[rgba(255,255,255,0.06)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-ink-4">
            © 2026 Creonix Technologies Pvt Ltd · All rights reserved
          </p>
          <p className="text-xs text-ink-4">
            Dark mode only. By design.
          </p>
        </div>
      </div>
    </footer>
  );
}

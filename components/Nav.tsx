'use client';

import Link from 'next/link';
import { assets, languages } from '@/lib/content';
import { useLanguage } from '@/components/LanguageProvider';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const Nav = () => {
  const { language, t } = useLanguage();
  const { nav } = t;
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const updateHeaderState = () => {
      setIsScrolled(window.scrollY > 18);
    };

    updateHeaderState();
    window.addEventListener('scroll', updateHeaderState, { passive: true });

    return () => window.removeEventListener('scroll', updateHeaderState);
  }, []);

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 overflow-hidden border-b py-4 backdrop-blur-xl transition-all duration-500 ${
        isScrolled
          ? 'border-white/15 bg-[rgba(0,0,0,0.82)] shadow-[0_18px_55px_rgba(0,0,0,0.48)]'
          : 'border-white/10 bg-black/70 shadow-[0_12px_40px_rgba(0,0,0,0.35)]'
      }`}
    >
      <video
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
        src={assets.heroVideo}
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,_rgba(0,0,0,0.92),_rgba(0,0,0,0.72),_rgba(0,0,0,0.9))]" />
      <div
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-px origin-center bg-[linear-gradient(90deg,_transparent,_rgba(53,118,243,0.92),_rgba(66,200,209,0.78),_transparent)] transition-all duration-700 ${
          isScrolled ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
        }`}
      />
      <div
        className={`pointer-events-none absolute inset-x-8 bottom-0 h-8 bg-[radial-gradient(ellipse_at_center,_rgba(53,118,243,0.28),_transparent_70%)] blur-xl transition-opacity duration-700 ${
          isScrolled ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-lg font-semibold"
        >
          <Link href="#home" className="inline-flex items-center text-white">
            <span>{nav.brand.slice(0, -1)}</span>
            <span className="text-blue">.</span>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
          className="hidden items-center gap-7 rounded-full border border-white/10 bg-black/25 px-5 py-2 backdrop-blur-xl md:flex"
        >
          {nav.links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white/75 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue"
            >
              {link.label}
            </Link>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
          className="flex items-center gap-1 rounded-full border border-white/10 bg-black/30 p-1 backdrop-blur-xl"
          aria-label={nav.languageLabel}
        >
          {languages.map((item) => (
            <Link
              key={item.code}
              href={item.href}
              className={`inline-flex h-8 min-w-9 items-center justify-center rounded-full px-3 text-xs font-semibold ${
                language === item.code ? 'bg-blue text-black' : 'text-white/70 hover:text-white'
              }`}
              aria-current={language === item.code ? 'page' : undefined}
              title={item.name}
            >
              {item.label}
            </Link>
          ))}
        </motion.div>
      </div>
    </nav>
  );
};

export default Nav;

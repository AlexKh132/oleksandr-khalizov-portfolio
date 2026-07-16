'use client';

import Link from 'next/link';
import { useLanguage } from '@/components/LanguageProvider';
import { motion } from 'framer-motion';

const Footer = () => {
  const { t } = useLanguage();
  const { footer } = t;

  return (
    <footer className="mx-auto mt-20 max-w-6xl px-6 pb-16 md:px-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="flex flex-col gap-6 border-t border-white/10 pt-6 text-sm text-white/70 md:flex-row md:items-center md:justify-between"
      >
        <p>{footer.left}</p>
        <div className="flex flex-wrap items-center gap-4">
          {footer.links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
              className="text-white/70 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </motion.div>
    </footer>
  );
};

export default Footer;

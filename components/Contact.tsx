'use client';

import Link from 'next/link';
import { useLanguage } from '@/components/LanguageProvider';
import { motion } from 'framer-motion';

const Contact = () => {
  const { t } = useLanguage();
  const { contact } = t;

  return (
    <section id="contact" className="mx-auto mt-20 max-w-6xl px-6 md:px-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="relative overflow-hidden rounded-[38px] border border-white/10 bg-panel p-10 shadow-soft"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(53,118,243,0.18),_transparent_24%),radial-gradient(circle_at_bottom_right,_rgba(66,200,209,0.14),_transparent_24%)] opacity-70" />
        <div className="relative grid gap-8 md:grid-cols-[1.6fr_1fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/70">{contact.eyebrow}</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white md:text-[34px]">{contact.heading}</h2>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/70">{contact.body}</p>
          </div>
          <div className="flex flex-col items-start gap-4">
            <Link
              href={contact.primaryCta.href}
              className="inline-flex w-full items-center justify-center rounded-full bg-blue px-6 py-3 text-sm font-semibold text-black transition hover:bg-blue2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue"
            >
              {contact.primaryCta.label}
            </Link>
            <Link
              href={contact.secondaryCta.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-full items-center justify-center rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue"
            >
              {contact.secondaryCta.label}
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;

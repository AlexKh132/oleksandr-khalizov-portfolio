'use client';

import Image from 'next/image';
import Link from 'next/link';
import { assets } from '@/lib/content';
import { useLanguage } from '@/components/LanguageProvider';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  const { t } = useLanguage();
  const { hero } = t;

  return (
    <section id="home" className="relative overflow-hidden pb-28 pt-10">
      <video
        className="absolute inset-0 h-full w-full object-cover opacity-45"
        src={assets.heroVideo}
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,_rgba(0,0,0,0.92)_0%,_rgba(0,0,0,0.74)_48%,_rgba(0,0,0,0.45)_100%)]" />
      <div className="absolute inset-x-0 top-0 h-96 bg-[radial-gradient(circle_at_top_right,_rgba(53,118,243,0.24),_transparent_42%),radial-gradient(circle_at_top_left,_rgba(66,200,209,0.16),_transparent_36%)] opacity-80" />
      <div className="relative mx-auto max-w-6xl px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr]"
        >
          <div>
            <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/10 bg-black/35 px-4 py-2 text-sm text-white/75 backdrop-blur-xl">
              <span className="flex h-2.5 w-2.5 rounded-full bg-blue animate-pulse" aria-hidden="true" />
              <span>{hero.badge}</span>
            </div>
            <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-white md:text-6xl">
              {hero.titlePrefix} <span className="text-blue">{hero.highlighted}</span> {hero.titleSuffix}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/75">
              {hero.subtitle}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {hero.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/10 bg-black/30 px-4 py-2 text-sm text-white/75 backdrop-blur-xl"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                href={hero.primaryCta.href}
                className="group inline-flex items-center justify-center rounded-full bg-blue px-6 py-3 text-sm font-semibold text-black transition hover:bg-blue2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue"
              >
                {hero.primaryCta.label}
                <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-1" aria-hidden="true" />
              </Link>
              <Link
                href={hero.secondaryCta.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-white/10 bg-black/30 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue"
              >
                {hero.secondaryCta.label}
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[540px] lg:ml-auto">
            <div className="absolute inset-6 rounded-[32px] bg-blue/20 blur-3xl" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-black/35 p-4 shadow-soft backdrop-blur-xl">
              <Image
                src={assets.heroMockup}
                alt={hero.visualLabel}
                width={728}
                height={403}
                priority
                className="h-auto w-full rounded-[18px]"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

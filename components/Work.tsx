'use client';

import WorkCard from '@/components/WorkCard';
import { useLanguage } from '@/components/LanguageProvider';
import { motion } from 'framer-motion';

const Work = () => {
  const { t } = useLanguage();
  const { work } = t;

  return (
    <section id="work" className="mx-auto mt-20 max-w-6xl px-6 md:px-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="grid gap-12"
      >
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/70">{work.label}</p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white md:text-[34px]">{work.heading}</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {work.cards.map((card) => (
            <WorkCard key={card.title} {...card} />
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Work;

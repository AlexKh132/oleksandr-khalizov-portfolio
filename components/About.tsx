'use client';

import CodeWindow from '@/components/CodeWindow';
import { useLanguage } from '@/components/LanguageProvider';
import { motion } from 'framer-motion';

const About = () => {
  const { t } = useLanguage();
  const { about } = t;

  return (
    <section className="mx-auto mt-12 max-w-6xl px-6 md:mt-14 md:px-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr]"
      >
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/70">
            {about.label}
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white md:text-[34px]">
            {about.heading}
          </h2>
          <div className="mt-6 space-y-6 text-base leading-relaxed text-white/70">
            <p>{about.paragraph1}</p>
            <p>{about.paragraph2}</p>
          </div>
        </div>
        <CodeWindow />
      </motion.div>
    </section>
  );
};

export default About;

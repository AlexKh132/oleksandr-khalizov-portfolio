'use client';

import { useLanguage } from '@/components/LanguageProvider';
import { motion } from 'framer-motion';

const Process = () => {
  const { t } = useLanguage();
  const { process } = t;

  return (
    <section id="process" className="mx-auto mt-20 max-w-6xl px-6 md:px-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="grid gap-12"
      >
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/70">{process.label}</p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white md:text-[34px]">{process.heading}</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {process.steps.map((step) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="rounded-3xl border border-white/10 bg-panel p-6 shadow-soft"
            >
              <div className="text-sm font-semibold text-blue">{step.number}</div>
              <h3 className="mt-4 text-xl font-semibold text-white">{step.title}</h3>
              <p className="mt-3 text-base leading-relaxed text-white/70">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Process;

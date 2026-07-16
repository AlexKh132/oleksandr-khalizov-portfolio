'use client';

import { MapPin, Clock, Briefcase } from 'lucide-react';
import { useLanguage } from '@/components/LanguageProvider';
import { motion } from 'framer-motion';

const iconMap = {
  'map-pin': MapPin,
  clock: Clock,
  briefcase: Briefcase,
};

const FloatingStats = () => {
  const { t } = useLanguage();
  const { stats } = t;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className="mx-auto mt-[-3rem] max-w-6xl px-6 md:px-8"
    >
      <div className="grid gap-4 rounded-[38px] border border-white/10 bg-panel p-5 shadow-soft backdrop-blur-xl md:grid-cols-3">
        {stats.map((item) => {
          const Icon = iconMap[item.icon as keyof typeof iconMap];
          return (
            <div key={item.title} className="flex items-start gap-4 rounded-3xl border border-white/10 bg-white/5 p-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-iconBg text-blue">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-white">{item.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-white/70">{item.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default FloatingStats;

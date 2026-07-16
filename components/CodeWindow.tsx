'use client';

import { useLanguage } from '@/components/LanguageProvider';
import { motion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';

const CodeWindow = () => {
  const { t } = useLanguage();
  const fullCode = useMemo(() => t.about.codeWindow.join('\n'), [t.about.codeWindow]);
  const [visibleCount, setVisibleCount] = useState(fullCode.length);
  const [isResetting, setIsResetting] = useState(false);
  const lines = fullCode.slice(0, visibleCount).split('\n').map((code, index, list) => ({
    code,
    color: index === 0 || index === list.length - 2 ? 'text-sky-300' : index === list.length - 1 ? 'text-white/70' : 'text-white',
  }));
  const shouldShowCaret = visibleCount < fullCode.length && !isResetting;

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      setVisibleCount(fullCode.length);
      return undefined;
    }

    setVisibleCount(0);
    setIsResetting(false);
  }, [fullCode]);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      return undefined;
    }

    if (visibleCount < fullCode.length) {
      const timeout = window.setTimeout(() => {
        setVisibleCount((currentCount) => Math.min(currentCount + 1, fullCode.length));
      }, visibleCount === 0 ? 420 : 22);

      return () => window.clearTimeout(timeout);
    }

    const holdTimeout = window.setTimeout(() => {
      setIsResetting(true);
    }, 2600);

    return () => window.clearTimeout(holdTimeout);
  }, [fullCode.length, visibleCount]);

  useEffect(() => {
    if (!isResetting) {
      return undefined;
    }

    const resetTimeout = window.setTimeout(() => {
      setVisibleCount(0);
      setIsResetting(false);
    }, 240);

    return () => window.clearTimeout(resetTimeout);
  }, [isResetting]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className="rounded-[28px] border border-white/10 bg-[#050607] p-5 shadow-soft md:p-7"
    >
      <div className="mb-4 flex items-center gap-2">
        <span className="h-3 w-3 rounded-full bg-[#ff5f56]" aria-hidden="true" />
        <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" aria-hidden="true" />
        <span className="h-3 w-3 rounded-full bg-[#27c93f]" aria-hidden="true" />
      </div>
      <div
        className={`min-h-[264px] font-mono text-sm leading-8 text-white/80 transition-opacity duration-200 md:text-[15px] ${
          isResetting ? 'opacity-0' : 'opacity-100'
        }`}
        aria-label="Profile code"
      >
        {lines.map((line, index) => {
          const isLastLine = index === lines.length - 1;

          return (
            <pre key={`${index}-${line.code}`} className={`${line.color} whitespace-pre-wrap`}>
              {line.code}
              {isLastLine && shouldShowCaret ? (
                <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-blue" aria-hidden="true" />
              ) : null}
            </pre>
          );
        })}
      </div>
    </motion.div>
  );
};

export default CodeWindow;

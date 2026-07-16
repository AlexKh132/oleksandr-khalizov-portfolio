'use client';

import { createContext, useContext, useEffect, useMemo } from 'react';
import { content, type LanguageCode, type SiteContent } from '@/lib/content';

type LanguageContextValue = {
  language: LanguageCode;
  t: SiteContent;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export const LanguageProvider = ({
  children,
  initialLanguage = 'en',
}: {
  children: React.ReactNode;
  initialLanguage?: LanguageCode;
}) => {
  useEffect(() => {
    document.documentElement.lang = initialLanguage;
  }, [initialLanguage]);

  const value = useMemo(
    () => ({
      language: initialLanguage,
      t: content[initialLanguage],
    }),
    [initialLanguage],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => {
  const value = useContext(LanguageContext);

  if (!value) {
    throw new Error('useLanguage must be used inside LanguageProvider');
  }

  return value;
};

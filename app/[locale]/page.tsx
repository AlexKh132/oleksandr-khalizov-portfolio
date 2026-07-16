import { notFound } from 'next/navigation';
import HomePage from '@/components/HomePage';
import { content, type LanguageCode } from '@/lib/content';

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'de' }, { locale: 'ru' }];
}

export default function LocalizedPage({ params }: { params: { locale: string } }) {
  if (!(params.locale in content)) {
    notFound();
  }

  return <HomePage language={params.locale as LanguageCode} />;
}

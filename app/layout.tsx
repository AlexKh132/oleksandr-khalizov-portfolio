import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  title: 'Oleksandr Khalizov - Frontend & React Native Engineer',
  description:
    'Frontend & React Native Engineer based in Vienna, Austria. React, Next.js, TypeScript, Expo, GraphQL. Available as an international B2B contractor.',
  openGraph: {
    title: 'Oleksandr Khalizov - Frontend & React Native Engineer',
    description:
      'Frontend & React Native Engineer based in Vienna, Austria. React, Next.js, TypeScript, Expo, GraphQL. Available as an international B2B contractor.',
    images: [{ url: '/Block2.jpg', width: 1200, height: 630, alt: 'Portfolio preview' }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-black text-white">{children}</body>
    </html>
  );
}

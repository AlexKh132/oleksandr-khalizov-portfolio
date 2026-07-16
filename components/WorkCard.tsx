'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface WorkCardProps {
  title: string;
  role: string;
  description: string;
  tags: readonly string[];
  image?: string;
  imageAlt?: string;
  cta: {
    label: string;
    href: string;
  };
  secondaryCta?: {
    label: string;
    href: string;
  };
}

const WorkCard = ({ title, role, description, tags, image, imageAlt, cta, secondaryCta }: WorkCardProps) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`group overflow-hidden rounded-[28px] border border-white/10 bg-panel shadow-soft transition hover:-translate-y-0.5 hover:border-white/20 ${
        image ? '' : 'p-8'
      }`}
    >
      {image ? (
        <div className="relative aspect-[16/9] overflow-hidden border-b border-white/10 bg-white/5">
          <Image
            src={image}
            alt={imageAlt ?? title}
            width={650}
            height={366}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
          />
        </div>
      ) : null}
      <div className={`flex flex-col gap-4 ${image ? 'p-8' : ''}`}>
        <div>
          <h3 className="text-2xl font-semibold text-white">{title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-white/70">{role}</p>
        </div>
        <p className="text-base leading-relaxed text-white/70">{description}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span key={tag} className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/70">
              {tag}
            </span>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
          <Link
            href={cta.href}
            target={cta.href.startsWith('http') ? '_blank' : undefined}
            rel={cta.href.startsWith('http') ? 'noreferrer' : undefined}
            className="inline-flex items-center text-sm font-semibold text-blue transition hover:text-blue2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue"
          >
            {cta.label}
            <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
          </Link>
          {secondaryCta ? (
            <Link
              href={secondaryCta.href}
              target={secondaryCta.href.startsWith('http') ? '_blank' : undefined}
              rel={secondaryCta.href.startsWith('http') ? 'noreferrer' : undefined}
              className="text-xs font-semibold text-white/45 transition hover:text-white/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue"
            >
              {secondaryCta.label}
            </Link>
          ) : null}
        </div>
      </div>
    </motion.article>
  );
};

export default WorkCard;

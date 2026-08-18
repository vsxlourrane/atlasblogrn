'use client';

import Image from 'next/image';
import Link from 'next/link';

interface BlogCardProps {
  slug: string;
  title: string;
  description: string;
  image: string;
  date: string;
  tags: string[];
}

export function BlogCard({ slug, title, description, image, date, tags }: BlogCardProps) {
  return (
    <article className="group rounded-2xl overflow-hidden bg-creme transition-all">
      <Link href={`/blog/${slug}`}>
        <div className="relative aspect-4/3 bg-areia overflow-hidden">
          <Image
            src={image || '/images/blog/default.webp'}
            alt={title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-700"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            loading="lazy"
            quality={80}
            placeholder="empty" 
          />
        </div>
        <div className="p-6">
          <div className="flex items-center gap-3 mb-3">
            {tags && tags.length > 0 && (
              <span className="text-[10px] uppercase tracking-widest text-atlantico font-semibold">
                {tags[0]}
              </span>
            )}
            <span className="text-xs text-muted-foreground">
              {new Date(date).toLocaleDateString('pt-BR', {
                day: 'numeric',
                month: 'short',
                year: 'numeric',
              })}
            </span>
          </div>
          <h3 className="font-serif text-2xl text-expresso group-hover:text-ouro transition-colors leading-snug">
            {title}
          </h3>
          <p className="text-sm text-muted-foreground mt-2 line-clamp-3 leading-relaxed">
            {description}
          </p>
        </div>
      </Link>
    </article>
  );
}
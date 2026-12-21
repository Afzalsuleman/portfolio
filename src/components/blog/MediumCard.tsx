import type { MediumPost } from '@/lib/medium';

import ArrowRight from '../svgs/ArrowRight';

export function MediumCard({ post }: { post: MediumPost }) {
  const formattedDate = post.date
    ? new Date(post.date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    : '';

  return (
    <a
      href={post.url}
      target="_blank"
      rel="noopener noreferrer"
      className="writing-card group flex h-full flex-col overflow-hidden rounded-xl outline-none"
    >
      <div className="relative aspect-video overflow-hidden">
        {post.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={post.image}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
          />
        ) : (
          <div className="from-brand/30 to-brand/5 h-full w-full bg-gradient-to-br" />
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
        <span className="absolute bottom-3 left-3 rounded-sm bg-black/55 px-2 py-0.5 text-xs font-medium text-white backdrop-blur-sm">
          Medium
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        {post.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {post.tags.map((tag) => (
              <span key={tag} className="tech-chip capitalize">
                {tag.replace(/-/g, ' ')}
              </span>
            ))}
          </div>
        )}
        <h2 className="group-hover:text-brand text-lg leading-snug font-semibold transition-colors">
          {post.title}
        </h2>
        {post.summary && (
          <p className="text-muted-foreground line-clamp-3 text-sm leading-relaxed">
            {post.summary}
          </p>
        )}
        <div className="text-muted-foreground mt-auto flex items-center justify-between pt-2 text-sm">
          <span>{formattedDate}</span>
          <span className="writing-cta text-brand inline-flex items-center gap-1 font-semibold">
            Read on Medium
            <ArrowRight className="size-4" />
          </span>
        </div>
      </div>
    </a>
  );
}

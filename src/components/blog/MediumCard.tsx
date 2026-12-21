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
      className="card-hover group border-border bg-card flex h-full flex-col overflow-hidden rounded-xl border"
    >
      {post.image && (
        <div className="relative aspect-video overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={post.image}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </div>
      )}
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
        <h2 className="text-lg leading-snug font-semibold">{post.title}</h2>
        {post.summary && (
          <p className="text-muted-foreground line-clamp-3 text-sm leading-relaxed">
            {post.summary}
          </p>
        )}
        <div className="text-muted-foreground mt-auto flex items-center justify-between pt-2 text-sm">
          <span>{formattedDate}</span>
          <span className="inline-flex items-center gap-1 font-medium">
            Read on Medium
            <ArrowRight className="size-4" />
          </span>
        </div>
      </div>
    </a>
  );
}

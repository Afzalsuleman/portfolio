import { BlogPostPreview } from '@/types/blog';
import { Link } from 'next-view-transitions';
import Image from 'next/image';

import ArrowRight from '../svgs/ArrowRight';

interface BlogCardProps {
  post: BlogPostPreview;
}

export function BlogCard({ post }: BlogCardProps) {
  const { slug, frontmatter } = post;
  const { title, description, image, tags, date } = frontmatter;

  const formattedDate = new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <Link
      href={`/blog/${slug}`}
      className="card-hover group border-border bg-card flex h-full flex-col overflow-hidden rounded-xl border"
    >
      {/* Thumbnail (skipped when the post has no image) */}
      {image && (
        <div className="relative aspect-video overflow-hidden">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </div>
      )}

      {/* Body */}
      <div className="flex flex-1 flex-col gap-3 p-5">
        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {tags.slice(0, 3).map((tag) => (
            <span key={tag} className="tech-chip capitalize">
              {tag}
            </span>
          ))}
          {tags.length > 3 && (
            <span className="tech-chip">+{tags.length - 3}</span>
          )}
        </div>

        <h3 className="group-hover:text-brand line-clamp-2 text-base leading-snug font-semibold tracking-tight transition-colors">
          {title}
        </h3>
        <p className="text-muted-foreground line-clamp-2 text-sm leading-relaxed">
          {description}
        </p>

        {/* Footer row */}
        <div className="mt-auto flex items-center justify-between pt-2">
          <time
            className="metric-value text-muted-foreground text-xs"
            dateTime={date}
          >
            {formattedDate}
          </time>
          <span className="text-muted-foreground group-hover:text-brand flex items-center gap-1 text-xs transition-colors">
            Read{' '}
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}

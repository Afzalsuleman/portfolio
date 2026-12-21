import { MediumCard } from '@/components/blog/MediumCard';
import Container from '@/components/common/Container';
import PageHeader from '@/components/common/PageHeader';
import { generateMetadata as getMetadata } from '@/config/Meta';
import { MEDIUM_PROFILE_URL, getMediumPosts } from '@/lib/medium';
import { Metadata } from 'next';
import { Robots } from 'next/dist/lib/metadata/types/metadata-types';

export const generateMetadata = (): Metadata => {
  const metadata = getMetadata('/blog');
  return {
    ...metadata,
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      } as Robots['googleBot'],
    },
  };
};

export default async function BlogPage() {
  const posts = await getMediumPosts();

  return (
    <Container className="max-w-5xl py-16">
      <PageHeader
        title="Writing"
        description="Deep dives on backend systems, distributed workflows, AI engineering, and the tradeoffs behind real production decisions. Published on Medium."
      />

      <div className="mt-10">
        {posts.length > 0 ? (
          <>
            <div className="mb-6 flex items-center justify-between">
              <p className="text-muted-foreground text-sm">
                <span className="metric-value">{posts.length}</span>{' '}
                {posts.length === 1 ? 'article' : 'articles'}
              </p>
              <a
                href={MEDIUM_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="link-ink text-sm font-medium"
              >
                All on Medium
              </a>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {posts.map((post) => (
                <MediumCard key={post.url} post={post} />
              ))}
            </div>
          </>
        ) : (
          <div className="flex min-h-[300px] flex-col items-center justify-center gap-4 text-center">
            <h2 className="text-2xl font-semibold">Articles are on Medium</h2>
            <p className="text-muted-foreground max-w-[50ch]">
              The list could not be loaded just now. You can read everything
              directly on Medium.
            </p>
            <a
              href={MEDIUM_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="link-ink font-medium"
            >
              Open my Medium profile
            </a>
          </div>
        )}
      </div>
    </Container>
  );
}

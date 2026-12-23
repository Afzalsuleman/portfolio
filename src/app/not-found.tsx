import Container from '@/components/common/Container';
import { Button } from '@/components/ui/button';
import { Link } from 'next-view-transitions';

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center gap-6 py-24 text-center">
      <p className="font-narrow text-brand text-sm font-semibold tracking-widest uppercase">
        404 / Page not found
      </p>
      <h1 className="font-wide text-4xl font-semibold tracking-tight sm:text-6xl">No water here.</h1>
      <p className="text-muted-foreground max-w-md">
        This page doesn&apos;t exist, or the sand has moved it. The trail
        goes back to the work.
      </p>
      <div className="flex flex-wrap justify-center gap-2">
        <Button asChild size="lg">
          <Link href="/projects">See the work</Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href="/">Back to home</Link>
        </Button>
      </div>
    </Container>
  );
}

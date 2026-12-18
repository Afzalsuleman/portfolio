'use client';

import React, { useEffect, useId, useState } from 'react';

interface MermaidProps {
  chart: string;
  caption?: string;
}

// Renders a Mermaid diagram client-side, following the site's light/dark theme.
export function Mermaid({ chart, caption }: MermaidProps) {
  const id = useId().replace(/:/g, '');
  const [svg, setSvg] = useState('');
  const [dark, setDark] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const read = () => setDark(root.classList.contains('dark'));
    read();
    const observer = new MutationObserver(read);
    observer.observe(root, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const mermaid = (await import('mermaid')).default;
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: 'strict',
          theme: dark ? 'dark' : 'neutral',
          fontFamily: 'inherit',
        });
        const { svg } = await mermaid.render(`mmd-${id}-${dark ? 'd' : 'l'}`, chart);
        if (!cancelled) {
          setSvg(svg);
          setFailed(false);
        }
      } catch {
        if (!cancelled) setFailed(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [chart, dark, id]);

  return (
    <figure className="sheet not-prose my-8 overflow-x-auto p-4">
      {failed ? (
        <pre className="text-muted-foreground text-xs whitespace-pre-wrap">{chart}</pre>
      ) : (
        <div
          className="flex min-h-24 justify-center [&_svg]:h-auto [&_svg]:max-w-full"
          dangerouslySetInnerHTML={{ __html: svg }}
        />
      )}
      {caption && (
        <figcaption className="font-narrow text-muted-foreground mt-3 text-center text-sm">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

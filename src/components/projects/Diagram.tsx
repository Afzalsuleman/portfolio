import {
  type DiagramNode,
  type FlowSpec,
  type SequenceSpec,
  diagrams,
} from '@/data/diagrams';
import React from 'react';

// Static, server-rendered SVG diagrams in the same drafting style as the home
// page schematic. No client JS, so they always render.

function wrap(text: string, maxChars: number): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let line = '';
  for (const w of words) {
    const next = line ? `${line} ${w}` : w;
    if (next.length > maxChars && line) {
      lines.push(line);
      line = w;
    } else line = next;
  }
  if (line) lines.push(line);
  return lines;
}

const LABEL_PX = 17;
const SUB_PX = 14;

function Arrow() {
  return (
    <defs>
      <marker
        id="dg-arrow"
        viewBox="0 0 10 10"
        refX="9"
        refY="5"
        markerWidth="7"
        markerHeight="7"
        orient="auto-start-reverse"
      >
        <path d="M0,0 L10,5 L0,10 z" className="fill-ink" />
      </marker>
    </defs>
  );
}

function Flow({ spec }: { spec: FlowSpec }) {
  const W = spec.nodeWidth ?? 170;
  // Widen column gaps just enough for the longest label on a cross-column edge.
  const colOf = new Map<string, number>();
  spec.columns.forEach((col, c) => col.forEach((n) => colOf.set(n.id, c)));
  let gapX = 44;
  for (const [a, b, label] of spec.edges) {
    if (label && colOf.get(a) !== colOf.get(b))
      gapX = Math.max(gapX, Math.ceil(label.length * 7.6) + 20);
  }
  const gapY = 22;
  const pad = 18;
  const maxChars = Math.floor((W - 18) / 7.4);

  // Uniform node height from the tallest text block.
  let H = 0;
  for (const col of spec.columns)
    for (const n of col) {
      const l = wrap(n.label, maxChars).length;
      const s = n.sub ? wrap(n.sub, Math.floor((W - 18) / 6.4)).length : 0;
      H = Math.max(H, l * LABEL_PX + s * SUB_PX + 22);
    }
  H = Math.max(H, 48);

  const pos = new Map<string, { n: DiagramNode; col: number; x: number; y: number }>();
  let maxRow = 0;
  spec.columns.forEach((col, c) =>
    col.forEach((n, i) => {
      const row = n.row ?? i;
      maxRow = Math.max(maxRow, row);
      pos.set(n.id, {
        n,
        col: c,
        x: pad + c * (W + gapX),
        y: pad + row * (H + gapY),
      });
    }),
  );
  const width = pad * 2 + spec.columns.length * W + (spec.columns.length - 1) * gapX;
  const height = pad * 2 + maxRow * (H + gapY) + H;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-auto w-full min-w-[640px]"
      role="img"
      aria-label={spec.caption}
    >
      <Arrow />
      {/* edges first so nodes sit on top */}
      <g className="stroke-ink fill-none" strokeWidth={1.5}>
        {spec.edges.map(([a, b, label, style], i) => {
          const s = pos.get(a);
          const t = pos.get(b);
          if (!s || !t) return null;
          let d: string;
          let lx: number;
          let ly: number;
          if (t.col !== s.col) {
            const forward = t.col > s.col;
            const x1 = forward ? s.x + W : s.x;
            const x2 = forward ? t.x : t.x + W;
            const y1 = s.y + H / 2;
            const y2 = t.y + H / 2;
            const mx = (x1 + x2) / 2;
            d = `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`;
            lx = mx;
            ly = (y1 + y2) / 2 - 6;
          } else {
            const down = t.y > s.y;
            const x = s.x + W / 2;
            const y1 = down ? s.y + H : s.y;
            const y2 = down ? t.y : t.y + H;
            d = `M${x},${y1} L${x},${y2}`;
            lx = x + 6;
            ly = (y1 + y2) / 2;
          }
          return (
            <g key={i}>
              <path
                d={d}
                markerEnd="url(#dg-arrow)"
                strokeDasharray={style === 'dashed' ? '6 5' : undefined}
              />
              {label && (
                <text
                  x={lx}
                  y={ly}
                  textAnchor="middle"
                  className="fill-ink stroke-background text-[13px] font-medium"
                  paintOrder="stroke"
                  strokeWidth={4}
                  strokeLinejoin="round"
                >
                  {label}
                </text>
              )}
            </g>
          );
        })}
      </g>
      {[...pos.values()].map(({ n, x, y }) => {
        const kind = n.kind ?? 'step';
        const lines = wrap(n.label, maxChars);
        const subs = n.sub ? wrap(n.sub, Math.floor((W - 18) / 6.4)) : [];
        const textH = lines.length * LABEL_PX + subs.length * SUB_PX;
        const top = y + (H - textH) / 2 + LABEL_PX * 0.8;
        const accent = kind === 'accent';
        return (
          <g key={n.id}>
            {kind === 'decision' ? (
              <polygon
                points={`${x + 16},${y} ${x + W - 16},${y} ${x + W},${y + H / 2} ${x + W - 16},${y + H} ${x + 16},${y + H} ${x},${y + H / 2}`}
                className="fill-sheet stroke-ink"
                strokeWidth={1.5}
              />
            ) : (
              <rect
                x={x}
                y={y}
                width={W}
                height={H}
                strokeWidth={1.5}
                strokeDasharray={kind === 'layer' ? '5 4' : undefined}
                className={
                  accent
                    ? 'fill-brand stroke-brand'
                    : kind === 'layer'
                      ? 'fill-none stroke-construct'
                      : 'fill-sheet stroke-ink'
                }
              />
            )}
            {kind === 'db' && (
              <rect
                x={x + 4}
                y={y + 4}
                width={W - 8}
                height={H - 8}
                strokeWidth={1}
                className="fill-none stroke-ink"
              />
            )}
            {lines.map((l, i) => (
              <text
                key={`l${i}`}
                x={x + W / 2}
                y={top + i * LABEL_PX}
                textAnchor="middle"
                className={`${accent ? 'fill-brand-foreground' : 'fill-ink'} text-[15px] font-semibold`}
              >
                {l}
              </text>
            ))}
            {subs.map((l, i) => (
              <text
                key={`s${i}`}
                x={x + W / 2}
                y={top + lines.length * LABEL_PX + i * SUB_PX}
                textAnchor="middle"
                className="fill-muted-foreground text-[12px]"
              >
                {l}
              </text>
            ))}
          </g>
        );
      })}
    </svg>
  );
}

function Sequence({ spec }: { spec: SequenceSpec }) {
  const colW = 170;
  const pad = 20;
  const headH = 46;
  const rowH = 40;
  const n = spec.participants.length;
  const width = pad * 2 + n * colW;
  const height = pad + headH + 20 + spec.messages.length * rowH + 20;
  const cx = (id: string) =>
    pad + spec.participants.findIndex((p) => p.id === id) * colW + colW / 2;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-auto w-full min-w-[640px]"
      role="img"
      aria-label={spec.caption}
    >
      <Arrow />
      {spec.participants.map((p) => {
        const x = cx(p.id);
        const lines = wrap(p.label, 18);
        return (
          <g key={p.id}>
            <line
              x1={x}
              x2={x}
              y1={pad + headH}
              y2={height - 10}
              className="stroke-construct"
              strokeDasharray="3 5"
            />
            <rect
              x={x - 70}
              y={pad}
              width={140}
              height={headH}
              strokeWidth={1.5}
              className="fill-sheet stroke-ink"
            />
            {lines.map((l, i) => (
              <text
                key={i}
                x={x}
                y={pad + headH / 2 + (i - (lines.length - 1) / 2) * 16 + 5}
                textAnchor="middle"
                className="fill-ink text-[13px] font-semibold"
              >
                {l}
              </text>
            ))}
          </g>
        );
      })}
      {spec.messages.map((m, i) => {
        const y = pad + headH + 20 + i * rowH + rowH / 2;
        const x1 = cx(m.from);
        const x2 = cx(m.to);
        return (
          <g key={i}>
            <line
              x1={x1}
              x2={x2 + (x2 > x1 ? -2 : 2)}
              y1={y}
              y2={y}
              className="stroke-ink"
              strokeWidth={1.5}
              strokeDasharray={m.dashed ? '6 5' : undefined}
              markerEnd="url(#dg-arrow)"
            />
            <text
              x={(x1 + x2) / 2}
              y={y - 7}
              textAnchor="middle"
              className="fill-ink text-[13px]"
            >
              {m.text}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function Diagram({ id }: { id: string }) {
  const spec = diagrams[id];
  if (!spec) return null;
  return (
    <figure className="sheet not-prose my-8 w-[min(56rem,calc(100vw-2rem))] p-4">
      <div className="overflow-x-auto">
        {spec.type === 'flow' ? <Flow spec={spec} /> : <Sequence spec={spec} />}
      </div>
      <figcaption className="font-narrow text-muted-foreground mt-3 text-sm">
        {spec.caption}
      </figcaption>
    </figure>
  );
}

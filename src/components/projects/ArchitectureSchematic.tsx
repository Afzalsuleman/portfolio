'use client';

import { type ArchNode, architectures } from '@/data/architectures';
import React, { useState } from 'react';

// Clickable architecture schematic in the same drawing style as the home-page
// Fig. 1. Content lives in src/data/architectures.ts.
export function ArchitectureSchematic({ id }: { id: string }) {
  const spec = architectures[id];
  const [selected, setSelected] = useState(spec?.initial ?? '');
  if (!spec) return null;
  const current = spec.nodes.find((n) => n.id === selected) ?? spec.nodes[0];
  const markerId = `arch-arrow-${id}`;

  return (
    <div className="w-[min(56rem,calc(100vw-2rem))]">
      <figure className="sheet not-prose my-8">
        <figcaption className="border-border flex flex-wrap items-baseline justify-between gap-2 border-b px-5 py-3">
          <span className="font-narrow text-sm font-semibold">
            {spec.caption}
          </span>
          <span className="font-narrow text-muted-foreground text-sm">
            {spec.hint}
          </span>
        </figcaption>

        {/* Desktop drawing */}
        <div className="hidden px-4 pt-4 md:block">
          <svg
            viewBox={`0 0 ${spec.viewBox[0]} ${spec.viewBox[1]}`}
            className="h-auto w-full select-none"
            role="group"
            aria-label={spec.ariaLabel}
          >
            <defs>
              <marker
                id={markerId}
                viewBox="0 0 10 10"
                refX="9"
                refY="5"
                markerWidth="7"
                markerHeight="7"
                orient="auto-start-reverse"
              >
                <path d="M0,1 L10,5 L0,9 z" className="fill-ink" />
              </marker>
            </defs>

            {spec.group && (
              <g>
                <rect
                  x={spec.group.x}
                  y={spec.group.y}
                  width={spec.group.w}
                  height={spec.group.h}
                  strokeWidth={1}
                  strokeDasharray="5 4"
                  className="stroke-construct fill-none"
                />
                <text
                  x={spec.group.x + 16}
                  y={spec.group.y + spec.group.h - 10}
                  className="fill-muted-foreground text-[14px]"
                  style={{ fontStretch: '85%' }}
                >
                  {spec.group.label}
                </text>
              </g>
            )}

            <g className="stroke-ink fill-none" strokeWidth={1.5}>
              {spec.edges.map((e, i) => (
                <path
                  key={i}
                  d={e.d}
                  strokeDasharray={e.dashed ? '6 5' : undefined}
                  markerEnd={`url(#${markerId})`}
                  markerStart={e.both ? `url(#${markerId})` : undefined}
                />
              ))}
            </g>
            {spec.edges.map(
              (e, i) =>
                e.label && (
                  <text
                    key={`l${i}`}
                    x={e.label.x}
                    y={e.label.y}
                    textAnchor={e.label.anchor ?? 'middle'}
                    className="fill-muted-foreground text-[14px]"
                    style={{ fontStretch: '80%' }}
                  >
                    {e.label.text}
                  </text>
                ),
            )}
            {spec.notes?.map((n) => (
              <text
                key={n.text}
                x={n.x}
                y={n.y}
                textAnchor="middle"
                className="fill-muted-foreground text-[14px]"
                style={{ fontStretch: '80%' }}
              >
                {n.text}
              </text>
            ))}

            {spec.nodes.map((node) => (
              <Node
                key={node.id}
                node={node}
                selected={selected === node.id}
                onSelect={setSelected}
              />
            ))}
          </svg>
        </div>

        {/* Mobile: the same components as a list */}
        <ol className="border-border bg-border grid grid-cols-2 gap-px border-b md:hidden">
          {spec.nodes.map((node) => (
            <li key={node.id} className="last:odd:col-span-2">
              <button
                type="button"
                onClick={() => setSelected(node.id)}
                aria-pressed={selected === node.id}
                className={`flex h-full w-full items-center px-4 py-3 text-left text-sm font-semibold transition-colors ${
                  selected === node.id
                    ? 'bg-ink text-background'
                    : 'bg-sheet text-foreground hover:bg-muted'
                }`}
              >
                <span className="font-narrow">{node.label}</span>
              </button>
            </li>
          ))}
        </ol>

        {/* Detail + title block */}
        <div className="md:border-border grid md:grid-cols-[1fr_260px] md:border-t">
          <div className="min-h-44 px-5 py-5" aria-live="polite">
            <p className="font-narrow text-muted-foreground text-sm font-semibold">
              Component: {current.label}
            </p>
            <h3 className="font-wide mt-1 text-xl font-semibold tracking-tight">
              {current.title}
            </h3>
            <p className="text-muted-foreground mt-2 max-w-[62ch] text-[0.95rem]">
              {current.body}
            </p>
          </div>
          <dl className="border-border grid grid-cols-2 border-t md:grid-cols-1 md:border-t-0 md:border-l">
            {spec.titleBlock.map((row) => (
              <div
                key={row.label}
                className="border-border flex flex-col border-b px-4 py-2 odd:border-r md:odd:border-r-0"
              >
                <dt className="font-narrow text-muted-foreground text-xs">
                  {row.label}
                </dt>
                <dd className="text-sm font-semibold">{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </figure>
    </div>
  );
}

function Node({
  node,
  selected,
  onSelect,
}: {
  node: ArchNode;
  selected: boolean;
  onSelect: (id: string) => void;
}) {
  const { x, y, w, h, kind = 'step', inner } = node;
  const accent = kind === 'accent';
  const stroke = accent ? 'stroke-brand' : 'stroke-ink';
  const selectedFill = accent ? 'fill-brand' : 'fill-ink';
  const left = x - w / 2;
  const top = y - h / 2;
  const labelY = inner ? top + 26 : y + (node.sub ? -2 : 5);

  return (
    <g
      role="button"
      tabIndex={0}
      aria-pressed={selected}
      aria-label={`${node.label}: show details`}
      className="schematic-node cursor-pointer outline-none"
      onClick={() => onSelect(node.id)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(node.id);
        }
      }}
    >
      <rect
        x={left}
        y={top}
        width={w}
        height={h}
        strokeWidth={selected || accent ? 2 : 1.5}
        className={`transition-colors ${stroke} ${selected ? selectedFill : 'fill-sheet'}`}
      />
      {kind === 'db' && (
        <rect
          x={left + 4}
          y={top + 4}
          width={w - 8}
          height={h - 8}
          strokeWidth={1}
          className={`fill-none ${selected ? 'stroke-background' : stroke}`}
        />
      )}
      <text
        x={x}
        y={labelY}
        textAnchor="middle"
        className={`text-[16px] font-semibold ${selected ? 'fill-background' : 'fill-ink'}`}
        style={{ fontStretch: '80%' }}
      >
        {node.label}
      </text>
      {node.sub && !inner && (
        <text
          x={x}
          y={y + 17}
          textAnchor="middle"
          className={`text-[13px] ${selected ? 'fill-background' : 'fill-muted-foreground'}`}
          style={{ fontStretch: '85%' }}
        >
          {node.sub}
        </text>
      )}
      {inner?.map((item, i) => (
        <g key={item}>
          <rect
            x={left + 16}
            y={top + 48 + i * 42}
            width={w - 32}
            height={32}
            strokeWidth={1}
            className={`fill-none ${selected ? 'stroke-background' : 'stroke-ink'}`}
          />
          <text
            x={x}
            y={top + 69 + i * 42}
            textAnchor="middle"
            className={`text-[14px] ${selected ? 'fill-background' : 'fill-ink'}`}
            style={{ fontStretch: '85%' }}
          >
            {item}
          </text>
        </g>
      ))}
    </g>
  );
}

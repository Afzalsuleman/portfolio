import { experience, SHOW_CLIENT_NAMES } from "@/data/profile";

export function ExperienceList() {
  return (
    <ol className="space-y-10">
      {experience.map((e, i) => (
        <li key={e.company} className="grid gap-4 sm:grid-cols-[8rem_1fr]">
          <div className="font-mono text-xs text-muted">
            <div>{e.start}</div>
            <div>{e.end}</div>
          </div>
          <div>
            <p className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</p>
            <h3 className="text-lg font-medium">
              {e.title} · {e.company}
              {e.client && SHOW_CLIENT_NAMES ? <span className="text-muted"> (Client: {e.client})</span> : null}
            </h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted">
              {e.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  );
}

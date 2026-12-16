export interface SectionHeadingProps {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeading({ id, eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
      <div className="max-w-content">
        <p className="font-mono text-xs uppercase tracking-wider text-fg-muted">{eyebrow}</p>
        <h2 id={id} className="mt-2 text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
          {title}
        </h2>
      </div>
      {description ? (
        <p className="max-w-prose text-sm leading-relaxed text-fg-secondary md:max-w-sm md:text-right">
          {description}
        </p>
      ) : null}
    </div>
  );
}

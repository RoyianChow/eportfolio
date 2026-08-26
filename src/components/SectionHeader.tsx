type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
  light?: boolean;
};

export function SectionHeader({ eyebrow, title, description, light = false }: SectionHeaderProps) {
  return (
    <div className="section-heading" data-reveal>
      <p className={`eyebrow ${light ? "text-[var(--neon-pink)]" : "text-[var(--accent-strong)]"}`}>
        {eyebrow}
      </p>
      <div className="mt-5 grid items-end gap-5 lg:grid-cols-[1.25fr_0.75fr]">
        <h2 className={`section-title ${light ? "text-white" : "text-slate-950"}`}>{title}</h2>
        {description ? (
          <p className={`max-w-xl text-base leading-7 lg:justify-self-end ${light ? "text-slate-300" : "text-slate-600"}`}>
            {description}
          </p>
        ) : null}
      </div>
    </div>
  );
}

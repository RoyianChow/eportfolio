type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export function SectionHeader({ eyebrow, title, description }: SectionHeaderProps) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
        {eyebrow}
      </p>
      <h2 className="text-balance font-display text-3xl font-black tracking-tight text-zinc-950 md:text-5xl dark:text-white">
        {title}
      </h2>
      {description ? (
        <p className="mt-5 text-base leading-8 text-zinc-600 md:text-lg dark:text-zinc-400">
          {description}
        </p>
      ) : null}
    </div>
  );
}

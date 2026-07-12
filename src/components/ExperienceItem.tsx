type ExperienceItemProps = {
  item: {
    role: string;
    company: string;
    date: string;
    points: string[];
  };
};

export function ExperienceItem({ item }: ExperienceItemProps) {
  return (
    <article className="h-full rounded-[2rem] border border-zinc-200 bg-white p-7 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex flex-col justify-between gap-3 md:flex-row md:items-start">
        <div>
          <h3 className="text-xl font-black text-zinc-950 dark:text-white">
            {item.role}
          </h3>
          <p className="mt-1 text-zinc-600 dark:text-zinc-400">{item.company}</p>
        </div>
        <span className="w-fit rounded-full bg-zinc-100 px-4 py-1 text-sm font-bold text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
          {item.date}
        </span>
      </div>

      <ul className="mt-6 space-y-3 text-zinc-600 dark:text-zinc-400">
        {item.points.map((point) => (
          <li key={point} className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-950 dark:bg-white" />
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

import type { LucideIcon } from "lucide-react";

type SkillCardProps = {
  skill: {
    title: string;
    icon: LucideIcon;
    items: string[];
  };
};

export function SkillCard({ skill }: SkillCardProps) {
  const Icon = skill.icon;

  return (
    <article className="h-full rounded-[2rem] border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-950 text-white dark:bg-white dark:text-zinc-950">
        <Icon size={22} aria-hidden="true" />
      </div>

      <h3 className="mt-5 text-xl font-black text-zinc-950 dark:text-white">
        {skill.title}
      </h3>

      <div className="mt-4 flex flex-wrap gap-2">
        {skill.items.map((item) => (
          <span
            key={item}
            className="rounded-full bg-zinc-100 px-3 py-1 text-sm font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
          >
            {item}
          </span>
        ))}
      </div>
    </article>
  );
}

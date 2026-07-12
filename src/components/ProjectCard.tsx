import { ExternalLink } from "lucide-react";

type ProjectCardProps = {
  project: {
    title: string;
    description: string;
    stack: string[];
    demo: string;
    code: string;
    featured: boolean;
  };
};

function GithubIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="ml-2"
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.1 3.29 9.42 7.86 10.95.58.1.79-.25.79-.56v-2.17c-3.2.7-3.87-1.37-3.87-1.37-.53-1.34-1.3-1.7-1.3-1.7-1.06-.72.08-.71.08-.71 1.17.08 1.79 1.2 1.79 1.2 1.04 1.78 2.73 1.27 3.4.97.1-.75.41-1.27.74-1.56-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.04 0 0 .98-.31 3.2 1.18A11.1 11.1 0 0 1 12 6.04c.99 0 1.99.13 2.92.39 2.22-1.49 3.19-1.18 3.19-1.18.64 1.58.24 2.75.12 3.04.74.8 1.18 1.83 1.18 3.08 0 4.42-2.69 5.38-5.25 5.67.42.36.79 1.07.79 2.16v3.19c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function ProjectButton({
  href,
  label,
  variant,
  icon,
}: {
  href: string;
  label: string;
  variant: "code" | "demo";
  icon: React.ReactNode;
}) {
  const isDisabled = !href || href === "#";

  const baseClass =
    "inline-flex items-center rounded-full px-4 py-2 text-sm font-bold transition";

  const activeClass =
    variant === "code"
      ? "border border-zinc-300 text-zinc-900 hover:border-zinc-950 dark:border-zinc-700 dark:text-zinc-100 dark:hover:border-white"
      : "bg-zinc-950 text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200";

  const disabledClass =
    variant === "code"
      ? "cursor-not-allowed border border-zinc-200 text-zinc-400 opacity-60 dark:border-zinc-800 dark:text-zinc-600"
      : "cursor-not-allowed bg-zinc-200 text-zinc-400 opacity-60 dark:bg-zinc-800 dark:text-zinc-600";

  if (isDisabled) {
    return (
      <button
        type="button"
        disabled
        aria-label={`${label} not available for this project`}
        className={`${baseClass} ${disabledClass}`}
        title={`${label} not available`}
      >
        {label} {icon}
      </button>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${baseClass} ${activeClass} group/button`}
    >
      {label}{" "}
      <span
        aria-hidden="true"
        className="transition-transform duration-200 group-hover/button:translate-x-0.5"
      >
        {icon}
      </span>
    </a>
  );
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group flex h-full flex-col rounded-[2rem] border border-zinc-200 bg-white p-7 shadow-sm transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:border-zinc-950/40 hover:shadow-xl dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-white/40">
      <div className="mb-6 flex items-center justify-between">
        <div className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
          {project.featured ? "Featured" : "Project"}
        </div>

        <div className="h-3 w-3 rounded-full bg-emerald-500" aria-hidden="true" />
      </div>

      <h3 className="text-2xl font-black tracking-tight text-zinc-950 dark:text-white">
        {project.title}
      </h3>

      <p className="mt-4 flex-1 leading-7 text-zinc-600 dark:text-zinc-400">
        {project.description}
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {project.stack.map((item) => (
          <span
            key={item}
            className="rounded-full border border-zinc-200 px-3 py-1 text-sm font-medium text-zinc-700 dark:border-zinc-700 dark:text-zinc-300"
          >
            {item}
          </span>
        ))}
      </div>

      <div className="mt-8 flex gap-3">
        <ProjectButton
          href={project.code}
          label="Code"
          variant="code"
          icon={<GithubIcon />}
        />

        <ProjectButton
          href={project.demo}
          label="Demo"
          variant="demo"
          icon={<ExternalLink className="ml-2 h-4 w-4" />}
        />
      </div>
    </article>
  );
}

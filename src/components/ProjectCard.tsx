import { ArrowUpRight, Check, Code2 } from "lucide-react";

type Project = {
  id: string;
  index: string;
  title: string;
  type: string;
  role: string;
  date: string;
  summary: string;
  contributions: string[];
  stack: string[];
  liveUrl: string;
  codeUrl: string;
  visual: string;
};

export function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  return (
    <article className={`project-card ${featured ? "project-card--featured" : ""}`}>
      <ProjectVisual type={project.visual} title={project.title} />

      <div className="flex h-full flex-col p-6 md:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="eyebrow text-[var(--accent-strong)]">{project.index} / {project.type}</p>
            <h3 className="mt-3 text-2xl font-extrabold tracking-[-0.04em] text-slate-950 md:text-3xl">
              {project.title}
            </h3>
          </div>
          <span className="project-index" aria-hidden="true">{project.index}</span>
        </div>

        <div className="mt-5 flex flex-wrap gap-x-4 gap-y-1 text-xs font-semibold text-slate-500">
          <span>{project.role}</span>
          <span aria-hidden="true" className="text-slate-300">•</span>
          <span>{project.date}</span>
        </div>

        <p className="mt-5 text-[15px] leading-7 text-slate-600">{project.summary}</p>

        <ul className="mt-6 grid gap-3" aria-label={`${project.title} contributions`}>
          {project.contributions.map((item) => (
            <li key={item} className="flex gap-3 text-sm leading-6 text-slate-700">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent-strong)]">
                <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-7 flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <span key={item} className="tech-tag">{item}</span>
          ))}
        </div>

        {(project.liveUrl || project.codeUrl) ? (
          <div className="mt-auto flex flex-wrap gap-3 pt-8">
            {project.liveUrl ? (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="project-link project-link--primary">
                Visit project <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : null}
            {project.codeUrl ? (
              <a href={project.codeUrl} target="_blank" rel="noopener noreferrer" className="project-link">
                <Code2 className="h-4 w-4" aria-hidden="true" /> Source
              </a>
            ) : null}
          </div>
        ) : (
          <p className="mt-auto pt-8 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400">
            Client project · Details available on request
          </p>
        )}
      </div>
    </article>
  );
}

function ProjectVisual({ type, title }: { type: string; title: string }) {
  return (
    <div className="project-visual" data-visual={type} role="img" aria-label={`Abstract interface preview representing ${title}`}>
      <div className="project-browser">
        <div className="project-browser-bar">
          <span /><span /><span />
          <div className="project-browser-address">{title.toLowerCase().replaceAll(" ", "-")}.ui</div>
        </div>

        {type === "dashboard" ? <DashboardVisual /> : null}
        {type === "learning" ? <LearningVisual /> : null}
        {type === "product" ? <ProductVisual /> : null}
        {type === "forms" ? <FormVisual /> : null}
        {type === "canvas" ? <CanvasVisual /> : null}
        {type === "commerce" ? <CommerceVisual /> : null}
      </div>
    </div>
  );
}

function DashboardVisual() {
  return (
    <div className="visual-dashboard" aria-hidden="true">
      <aside><b>CAP</b><i /><i /><i /><i /></aside>
      <div className="visual-main">
        <div className="visual-heading"><span>Salary overview</span><em>2026–27</em></div>
        <div className="visual-metrics"><b /><b /><b /></div>
        <div className="visual-table"><i /><i /><i /><i /></div>
      </div>
    </div>
  );
}

function LearningVisual() {
  return (
    <div className="visual-learning" aria-hidden="true">
      <div className="learning-side"><b>Academy</b><i /><i /><i /></div>
      <div className="learning-main">
        <span className="learning-chip">My learning</span>
        <b className="learning-title" />
        <div className="learning-course"><div /><span><b /><i /></span><em>68%</em></div>
        <div className="learning-course"><div /><span><b /><i /></span><em>42%</em></div>
      </div>
    </div>
  );
}

function ProductVisual() {
  return (
    <div className="visual-product" aria-hidden="true">
      <div className="product-nav"><b>checklick</b><i /><i /><i /></div>
      <div className="product-board"><span /><span /><span /></div>
      <div className="product-panel"><b /><i /><i /><span className="visual-button">Continue</span></div>
    </div>
  );
}

function FormVisual() {
  return (
    <div className="visual-form" aria-hidden="true">
      <div className="form-steps"><b>1</b><i /><span>2</span><i /><span>3</span></div>
      <div className="form-copy"><b /><i /></div>
      <div className="form-fields"><label /><label /><label /></div>
      <span className="visual-button">Continue</span>
    </div>
  );
}

function CanvasVisual() {
  return (
    <div className="visual-canvas" aria-hidden="true">
      <div className="canvas-tools"><i /><i /><i /><i /></div>
      <div className="canvas-stage"><span /><span /><b /><em /></div>
      <div className="canvas-layers"><b>Layers</b><i /><i /><i /></div>
    </div>
  );
}

function CommerceVisual() {
  return (
    <div className="visual-commerce" aria-hidden="true">
      <div className="commerce-head"><b>PARTS</b><span /><i /></div>
      <div className="commerce-filter"><b /><i /><i /><i /></div>
      <div className="commerce-grid"><span /><span /><span /></div>
    </div>
  );
}

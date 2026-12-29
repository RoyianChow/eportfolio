import { ArrowUpRight, Check, Code2, Sparkles, Star } from "lucide-react";

type Project = {
  id: string;
  index: string;
  title: string;
  type: string;
  role: string;
  frontendScope: string;
  date: string;
  summary: string;
  contributions: string[];
  outcome: string;
  stack: string[];
  liveUrl: string;
  codeUrl: string;
  visual: string;
  reviewProject: string;
};

type ReviewEvidence = {
  quote: string;
  reviewer: string;
  reviewerRole: string;
  company: string;
  url: string;
  rating: 5;
};

type ProjectCardProps = {
  project: Project;
  review?: ReviewEvidence;
  featured?: boolean;
  revealDelay?: number;
};

export function ProjectCard({
  project,
  review,
  featured = false,
  revealDelay = 0,
}: ProjectCardProps) {
  const contributionItems = featured ? project.contributions : project.contributions.slice(0, 2);

  return (
    <article
      id={project.id}
      className={`scroll-mt-24 project-card ${featured ? "project-card--featured" : ""}`}
      data-reveal
      data-reveal-delay={revealDelay}
    >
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

        <div className="project-scope">
          <span>Frontend scope</span>
          <strong>{project.frontendScope}</strong>
        </div>

        <p className="mt-5 text-[15px] leading-7 text-slate-600">{project.summary}</p>

        <ul className="mt-6 grid gap-3" aria-label={`${project.title} contributions`}>
          {contributionItems.map((item) => (
            <li key={item} className="flex gap-3 text-sm leading-6 text-slate-700">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent-strong)]">
                <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="project-outcome">
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          <div>
            <span>Frontend outcome</span>
            <p>{project.outcome}</p>
          </div>
        </div>

        {review ? (
          featured ? (
            <figure className="project-review project-review--featured">
              <div className="project-review-stars" aria-label={`${review.rating} out of 5 stars`}>
                {Array.from({ length: review.rating }).map((_, index) => (
                  <Star key={index} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                ))}
              </div>
              <blockquote>“{review.quote}”</blockquote>
              <figcaption>
                <span><strong>{review.reviewer}</strong> · {review.reviewerRole}, {review.company}</span>
                <a href={review.url} target="_blank" rel="noopener noreferrer">
                  Verify on Riipen <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </figcaption>
            </figure>
          ) : (
            <a
              href={review.url}
              target="_blank"
              rel="noopener noreferrer"
              className="project-review project-review--compact"
            >
              <span><Star className="h-4 w-4 fill-current" aria-hidden="true" /> Verified client review</span>
              <span>View proof <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" /></span>
            </a>
          )
        ) : null}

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
    <div className="project-visual" data-visual={type} role="img" aria-label={`Representative interface preview for ${title}`}>
      <div className="project-visual-label">
        <span>Representative interface</span>
        <strong>{title}</strong>
      </div>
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
      <aside className="product-nav">
        <b>checklick</b>
        <span className="active">Overview</span>
        <span>Programs</span>
        <span>People</span>
        <span>Reports</span>
      </aside>
      <div className="product-workspace">
        <header>
          <div><small>Program workspace</small><strong>Certification progress</strong></div>
          <em>React UI</em>
        </header>
        <div className="product-kpis">
          <span><small>Component states</small><b>Defined</b></span>
          <span><small>Responsive flow</small><b>Ready</b></span>
        </div>
        <div className="product-board">
          <section><header><b>In progress</b><i /></header><span /><span /><span /></section>
          <section><header><b>Ready to review</b><i /></header><span /><span /></section>
          <section><header><b>Completed</b><i /></header><span /><span /><span /></section>
        </div>
      </div>
    </div>
  );
}

function FormVisual() {
  return (
    <div className="visual-form" aria-hidden="true">
      <aside className="form-service">
        <b>Ontario</b>
        <span>Online services</span>
        <i /><i /><i />
      </aside>
      <div className="form-workspace">
        <div className="form-steps"><b>1</b><i /><span>2</span><i /><span>3</span></div>
        <div className="form-copy"><small>Step 1 of 3</small><b>Application details</b><p>Enter the information needed to continue your application.</p></div>
        <div className="form-fields">
          <label><span>First name</span><i /></label>
          <label><span>Last name</span><i /></label>
          <label><span>Email address</span><i /></label>
          <label><span>Reference number</span><i /></label>
        </div>
        <div className="form-guidance">
          <strong>Clear, accessible completion</strong>
          <span><i /> Required information is easy to identify</span>
          <span><i /> Progress and validation stay visible</span>
        </div>
        <div className="form-actions"><span>Save and return later</span><strong>Continue</strong></div>
      </div>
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

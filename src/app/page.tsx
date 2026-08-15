import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { ProjectCard } from "@/components/ProjectCard";
import { ReviewWall } from "@/components/ReviewWall";
import { SectionHeader } from "@/components/SectionHeader";
import {
  capabilities,
  clientNames,
  education,
  experience,
  profile,
  projects,
  proofStats,
  reviews,
  skillGroups,
} from "@/data/portfolio";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Download,
  GraduationCap,
  Mail,
  MapPin,
  MessageSquareQuote,
  MonitorSmartphone,
  Sparkles,
} from "lucide-react";

export default function Home() {
  const checklickReview = reviews.find((review) => review.company === "Checklick") ?? reviews[0];

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <Navbar />

      <main id="main-content">
        <section id="home" className="hero-section scroll-mt-24">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-glow hero-glow--one" aria-hidden="true" />
          <div className="hero-glow hero-glow--two" aria-hidden="true" />

          <div className="shell relative grid items-center gap-14 pb-16 pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:pb-24 lg:pt-28">
            <div>
              <div className="hero-kicker">
                <span className="availability-dot" aria-hidden="true" />
                Frontend Developer · {profile.location}
              </div>

              <h1 className="hero-title">
                I build interfaces people <span>understand</span> — and products they enjoy using.
              </h1>

              <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300">
                {profile.intro}
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a href="#work" className="button button--pink">
                  Explore selected work <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>
                <a href="#reviews" className="button button--ghost-light">
                  Read client reviews <MessageSquareQuote className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-slate-400">
                <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hero-text-link">
                  <Code2 className="h-4 w-4" aria-hidden="true" /> GitHub
                </a>
                <a href={profile.resume} download className="hero-text-link">
                  <Download className="h-4 w-4" aria-hidden="true" /> Download résumé
                </a>
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4" aria-hidden="true" /> Toronto, Ontario
                </span>
              </div>
            </div>

            <div className="hero-workbench" aria-label="Frontend development profile card">
              <div className="workbench-topbar">
                <div className="flex gap-1.5" aria-hidden="true"><span /><span /><span /></div>
                <p>portfolio.tsx</p>
                <span className="workbench-status">production</span>
              </div>

              <div className="code-panel" aria-label="Code showing Royian's frontend priorities">
                <p><span className="code-line">01</span><span className="code-purple">const</span> frontend = {'{'}</p>
                <p><span className="code-line">02</span>&nbsp;&nbsp;usability: <span className="code-pink">&quot;clear&quot;</span>,</p>
                <p><span className="code-line">03</span>&nbsp;&nbsp;responsive: <span className="code-purple">true</span>,</p>
                <p><span className="code-line">04</span>&nbsp;&nbsp;accessibility: <span className="code-pink">&quot;built in&quot;</span>,</p>
                <p><span className="code-line">05</span>&nbsp;&nbsp;details: <span className="code-pink">&quot;intentional&quot;</span>,</p>
                <p><span className="code-line">06</span>{'}'};</p>
              </div>

              <div className="workbench-preview">
                <div className="preview-sidebar" aria-hidden="true">
                  <span className="active" /><span /><span /><span />
                </div>
                <div className="preview-content">
                  <div className="flex items-center justify-between gap-3">
                    <div><p className="preview-label">Frontend quality</p><h2>Built for real use.</h2></div>
                    <div className="preview-score">A11Y</div>
                  </div>
                  <div className="preview-bars" aria-hidden="true"><span /><span /><span /></div>
                  <div className="preview-cards" aria-hidden="true"><span /><span /><span /></div>
                </div>
              </div>

              <div className="workbench-footer">
                <span><Code2 className="h-4 w-4" aria-hidden="true" /> React · Next.js · Angular</span>
                <span><CheckCircle2 className="h-4 w-4" aria-hidden="true" /> UI shipped</span>
              </div>
            </div>
          </div>

          <div className="shell relative pb-8">
            <div className="client-rail">
              <p>Frontend work across</p>
              <div>
                {clientNames.map((client) => <span key={client}>{client}</span>)}
              </div>
            </div>
          </div>
        </section>

        <section className="proof-strip" aria-label="Portfolio proof">
          <div className="shell grid gap-px overflow-hidden rounded-2xl bg-slate-200 sm:grid-cols-3">
            {proofStats.map((stat) => (
              <div key={stat.label} className="proof-stat">
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="work" className="section scroll-mt-20">
          <div className="shell">
            <SectionHeader
              eyebrow="Selected work"
              title="Frontend work shaped around the product — not the template."
              description="Case studies across analytics, education, SaaS, public service, AI-supported design, and e-commerce. Each one demanded a different interface, workflow, and definition of clarity."
            />

            <div className="project-grid">
              {projects.map((project, index) => (
                <ProjectCard key={project.id} project={project} featured={index < 2} />
              ))}
            </div>
          </div>
        </section>

        <section className="quote-break">
          <div className="shell grid items-end gap-8 lg:grid-cols-[0.75fr_1.25fr]">
            <div>
              <MessageSquareQuote className="h-10 w-10 text-[var(--neon-pink)]" aria-hidden="true" />
              <p className="eyebrow mt-6 text-slate-400">From a React product engagement</p>
              <p className="mt-3 text-sm text-slate-400">{checklickReview.project}</p>
            </div>
            <figure>
              <blockquote className="text-balance text-2xl font-semibold leading-[1.4] tracking-[-0.03em] text-white md:text-4xl">
                “{checklickReview.quote}”
              </blockquote>
              <figcaption className="mt-6 text-sm text-slate-400">
                <strong className="text-white">{checklickReview.reviewer}</strong> · {checklickReview.reviewerRole}, {checklickReview.company}
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="section section--ink">
          <div className="shell">
            <SectionHeader
              eyebrow="Frontend strengths"
              title="The work behind a polished interface."
              description="Professional frontend development is more than making screens look good. It connects interaction, accessibility, responsiveness, maintainability, performance, and real product behavior."
              light
            />

            <div className="capability-grid">
              {capabilities.map((capability) => (
                <article key={capability.number} className="capability-card">
                  <div className="flex items-center justify-between gap-4">
                    <span className="capability-number">{capability.number}</span>
                    <ArrowUpRight className="h-5 w-5 text-slate-600" aria-hidden="true" />
                  </div>
                  <h3>{capability.title}</h3>
                  <p>{capability.description}</p>
                  <div>{capability.proof}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="section scroll-mt-20">
          <div className="shell">
            <SectionHeader
              eyebrow="Experience"
              title="A track record across products, platforms, and public services."
              description="Frontend contributions delivered inside real client constraints — from React redesigns and Angular forms to learning journeys and high-density data views."
            />

            <div className="experience-list">
              {experience.map((item, index) => (
                <article key={`${item.company}-${item.date}`} className="experience-row">
                  <span className="experience-number">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <p className="eyebrow text-[var(--accent-strong)]">{item.role}</p>
                    <h3>{item.company}</h3>
                  </div>
                  <p className="experience-focus">{item.focus}</p>
                  <p className="experience-date">{item.date}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="reviews" className="section review-section scroll-mt-20">
          <div className="shell">
            <SectionHeader
              eyebrow="Client reviews"
              title="Professionalism is part of the deliverable."
              description="Thirteen five-star reviews from eight organizations — each connected to its original project feedback for verification."
            />

            <ReviewWall />
          </div>
        </section>

        <section id="skills" className="section scroll-mt-20">
          <div className="shell">
            <SectionHeader
              eyebrow="Technical toolkit"
              title="Frontend depth, with the integration fluency to ship complete features."
              description="The strongest interfaces are built with an understanding of the systems behind them. My primary focus stays on frontend quality while backend and cloud knowledge keep collaboration practical."
            />

            <div className="skills-grid">
              {skillGroups.map((group, index) => (
                <article key={group.title} className="skill-group">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{group.title}</h3>
                  <ul>
                    {group.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="section about-section scroll-mt-20">
          <div className="shell grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="about-copy">
              <p className="eyebrow text-[var(--neon-pink)]">About Royian</p>
              <h2 className="mt-6 text-balance text-4xl font-extrabold leading-[1.08] tracking-[-0.05em] text-white md:text-6xl">
                Clear thinking, careful UI, dependable delivery.
              </h2>
              <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-300">{profile.about}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <span className="about-pill"><MapPin className="h-4 w-4" aria-hidden="true" /> {profile.location}</span>
                <span className="about-pill"><MonitorSmartphone className="h-4 w-4" aria-hidden="true" /> Frontend-first</span>
                <span className="about-pill"><Sparkles className="h-4 w-4" aria-hidden="true" /> Product-minded</span>
              </div>
            </div>

            <article className="education-card">
              <div className="education-icon"><GraduationCap className="h-6 w-6" aria-hidden="true" /></div>
              <p className="eyebrow text-slate-500">Education</p>
              <h3>{education.credential}</h3>
              <p className="mt-3 font-semibold text-slate-700">{education.school}</p>
              <p className="mt-1 text-sm text-slate-500">{education.location}</p>
              <div className="mt-8 border-t border-slate-200 pt-5">
                <p className="text-sm font-bold text-slate-950">{education.date}</p>
                <p className="mt-1 text-sm text-slate-500">{education.note}</p>
              </div>
            </article>
          </div>
        </section>

        <section id="contact" className="contact-section scroll-mt-20">
          <div className="shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <div>
              <p className="eyebrow text-[var(--neon-pink)]">Get in touch</p>
              <h2 className="mt-6 text-balance text-4xl font-extrabold leading-[1.08] tracking-[-0.05em] text-white md:text-6xl">
                Let’s build a frontend people trust.
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
                For frontend roles, product work, or a collaboration, send a note. I’m always glad to hear what you’re building and where the interface needs to go next.
              </p>

              <div className="mt-9 grid gap-4">
                <a href={`mailto:${profile.email}`} className="contact-direct-link">
                  <span><Mail className="h-5 w-5" aria-hidden="true" /></span>
                  <div><small>Email</small><strong>{profile.email}</strong></div>
                  <ArrowUpRight className="ml-auto h-5 w-5" aria-hidden="true" />
                </a>
                <a href={profile.resume} download className="contact-direct-link">
                  <span><Download className="h-5 w-5" aria-hidden="true" /></span>
                  <div><small>Résumé</small><strong>Download DOCX</strong></div>
                  <ArrowRight className="ml-auto h-5 w-5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <ContactForm />
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

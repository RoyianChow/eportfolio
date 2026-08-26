import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { HeroWorkbench } from "@/components/HeroWorkbench";
import { Navbar } from "@/components/Navbar";
import { PortfolioEffects } from "@/components/PortfolioEffects";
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
  reviewSummary,
  reviews,
  skillGroups,
} from "@/data/portfolio";
import {
  Accessibility,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Building2,
  Cable,
  Code2,
  Download,
  Gauge,
  GraduationCap,
  Layers3,
  Mail,
  MapPin,
  MessageSquareQuote,
  MonitorSmartphone,
  Repeat2,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";

const proofIcons = [ShieldCheck, Building2, Repeat2];
const capabilityIcons = [Layers3, MonitorSmartphone, Accessibility, BarChart3, Gauge, Cable];
const principles = [
  { number: "01", title: "Clarity before cleverness", text: "Every interaction should make the next step easier to understand." },
  { number: "02", title: "Built for every viewport", text: "Responsive behavior is part of the design, not a finishing pass." },
  { number: "03", title: "Details are product quality", text: "Accessibility, states, feedback, and polish shape how trustworthy a product feels." },
];

export default function Home() {
  const featuredReview =
    reviews.find((review) => review.project === "Website Development: Image Selection and Manipulation") ?? reviews[0];

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <PortfolioEffects />
      <Navbar />

      <main id="main-content">
        <section id="home" className="hero-section scroll-mt-24">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-glow hero-glow--one" aria-hidden="true" />
          <div className="hero-glow hero-glow--two" aria-hidden="true" />

          <div className="shell hero-layout">
            <div className="hero-copy">
              <div className="hero-kicker" data-reveal>
                <span className="availability-dot" aria-hidden="true" />
                <span>{profile.name}</span>
                <i aria-hidden="true">·</i>
                <span>Frontend Developer</span>
                <span className="hero-kicker-location">· {profile.location}</span>
              </div>

              <h1 className="hero-title" data-reveal data-reveal-delay="55">
                I engineer <span>frontend experiences</span> that feel clear, fast, and built for real use.
              </h1>

              <p className="hero-intro" data-reveal data-reveal-delay="90">
                {profile.intro}
              </p>

              <div className="hero-actions" data-reveal data-reveal-delay="120">
                <a href="#work" className="button button--pink">
                  Explore selected work <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>
                <a href="#reviews" className="button button--ghost-light">
                  Read client reviews <MessageSquareQuote className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <div className="hero-trust" data-reveal data-reveal-delay="145">
                <div className="hero-rating">
                  <span className="hero-stars" aria-label={`${reviewSummary.averageRating.toFixed(1)} out of 5 stars`}>
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star key={index} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    ))}
                  </span>
                  <strong>{reviewSummary.averageRating.toFixed(1)}</strong>
                </div>
                <span><b>{reviewSummary.total}</b> verified reviews</span>
                <span>Across <b>{reviewSummary.organizations}</b> organizations</span>
              </div>

              <div className="hero-meta" data-reveal data-reveal-delay="165">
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

            <HeroWorkbench />
          </div>

          <div className="shell relative pb-8" data-reveal data-reveal-delay="190">
            <div className="client-rail">
              <p>Frontend work across</p>
              <div>
                {clientNames.map((client) => <span key={client}>{client}</span>)}
              </div>
            </div>
          </div>
        </section>

        <section className="proof-strip" aria-label="Portfolio proof">
          <div className="shell proof-grid" data-reveal>
            {proofStats.map((stat, index) => {
              const Icon = proofIcons[index];
              return (
                <div key={stat.label} className="proof-stat">
                  <span className="proof-stat-icon"><Icon className="h-5 w-5" aria-hidden="true" /></span>
                  <div><strong>{stat.value}</strong><span>{stat.label}</span></div>
                </div>
              );
            })}
          </div>
        </section>

        <section id="work" className="section scroll-mt-20">
          <div className="shell">
            <SectionHeader
              eyebrow="Selected frontend work"
              title="Interfaces shaped around the product — never the template."
              description="Six real client engagements across SaaS, public service, analytics, learning, AI-supported design, and commerce — each with a distinct frontend challenge."
            />

            <div className="project-grid">
              {projects.map((project, index) => {
                const projectReview = project.reviewProject
                  ? reviews.find((review) => review.project === project.reviewProject)
                  : undefined;

                return (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    review={projectReview}
                    featured={index < 2}
                    revealDelay={(index % 2) * 80}
                  />
                );
              })}
            </div>
          </div>
        </section>

        <section className="quote-break">
          <div className="shell quote-layout">
            <div data-reveal>
              <MessageSquareQuote className="h-10 w-10 text-[var(--neon-pink)]" aria-hidden="true" />
              <p className="eyebrow mt-6 text-slate-400">From a repeat frontend engagement</p>
              <p className="mt-3 text-sm text-slate-400">{featuredReview.project}</p>
            </div>
            <figure data-reveal data-reveal-delay="80">
              <blockquote className="text-balance text-2xl font-semibold leading-[1.4] tracking-[-0.03em] text-white md:text-4xl">
                “{featuredReview.quote}”
              </blockquote>
              <figcaption className="quote-caption">
                <span><strong>{featuredReview.reviewer}</strong> · {featuredReview.reviewerRole}, {featuredReview.company}</span>
                <a href={featuredReview.url} target="_blank" rel="noopener noreferrer">
                  Read verified feedback <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="section section--ink">
          <div className="shell">
            <SectionHeader
              eyebrow="Frontend strengths"
              title="The engineering behind a polished interface."
              description="Professional frontend work connects interaction, accessibility, responsiveness, maintainability, performance, and real product behavior."
              light
            />

            <div className="capability-grid">
              {capabilities.map((capability, index) => {
                const Icon = capabilityIcons[index];
                return (
                  <article key={capability.number} className="capability-card" data-reveal data-reveal-delay={(index % 3) * 65}>
                    <div className="capability-topline">
                      <span className="capability-icon"><Icon className="h-5 w-5" aria-hidden="true" /></span>
                      <span className="capability-number">{capability.number}</span>
                    </div>
                    <h3>{capability.title}</h3>
                    <p>{capability.description}</p>
                    <div>{capability.proof}</div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="experience" className="section scroll-mt-20">
          <div className="shell">
            <SectionHeader
              eyebrow="Experience"
              title="A frontend track record across products, platforms, and public services."
              description="Work delivered inside real client constraints — from React redesigns and accessible Angular forms to learning journeys and dense data views."
            />

            <div className="experience-list">
              {experience.map((item, index) => (
                <article
                  key={`${item.company}-${item.date}`}
                  className="experience-row"
                  data-reveal
                  data-reveal-delay={(index % 3) * 55}
                >
                  <div className="experience-marker" aria-hidden="true">
                    <span className="experience-number">{String(index + 1).padStart(2, "0")}</span>
                    <i />
                  </div>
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
              eyebrow="Verified client reviews"
              title="Professionalism is part of the deliverable."
              description={`${reviewSummary.total} five-star reviews from ${reviewSummary.organizations} organizations, each linked to its original project feedback for verification.`}
            />

            <ReviewWall />
          </div>
        </section>

        <section id="skills" className="section scroll-mt-20">
          <div className="shell">
            <SectionHeader
              eyebrow="Technical toolkit"
              title="Frontend depth, with the integration fluency to ship complete features."
              description="My primary focus stays on frontend quality, while backend and cloud knowledge keeps collaboration practical from interface to production."
            />

            <div className="skills-grid">
              {skillGroups.map((group, index) => (
                <article key={group.title} className="skill-group" data-reveal data-reveal-delay={(index % 3) * 60}>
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
          <div className="shell about-layout">
            <div className="about-copy" data-reveal>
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

              <div className="about-principles">
                {principles.map((principle) => (
                  <div key={principle.number}>
                    <span>{principle.number}</span>
                    <strong>{principle.title}</strong>
                    <p>{principle.text}</p>
                  </div>
                ))}
              </div>
            </div>

            <article className="education-card" data-reveal data-reveal-delay="90">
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
          <div className="shell contact-layout">
            <div data-reveal>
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

            <div data-reveal data-reveal-delay="90"><ContactForm /></div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

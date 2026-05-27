"use client";

import { ManifestoSection } from "@/components/ManifestoSection";
import { BetopiaGroupPartners } from "@/components/BetopiaGroupPartners";
import { CalendlyPopupWidget } from "@/components/CalendlyPopupWidget";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeader } from "@/components/SectionHeader";
import { TestimonialCard } from "@/components/TestimonialCards";
import { CALENDLY_URL, deliverySystems, processSteps, profile, projects, stats, testimonials } from "@/data/portfolio";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Download,
  Mail,
  MapPin,
  Network,
  Sparkles,
  Star,
} from "lucide-react";


export default function Home() {
  return (
    <main id="home" className="min-h-screen bg-white text-zinc-950">
      <Navbar />
      <CalendlyPopupWidget />

      {/* Hero */}
      <section className="relative isolate overflow-hidden px-6 py-24 md:py-32">
        <div className="gradient-grid absolute inset-0 -z-20 opacity-60" />
        <div className="absolute left-1/2 top-0 -z-10 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-zinc-200 blur-3xl" />
        <div className="absolute right-0 top-40 -z-10 h-72 w-72 rounded-full bg-zinc-100 blur-3xl" />

        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.08fr_0.92fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <div className="mb-6 inline-flex items-center rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-bold text-zinc-700 shadow-sm">
              <Sparkles className="mr-2 h-4 w-4" />
              Independent software studio for enterprise delivery
            </div>

            <h1 className="max-w-5xl text-5xl font-black tracking-tight md:text-7xl">
              I help businesses build software, automation, and AI systems that
              actually move revenue.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-600">
              I operate as a sole proprietorship and partner with international
              software agencies to deliver enterprise-level software solutions:
              websites, AI communication systems, lead capture infrastructure,
              sales automation, dashboards, and operational backends.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#solutions"
                className="inline-flex items-center justify-center rounded-full bg-zinc-950 px-6 py-3 font-bold text-white transition hover:-translate-y-0.5 hover:bg-zinc-800"
              >
                What We Deliver
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>

              <a
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-zinc-300 bg-white px-6 py-3 font-bold text-zinc-950 transition hover:-translate-y-0.5 hover:border-zinc-950"
              >
                Book a Call
                <CalendarDays className="ml-2 h-4 w-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full border border-zinc-300 bg-white px-6 py-3 font-bold text-zinc-950 transition hover:-translate-y-0.5 hover:border-zinc-950"
              >
                Start a Project
                <Mail className="ml-2 h-4 w-4" />
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 text-sm font-medium text-zinc-500">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                {profile.location}
              </span>

              <span className="inline-flex items-center gap-2">
                <Network className="h-4 w-4" />
                International software agency partnerships
              </span>

              <span className="inline-flex items-center gap-2">
                <Star className="h-4 w-4 fill-zinc-950 text-zinc-950" />
                5-star client feedback
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="rounded-[2.5rem] border border-zinc-200 bg-white/80 p-4 shadow-2xl backdrop-blur"
          >
            <div className="rounded-[2rem] bg-zinc-950 p-7 text-white">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-zinc-400">
                Delivery Model
              </p>

              <h2 className="mt-4 text-3xl font-black tracking-tight">
                Solo-led strategy. Agency-backed execution.
              </h2>

              <p className="mt-4 leading-7 text-zinc-300">
                You get the accountability and direct communication of a
                founder-led studio, with the ability to scale through trusted
                international software partners when the project needs more
                engineering capacity.
              </p>

              <div className="mt-8 grid gap-4">
                {stats.map((stat) => (
                  <div key={stat.label} className="rounded-2xl bg-white/10 p-4">
                    <p className="text-xs font-bold uppercase tracking-widest text-zinc-400">
                      {stat.label}
                    </p>
                    <p className="mt-1 text-2xl font-black text-white">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Manifesto */}
      <ManifestoSection />

      {/* Betopia Group / Enterprise Partnership */}
      <BetopiaGroupPartners />

      {/* Solutions */}
      <section id="solutions" className="px-6 py-20">
        <SectionHeader
          eyebrow="What We Deliver"
          title="Enterprise software, automation, and growth infrastructure"
          description="Beyond websites, I help businesses design and build the systems that capture demand, communicate with clients, automate operations, and turn attention into measurable revenue."
        />

        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2 xl:grid-cols-3">
          {deliverySystems.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.45, delay: index * 0.04 }}
              className="group flex h-full flex-col rounded-[2rem] border border-zinc-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-zinc-950 text-lg font-black text-white">
                  {item.icon}
                </span>

                <CheckCircle2 className="h-5 w-5 text-zinc-300 transition group-hover:text-zinc-950" />
              </div>

              <h3 className="text-2xl font-black tracking-tight text-zinc-950">
                {item.title}
              </h3>

              <p className="mt-4 flex-1 leading-7 text-zinc-600">
                {item.description}
              </p>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Operating System */}
      <section className="bg-zinc-50 px-6 py-20">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-zinc-500">
              Operating System
            </p>

            <h2 className="mt-4 text-3xl font-black tracking-tight md:text-5xl">
              Agile enough to move fast. Pragmatic enough to ship what matters.
            </h2>

            <p className="mt-5 leading-8 text-zinc-600">
              The goal is not to over-engineer. The goal is to understand the
              business, identify the bottleneck, build the right system, and
              improve it through real feedback. Strategy, design, engineering,
              automation, and launch support stay connected from day one.
            </p>
          </div>

          <div className="rounded-[2rem] border border-zinc-200 bg-white p-6 shadow-sm">
            <div className="grid gap-3">
              {processSteps.map((step, index) => (
                <div
                  key={step}
                  className="flex gap-4 rounded-2xl border border-zinc-100 bg-zinc-50 p-4"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-zinc-950 text-sm font-black text-white">
                    {index + 1}
                  </span>

                  <p className="font-semibold leading-7 text-zinc-700">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="px-6 py-20">
        <SectionHeader
          eyebrow="Selected Work"
          title="Projects that show practical software delivery"
          description="A mix of web platforms, learning systems, dashboards, cloud applications, AI workflows, and production-ready interfaces."
        />

        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="bg-zinc-50 px-6 py-20">
        <SectionHeader
          eyebrow="Proof"
          title="5-star feedback from real delivery work"
          description="Client and partner feedback from projects across education, SaaS, e-commerce, analytics, AI, cloud, and product development."
        />

        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={`${testimonial.company}-${index}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.45, delay: index * 0.04 }}
            >
              <TestimonialCard testimonial={testimonial} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="px-6 py-20">
        <div className="mx-auto grid max-w-7xl gap-8 rounded-[2.5rem] bg-zinc-950 p-8 text-white shadow-2xl md:p-12 lg:grid-cols-[0.85fr_1.15fr] lg:p-14">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-zinc-400">
              Start a Project
            </p>

            <h2 className="mt-4 text-3xl font-black tracking-tight md:text-5xl">
              Need a website, AI system, automation backend, or enterprise
              software solution?
            </h2>

            <p className="mt-5 max-w-2xl leading-7 text-zinc-300">
              Send a message directly from this page. I can help scope the
              project, identify the fastest path to launch, and bring in agency
              partners when the build requires larger engineering capacity.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <a
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3 font-bold text-white transition hover:-translate-y-0.5 hover:bg-white hover:text-zinc-950"
              >
                Book Call
                <CalendarDays className="ml-2 h-4 w-4" />
              </a>

              <a
                href={profile.resume}
                className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3 font-bold text-white transition hover:-translate-y-0.5 hover:bg-white hover:text-zinc-950"
              >
                Download Resume
                <Download className="ml-2 h-4 w-4" />
              </a>
            </div>
          </div>

          <ContactForm />
        </div>
      </section>

      <Footer />
    </main>
  );
}
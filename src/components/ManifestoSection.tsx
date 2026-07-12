"use client";

import { motion } from "framer-motion";
import {
  CheckCircle2,
  Compass,
  Eye,
  GitBranch,
  HeartHandshake,
  IterationCcw,
  Scale,
  ShieldCheck,
  UsersRound,
} from "lucide-react";

const principles = [
  {
    icon: HeartHandshake,
    title: "People before systems",
    text: "Technology should serve people before states, markets, institutions, or empires. The goal of AI is not domination — it is dignity, capability, and human flourishing.",
  },
  {
    icon: IterationCcw,
    title: "Ship, learn, improve",
    text: "Good software is built through feedback, iteration, and humility. Move fast, but do not break people’s lives, rights, jobs, communities, or trust.",
  },
  {
    icon: UsersRound,
    title: "Build with the affected",
    text: "The people impacted by technology should have a voice in how it is designed, deployed, measured, and improved.",
  },
  {
    icon: ShieldCheck,
    title: "Safety and freedom together",
    text: "Safety without freedom becomes control. Freedom without safety becomes chaos. Humane technology protects both.",
  },
  {
    icon: Eye,
    title: "Transparent and contestable AI",
    text: "AI systems used in high-impact decisions should be transparent, accountable, contestable, and limited by law. No algorithm should decide someone’s future without a right to understand, challenge, and appeal it.",
  },
  {
    icon: GitBranch,
    title: "Open where possible",
    text: "The future should be open where possible, private where necessary, and democratic always. Software should reduce dependency on powerful institutions, not deepen it.",
  },
  {
    icon: Scale,
    title: "Power should be distributed",
    text: "Progress is not measured by how much power we concentrate. Progress is measured by how much agency, opportunity, and capability we distribute.",
  },
  {
    icon: Compass,
    title: "Practical technology for real problems",
    text: "The highest use of engineering is building better schools, hospitals, cities, farms, climate systems, businesses, and communities — not systems of fear and domination.",
  },
];

export function ManifestoSection() {
  return (
    <section
      id="manifesto"
      className="relative overflow-hidden bg-white px-6 py-20 text-zinc-950 dark:bg-zinc-950 dark:text-white"
    >
      <div className="absolute left-1/2 top-0 -z-10 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-zinc-200 blur-3xl dark:bg-zinc-800" />

      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-12 max-w-4xl text-center"
        >
          <div className="mb-5 inline-flex items-center rounded-full border border-zinc-200 bg-zinc-50 px-4 py-2 text-sm font-bold text-zinc-700 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
            <CheckCircle2 className="mr-2 h-4 w-4" />
            Builder Manifesto
          </div>

          <h2 className="text-balance font-display text-3xl font-black tracking-tight md:text-5xl">
            Human-centered, agile, and pragmatic technology
          </h2>

          <p className="mt-5 text-base leading-8 text-zinc-600 md:text-lg dark:text-zinc-400">
            I believe technology should expand human freedom, not reduce people
            into data points. My approach is practical: build useful systems,
            test with real users, protect rights, measure outcomes, and improve
            continuously.
          </p>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {principles.map((principle, index) => {
            const Icon = principle.icon;

            return (
              <motion.article
                key={principle.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.45, delay: index * 0.04 }}
                className="group rounded-[2rem] border border-zinc-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-zinc-800 dark:bg-zinc-900"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-950 text-white dark:bg-white dark:text-zinc-950">
                  <Icon className="h-5 w-5" />
                </div>

                <h3 className="mt-5 text-xl font-black tracking-tight">
                  {principle.title}
                </h3>

                <p className="mt-3 leading-7 text-zinc-600 dark:text-zinc-400">
                  {principle.text}
                </p>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mx-auto mt-10 max-w-5xl rounded-[2rem] border border-zinc-200 bg-zinc-950 p-8 text-white shadow-2xl dark:border-zinc-800 dark:bg-white dark:text-zinc-950"
        >
          <p className="text-lg font-semibold leading-8 md:text-xl">
            “The world does not need AI that helps the powerful dominate faster.
            It needs AI that helps ordinary people solve real problems. Even if
            domination produced order, efficiency, or victory, it would still be
            wrong — because no human being should be treated merely as
            infrastructure for another person’s power.”
          </p>
        </motion.div>
      </div>
    </section>
  );
}
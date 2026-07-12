"use client";

import Image, { type StaticImageData } from "next/image";
import { motion } from "framer-motion";
import {
  Building2,
  ExternalLink,
  Globe2,
  Layers3,
  UsersRound,
} from "lucide-react";

import bdcallingLogo from "@/assets/bdcalling.png";
import bdcallingAcademyLogo from "@/assets/bdcallingAcademy.png";
import betopiaLimitedLogo from "@/assets/Betopia Limited.png";
import beupInTechLogo from "@/assets/beUP In-Tech.png";
import claystoneLogo from "@/assets/Claystone.png";
import dataInsightLogo from "@/assets/DataInsight.webp";
import fireAiLogo from "@/assets/FIRE AI.png";
import opsoriAgroLogo from "@/assets/Opsori Agro Ltd.png";
import pixeloraStudioLogo from "@/assets/Pixelora Studio.png";
import pulseGridLogo from "@/assets/PulseGrid.png";
import rmaniLogo from "@/assets/rmani-logo.png";

const BETOPIA_URL = "https://betopiagroup.com";

type BetopiaCompany = {
  name: string;
  logo: StaticImageData;
  websiteUrl: string;
  note?: string;
};

const betopiaCompanies: BetopiaCompany[] = [
  {
    name: "bdcalling",
    logo: bdcallingLogo,
    websiteUrl: "https://bdcalling.com/",
  },
  {
    name: "bdcalling Academy",
    logo: bdcallingAcademyLogo,
    websiteUrl: "https://bdcallingacademy.com/",
  },
  {
    name: "Betopia Limited",
    logo: betopiaLimitedLogo,
    websiteUrl: "https://www.betopialimited.com/",
  },
  {
    name: "beUP In-Tech",
    logo: beupInTechLogo,
    websiteUrl: "https://beupintech.com/",
  },
  {
    name: "Claystone",
    logo: claystoneLogo,
    websiteUrl: "https://betopiagroup.com/ventures",
    note: "Betopia Group fallback",
  },
  {
    name: "DataInsight",
    logo: dataInsightLogo,
    websiteUrl: "https://datainsightio.com/",
  },
  {
    name: "FIRE AI",
    logo: fireAiLogo,
    websiteUrl: "https://betopia.ai/",
    note: "Betopia AI ecosystem",
  },
  {
    name: "Opsori Agro Ltd",
    logo: opsoriAgroLogo,
    websiteUrl: "https://betopiagroup.com/ventures",
    note: "Betopia Group fallback",
  },
  {
    name: "Pixelora Studio",
    logo: pixeloraStudioLogo,
    websiteUrl: "https://www.pixelora.org/",
  },
  {
    name: "PulseGrid",
    logo: pulseGridLogo,
    websiteUrl: "https://betopiapulsegrid.com/",
  },
  {
    name: "Rmani",
    logo: rmaniLogo,
    websiteUrl: "#contact",
    note: "Contact Royian",
  },
];

// Each marquee row renders the list twice for a seamless loop; the second
// copy is decorative only (hidden from AT and removed from tab order).
const firstRow = [...betopiaCompanies, ...betopiaCompanies];

const secondRow = [...betopiaCompanies]
  .reverse()
  .concat([...betopiaCompanies].reverse());

export function BetopiaGroupPartners() {
  return (
    <section
      id="large-scale"
      className="relative overflow-hidden border-y border-zinc-200 bg-zinc-950 px-6 py-24 text-white dark:border-zinc-800 dark:bg-black"
    >
      <div className="absolute left-1/2 top-0 h-[460px] w-[460px] -translate-x-1/2 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-white/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-4xl text-center">
          <div className="mb-5 inline-flex items-center rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-bold text-zinc-200 backdrop-blur">
            <Building2 className="mr-2 h-4 w-4" />
            Betopia Group Partnership
          </div>

          <h2 className="text-balance font-display text-3xl font-black tracking-tight md:text-5xl">
            Building enterprise-level software with Betopia Group
          </h2>

          <p className="mt-5 text-base leading-8 text-zinc-400 md:text-lg">
            I am in partnership with Betopia Group, a collective of technology,
            software, AI, cloud, education, and digital service companies with
            access to a network of 5,000+ engineers. Together, we can support
            large-scale software products, enterprise platforms, automation
            systems, AI solutions, and full-stack product development for clients
            that need serious technical execution.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 font-bold text-zinc-950 transition hover:-translate-y-0.5 hover:bg-zinc-200"
            >
              Start a large-scale project
            </a>

            <a
              href={BETOPIA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-3 font-bold text-white transition hover:-translate-y-0.5 hover:bg-white hover:text-zinc-950"
            >
              Visit Betopia Group
              <ExternalLink className="ml-2 h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mb-14 grid gap-5 md:grid-cols-3">
          {[
            {
              icon: UsersRound,
              label: "Engineering Network",
              value: "5,000+",
              text: "Access to a broad technical network for complex product delivery.",
            },
            {
              icon: Layers3,
              label: "Project Scale",
              value: "Enterprise",
              text: "Support for platforms, dashboards, AI systems, automation, and cloud products.",
            },
            {
              icon: Globe2,
              label: "Delivery Model",
              value: "International",
              text: "Remote-first collaboration for clients building across markets and industries.",
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-6 shadow-2xl shadow-black/20 backdrop-blur"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-zinc-950">
                  <Icon className="h-5 w-5" />
                </div>

                <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">
                  {item.label}
                </p>

                <h3 className="mt-2 text-3xl font-black">{item.value}</h3>

                <p className="mt-3 leading-7 text-zinc-400">{item.text}</p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="relative">
        <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-24 bg-gradient-to-r from-zinc-950 to-transparent dark:from-black" />
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-24 bg-gradient-to-l from-zinc-950 to-transparent dark:from-black" />

        <motion.div
          animate={{ x: ["-50%", "0%"] }}
          transition={{ duration: 38, repeat: Infinity, ease: "linear" }}
          className="flex w-max gap-4"
        >
          {firstRow.map((company, index) => (
            <CompanyLogoCard
              key={`top-${company.name}-${index}`}
              company={company}
              decorative={index >= betopiaCompanies.length}
            />
          ))}
        </motion.div>

        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
          className="mt-4 flex w-max gap-4"
        >
          {secondRow.map((company, index) => (
            <CompanyLogoCard
              key={`bottom-${company.name}-${index}`}
              company={company}
              decorative={index >= betopiaCompanies.length}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function CompanyLogoCard({
  company,
  decorative = false,
}: {
  company: BetopiaCompany;
  decorative?: boolean;
}) {
  const isInternalAnchor = company.websiteUrl.startsWith("#");

  return (
    <a
      href={company.websiteUrl}
      target={isInternalAnchor ? undefined : "_blank"}
      rel={isInternalAnchor ? undefined : "noopener noreferrer"}
      aria-label={decorative ? undefined : `Visit ${company.name}`}
      aria-hidden={decorative || undefined}
      tabIndex={decorative ? -1 : undefined}
      title={company.note ? `${company.name} — ${company.note}` : company.name}
      className="group flex h-28 min-w-[240px] items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] px-6 shadow-xl shadow-black/10 backdrop-blur transition hover:-translate-y-1 hover:border-white/30 hover:bg-white/[0.1]"
    >
      <Image
        src={company.logo}
        alt={`${company.name} logo`}
        width={190}
        height={70}
        className="max-h-16 w-auto object-contain opacity-90 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0"
      />

      <span className="sr-only">
        {company.note ? `${company.name} — ${company.note}` : company.name}
      </span>
    </a>
  );
}
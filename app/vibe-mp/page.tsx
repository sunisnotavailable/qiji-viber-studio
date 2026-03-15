"use client";

import { motion, type Variants } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { ShinyButton } from "@/components/magicui/shiny-button";
import { siteConfig } from "@/config/site";
import { MappingSkillCase } from "@/components/mapping-skill-case";
import { AgenticReproductions } from "@/components/agentic-reproductions";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const, delay: i * 0.1 },
  }),
};

function SectionHeader({ index, en, zh }: { index: string; en: string; zh: string }) {
  return (
    <div className="mb-10 flex items-start gap-4">
      <span className="mt-1 font-mono text-xs text-[#0052D4]/50">{index}</span>
      <div>
        <h2 className="text-2xl font-bold text-white">{en}</h2>
        <p className="mt-0.5 text-sm text-white/30">{zh}</p>
      </div>
    </div>
  );
}

export default function VibeMPPage() {
  const product = siteConfig.products.find((p) => p.id === "vibe-mp")!;
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Back button */}
      <Link
        href="/"
        className="fixed left-6 top-6 z-50 flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/60 backdrop-blur-sm transition-all hover:border-[#0052D4]/40 hover:text-white"
      >
        <ArrowLeft size={14} />
        Back
      </Link>

      <div className="mx-auto max-w-5xl px-8 pb-32 pt-28">
        {/* Header */}
        <motion.div
          className="mb-20"
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        >
          <motion.span
            variants={fadeUp}
            className="mb-4 inline-block rounded-full border border-[#0052D4]/40 bg-[#0052D4]/10 px-4 py-1 text-xs font-medium tracking-widest text-[#0052D4] uppercase"
          >
            {product.tag}
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="mb-6 text-fluid-h1 font-bold tracking-tight text-white"
          >
            {product.name}
            <span className="ml-3 text-3xl font-normal text-white/30 md:text-5xl">
              ({product.subtitle})
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="max-w-2xl text-fluid-body leading-relaxed text-white/50"
          >
            {(product as any).intro}
          </motion.p>
        </motion.div>

        {/* Divider */}
        <div className="mb-20 h-px bg-gradient-to-r from-[#0052D4]/30 via-white/5 to-transparent" />

        {/* Section 1 — Self-developed Skills */}
        <motion.section
          className="mb-24"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
        >
          <motion.div variants={fadeUp}>
            <SectionHeader index="01" en="Self-developed Skills" zh="自研 Skills 实践" />
          </motion.div>

          {/* Browser Mockup */}
          <motion.div variants={fadeUp} custom={1}>
            <div className="relative rounded-2xl border border-[#0052D4]/20 bg-[#0d0d0d] shadow-[0_0_60px_-10px_rgba(0,82,212,0.4)]">
              {/* Browser chrome */}
              <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-3">
                <span className="h-3 w-3 rounded-full bg-white/10" />
                <span className="h-3 w-3 rounded-full bg-white/10" />
                <span className="h-3 w-3 rounded-full bg-white/10" />
                <div className="ml-3 flex-1 rounded-md bg-white/[0.04] px-3 py-1 text-xs text-white/20">
                  miracleplus-beijing.github.io/vibe-miracleplus-skills
                </div>
              </div>

              {/* Screenshot */}
              <div className="relative overflow-hidden rounded-b-2xl">
                <Image
                  src="/images/mp-screenshot.png"
                  alt="Vibe MP Skill Screenshot"
                  width={1200}
                  height={700}
                  className="w-full object-cover"
                  priority
                  suppressHydrationWarning
                />
                {/* Bottom fade */}
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0d0d0d] to-transparent" />
              </div>
            </div>

            {/* Launch button */}
            <div className="mt-6 flex justify-center">
              <ShinyButton href="https://miracleplus-beijing.github.io/vibe-miracleplus-skills/">Launch Skill</ShinyButton>
            </div>
          </motion.div>
        </motion.section>

        {/* Section 2 — Internal Practices */}
        <motion.section
          className="mb-24"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
        >
          <motion.div variants={fadeUp}>
            <SectionHeader index="02" en="Internal Practices" zh="OpenClaw + Skills 内部实践" />
          </motion.div>

          <motion.div variants={fadeUp} custom={1}>
            <MappingSkillCase />
          </motion.div>
        </motion.section>

        {/* Section 3 — Paper Reproductions */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
        >
          <motion.div variants={fadeUp}>
            <SectionHeader index="03" en="Agentic Reproductions" zh="论文复现案例" />
          </motion.div>

          <motion.div variants={fadeUp} custom={1}>
            <AgenticReproductions />
          </motion.div>
        </motion.section>
      </div>
    </main>
  );
}

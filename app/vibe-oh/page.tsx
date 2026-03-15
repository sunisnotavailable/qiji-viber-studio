"use client";

import { motion, type Variants } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" as const, delay: i * 0.12 },
  }),
};

const popIn: Variants = {
  hidden: { opacity: 0, scale: 0.94, y: 28 },
  visible: (i = 0) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const, delay: i * 0.15 },
  }),
};

/* ── Feature card ── */
function FeatureCard({
  index,
  label,
  title,
  desc,
  image,
  i,
}: {
  index: string;
  label: string;
  title: string;
  desc: string;
  image?: string;
  i: number;
}) {
  return (
    <motion.div
      custom={i}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      variants={popIn}
      whileHover={{ scale: 1.015, boxShadow: "0 0 40px -10px rgba(0,82,212,0.35)" }}
      className="group relative flex flex-col glass-card rounded-2xl overflow-hidden transition-colors duration-300 hover:border-[#0052D4]/35"
    >
      {/* Top accent */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#0052D4]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Image area */}
      {image && (
        <div className="relative w-full overflow-hidden border-b border-white/[0.05]" style={{ height: 220 }}>
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover object-top"
            suppressHydrationWarning
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0d0d0d]" />
        </div>
      )}

      {/* Body */}
      <div className="flex flex-col gap-3 p-7 flex-1">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[10px] text-[#0052D4]/50">{index}</span>
          <span className="rounded-full border border-[#0052D4]/30 bg-[#0052D4]/10 px-2.5 py-0.5 text-[10px] font-medium text-[#0052D4]">
            {label}
          </span>
        </div>
        <h3 className="text-xl font-bold text-white">{title}</h3>
        <p className="text-fluid-body leading-relaxed text-white/40">{desc}</p>
      </div>
    </motion.div>
  );
}

/* ── Browser mockup wrapper ── */
function BrowserMockup({ src, alt, url }: { src: string; alt: string; url: string }) {
  return (
    <div className="rounded-2xl border border-[#0052D4]/20 bg-[#0d0d0d] overflow-hidden shadow-[0_0_60px_-10px_rgba(0,82,212,0.35)]">
      <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-red-500/50" />
        <span className="h-3 w-3 rounded-full bg-yellow-500/50" />
        <span className="h-3 w-3 rounded-full bg-green-500/50" />
        <div className="ml-3 flex-1 rounded-md bg-white/[0.04] px-3 py-1 text-xs text-white/20">{url}</div>
      </div>
      <div className="relative overflow-hidden">
        <Image
          src={src}
          alt={alt}
          width={1200}
          height={700}
          className="w-full object-cover"
          suppressHydrationWarning
        />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0d0d0d] to-transparent" />
      </div>
    </div>
  );
}

const features = [
  {
    index: "01",
    label: "Pre-OH",
    title: "Pre-OH 项目摘要",
    desc: "在每次 Office Hours 开始前，系统自动抓取项目最新进展，生成结构化摘要，让导师在 30 秒内掌握核心上下文，将有限的交流时间聚焦在真正重要的决策上。",
    image: undefined,
  },
  {
    index: "02",
    label: "Pitch Practice",
    title: "Pitch Practice (P.P)",
    desc: "多模态 Pitch 评审系统，支持视角切换——以投资人视角审视商业逻辑，以 Lead 视角审视技术可行性。AI 实时给出结构化反馈，帮助创始人在真实 Demo Day 前完成高强度打磨。",
    image: "/images/oh-pp.png",
  },
  {
    index: "03",
    label: "Vibe Batch",
    title: "Vibe Batch 批次管理",
    desc: "通过语音或文字即时查询任意项目的当前状态、里程碑进展与待办事项。无需翻阅文档，一句话获取整个 Batch 的全局视图，让项目管理真正做到零摩擦。",
    image: undefined,
  },
];

export default function VibeOHPage() {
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

        {/* ── Hero ── */}
        <motion.div
          className="relative mb-24"
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        >
          {/* Floating login screenshot */}
          <motion.div
            variants={fadeUp}
            custom={3}
            className="absolute -right-4 top-0 hidden w-64 opacity-20 blur-[1px] md:block pointer-events-none"
          >
            <Image
              src="/images/oh-login.png"
              alt="Vibe OH Login"
              width={400}
              height={300}
              className="rounded-xl border border-white/10 object-cover"
              suppressHydrationWarning
            />
          </motion.div>

          <motion.span
            variants={fadeUp}
            className="mb-4 inline-block rounded-full border border-[#0052D4]/40 bg-[#0052D4]/10 px-4 py-1 text-xs font-medium tracking-widest text-[#0052D4] uppercase"
          >
            Community · cc.miracleplus.com
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="mb-2 text-fluid-h1 font-bold tracking-tight text-white"
          >
            Vibe OH
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mb-6 text-fluid-h2 font-light text-[#0052D4]/70"
          >
            MiraclePlus AI Brain
          </motion.p>

          <motion.p variants={fadeUp} className="max-w-2xl text-fluid-body leading-relaxed text-white/50">
            Vibe OH 是 Claude Code 的 Web 友好封装，也是奇绩创坛的 AI 大脑。它将内部知识库、项目隔离机制与多模态交互能力融为一体，让每一位创始人和导师都能以最低摩擦的方式调用 AI 的全部潜力——无需配置，打开即用。
          </motion.p>
        </motion.div>

        <div className="mb-20 h-px bg-gradient-to-r from-[#0052D4]/30 via-white/5 to-transparent" />

        {/* ── Module Grid ── */}
        <motion.section
          className="mb-24"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        >
          <motion.div variants={fadeUp} className="mb-10 flex items-start gap-4">
            <span className="mt-1 font-mono text-xs text-[#0052D4]/50">01</span>
            <div>
              <h2 className="text-2xl font-bold text-white">Core Modules</h2>
              <p className="mt-0.5 text-sm text-white/30">三大核心功能模块</p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {features.map((f, i) => (
              <FeatureCard key={f.index} {...f} i={i} />
            ))}
          </div>
        </motion.section>

        {/* ── Tech Capability ── */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
        >
          <motion.div variants={fadeUp} className="mb-10 flex items-start gap-4">
            <span className="mt-1 font-mono text-xs text-[#0052D4]/50">02</span>
            <div>
              <h2 className="text-2xl font-bold text-white">Tech Capabilities</h2>
              <p className="mt-0.5 text-sm text-white/30">核心技术能力</p>
            </div>
          </motion.div>

          {/* Two capability cards */}
          <motion.div
            variants={fadeUp}
            custom={1}
            className="mb-10 grid grid-cols-1 gap-5 md:grid-cols-2"
          >
            <div className="glass-card rounded-2xl p-7 hover:border-[#0052D4]/30 transition-colors duration-200">
              <span className="mb-3 inline-block rounded-full border border-[#0052D4]/30 bg-[#0052D4]/10 px-3 py-0.5 text-[10px] font-medium text-[#0052D4]">
                Internal Knowledge Base
              </span>
              <h4 className="mb-2 text-lg font-bold text-white">奇绩内部知识库集成</h4>
              <p className="text-fluid-body leading-relaxed text-white/40">
                Vibe OH 深度接入奇绩创坛的内部知识体系，包含历届 Batch 的项目档案、导师经验沉淀与方法论文档。AI 在回答时能够精准引用内部上下文，而非泛化的互联网知识，确保每一条建议都具备奇绩视角。
              </p>
            </div>

            <div className="glass-card rounded-2xl p-7 hover:border-[#0052D4]/30 transition-colors duration-200">
              <span className="mb-3 inline-block rounded-full border border-[#0052D4]/30 bg-[#0052D4]/10 px-3 py-0.5 text-[10px] font-medium text-[#0052D4]">
                Project Isolation
              </span>
              <h4 className="mb-2 text-lg font-bold text-white">项目隔离机制</h4>
              <p className="text-fluid-body leading-relaxed text-white/40">
                每个创业项目拥有独立的上下文沙箱，AI 严格在项目边界内工作，确保不同团队的敏感信息完全隔离。创始人可以放心地将核心商业逻辑、技术架构与竞争策略输入系统，无需担忧信息泄露。
              </p>
            </div>
          </motion.div>

          {/* Logic screenshot */}
          <motion.div variants={fadeUp} custom={2}>
            <BrowserMockup
              src="/images/oh-logic.png"
              alt="Vibe OH Directory Logic"
              url="cc.miracleplus.com — project context"
            />
          </motion.div>
        </motion.section>
      </div>
    </main>
  );
}

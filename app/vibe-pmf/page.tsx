"use client";

import { motion, type Variants } from "framer-motion";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" as const, delay: i * 0.1 },
  }),
};

const popIn: Variants = {
  hidden: { opacity: 0, scale: 0.93, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const, delay: i * 0.12 },
  }),
};

/* ── Five-layer data ── */
const layers = [
  {
    id: "L0",
    name: "Mirror Agent",
    match: "Founder-Intent Matching",
    zh: "创始人意图镜像",
    desc: "帮创始人把隐含假设说出来，追踪认知变化。",
    case: "王芳的项目案例：[待填充]",
    color: "from-[#0052D4]/30 to-[#0052D4]/5",
    feedbackTo: [],
  },
  {
    id: "L1",
    name: "Scanner Agent",
    match: "Intent-Problem Matching",
    zh: "意图-问题匹配",
    desc: "7×24 监控领域信号，发现真实问题。",
    case: "市场扫描案例：[待填充]",
    color: "from-[#0052D4]/40 to-[#0052D4]/8",
    feedbackTo: [],
  },
  {
    id: "L2",
    name: "Explorer Agent",
    match: "Problem-Solution Matching",
    zh: "问题-方案匹配",
    desc: "最小代价试错，多路径并行实验。",
    case: "实验路径案例：[待填充]",
    color: "from-[#0052D4]/50 to-[#0052D4]/10",
    feedbackTo: [],
  },
  {
    id: "L3",
    name: "Resonator Agent",
    match: "Solution-Market Matching",
    zh: "方案-市场共振",
    desc: "追踪 Vohra 指标与细分市场信号。",
    case: "共振信号案例：[待填充]",
    color: "from-[#0052D4]/60 to-[#0052D4]/15",
    feedbackTo: ["L1", "L0"],
  },
  {
    id: "L4",
    name: "Scaler Agent",
    match: "Market-Scale Matching",
    zh: "市场-规模匹配",
    desc: "单元经济模型监控与规模化预警。",
    case: "规模化预警案例：[待填充]",
    color: "from-[#0052D4]/70 to-[#0052D4]/20",
    feedbackTo: [],
  },
];

/* ── PMF Growth pipeline ── */
const pipeline = [
  { label: "Data Base", sub: "Vibe MP 数据底座", icon: "◈" },
  { label: "Skill Standard", sub: "标准化 Skill 体系", icon: "◎" },
  { label: "OH Agent Mode", sub: "Office Hours AI 模式", icon: "◉" },
  { label: "PMF Engine", sub: "五层认知引擎", icon: "✦" },
];

/* ── Skill Market reasons ── */
const skillMarketReasons = [
  {
    title: "High Trust",
    zh: "高信任度",
    desc: "在奇绩生态内流通的 Skill，经过真实项目验证，而非公开市场的未经检验的方案。",
  },
  {
    title: "Shared Context",
    zh: "共享上下文",
    desc: "所有 Skill 构建在同一套奇绩内部知识体系之上，无需重新解释背景，直接复用。",
  },
  {
    title: "Iteration Density",
    zh: "高密度迭代",
    desc: "封闭生态内的快速反馈循环，让每个 Skill 的迭代速度远超公开市场的平均水平。",
  },
];

export default function VibePMFPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Back */}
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
          className="mb-24"
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        >
          <motion.span
            variants={fadeUp}
            className="mb-4 inline-block rounded-full border border-[#0052D4]/40 bg-[#0052D4]/10 px-4 py-1 text-xs font-medium tracking-widest text-[#0052D4] uppercase"
          >
            Methodology
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="mb-2 text-5xl font-bold tracking-tight text-white md:text-7xl"
          >
            Vibe PMF
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mb-6 text-2xl font-light text-[#0052D4]/70 md:text-3xl"
          >
            五层认知引擎
          </motion.p>

          <motion.p variants={fadeUp} className="max-w-2xl text-base leading-relaxed text-white/50">
            Vibe PMF 是奇绩创坛从数百个早期项目中提炼的系统化方法论。它将 PMF 验证拆解为五个认知层级，每一层由专属 Agent 驱动，形成从创始人意图到规模化预警的完整闭环——用数据驱动替代直觉驱动，让每一次迭代都有迹可循。
          </motion.p>
        </motion.div>

        <div className="mb-20 h-px bg-gradient-to-r from-[#0052D4]/30 via-white/5 to-transparent" />

        {/* ── Five-Layer Engine ── */}
        <motion.section
          className="mb-28"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        >
          <motion.div variants={fadeUp} className="mb-12 flex items-start gap-4">
            <span className="mt-1 font-mono text-xs text-[#0052D4]/50">01</span>
            <div>
              <h2 className="text-2xl font-bold text-white">Five-Layer Cognitive Engine</h2>
              <p className="mt-0.5 text-sm text-white/30">五层认知引擎 · L0 → L4</p>
            </div>
          </motion.div>

          <div className="relative space-y-4">
            {/* Vertical connector line */}
            <div className="absolute left-[2.35rem] top-8 bottom-8 w-px bg-gradient-to-b from-[#0052D4]/40 via-[#0052D4]/20 to-transparent hidden md:block" />

            {layers.map((layer, i) => (
              <motion.div
                key={layer.id}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-40px" }}
                variants={popIn}
                className="layer-pulse glass-card group relative flex gap-6 rounded-2xl p-6"
                style={{ animationDelay: `${i * 0.6}s` }}
              >
                {/* Hover glow */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#0052D4]/0 to-[#0052D4]/0 group-hover:from-[#0052D4]/5 group-hover:to-transparent transition-all duration-500" />

                {/* Layer badge */}
                <div className="relative z-10 flex-shrink-0">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#0052D4]/30 bg-[#0052D4]/10 font-mono text-sm font-bold text-[#0052D4]">
                    {layer.id}
                  </div>
                </div>

                {/* Content */}
                <div className="relative z-10 flex-1 min-w-0">
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <h3 className="text-fluid-h3 font-bold text-white">{layer.name}</h3>
                    <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 text-fluid-mono text-white/30">
                      {layer.match}
                    </span>
                    <span className="text-fluid-mono text-[#0052D4]/60">{layer.zh}</span>
                  </div>
                  <p className="text-fluid-body leading-relaxed text-white/50">{layer.desc}</p>

                  {/* Feedback beam */}
                  {layer.feedbackTo.length > 0 && (
                    <div className="mt-4">
                      <div className="flex items-center gap-3">
                        <span className="text-fluid-mono text-white/20">Feedback loop</span>
                        {/* Animated SVG beam */}
                        <svg width="60" height="12" viewBox="0 0 60 12" className="overflow-visible">
                          <motion.path
                            d="M0 6 Q30 0 60 6"
                            fill="none"
                            stroke="#0052D4"
                            strokeWidth="1.5"
                            strokeDasharray="4 3"
                            initial={{ pathLength: 0, opacity: 0 }}
                            whileInView={{ pathLength: 1, opacity: 0.6 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.2, delay: i * 0.15 + 0.5 }}
                          />
                          <motion.circle
                            cx="60" cy="6" r="2.5"
                            fill="#0052D4"
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: [0, 1, 0.4, 1] }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.5, delay: i * 0.15 + 1.2, repeat: Infinity, repeatDelay: 2 }}
                          />
                        </svg>
                        <div className="flex gap-1.5">
                          {layer.feedbackTo.map((t) => (
                            <span
                              key={t}
                              className="rounded-full border border-[#0052D4]/30 bg-[#0052D4]/10 px-2 py-0.5 font-mono text-fluid-mono text-[#0052D4]/70"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Right accent bar */}
                <div className={`absolute right-0 top-4 bottom-4 w-0.5 rounded-full bg-gradient-to-b ${layer.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* ── PMF Growth Pipeline ── */}
        <motion.section
          className="mb-28"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        >
          <motion.div variants={fadeUp} className="mb-12 flex items-start gap-4">
            <span className="mt-1 font-mono text-fluid-mono text-[#0052D4]/50">02</span>
            <div>
              <h2 className="text-fluid-h2 font-bold text-white">PMF Growth Path</h2>
              <p className="mt-0.5 text-fluid-mono text-white/30">从 Vibe MP 到 PMF 引擎的生长路径</p>
            </div>
          </motion.div>

          <div className="flex flex-col gap-3 md:flex-row md:items-stretch md:gap-0">
            {pipeline.map((step, i) => (
              <div key={step.label} className="flex flex-col md:flex-row md:items-center flex-1 min-w-0">
                <motion.div
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={popIn}
                  className="glass-card flex-1 rounded-2xl p-6"
                >
                  <div className="mb-3 text-2xl text-[#0052D4]">{step.icon}</div>
                  <p className="text-fluid-h3 font-bold text-white">{step.label}</p>
                  <p className="mt-1 text-fluid-mono text-white/30">{step.sub}</p>
                </motion.div>

                {i < pipeline.length - 1 && (
                  <motion.div
                    className="flex items-center justify-center py-2 md:py-0 md:px-3"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.12 + 0.3 }}
                  >
                    <div className="h-8 w-px bg-gradient-to-b from-[#0052D4]/40 to-transparent md:h-px md:w-8 md:bg-gradient-to-r" />
                    <div className="h-1.5 w-1.5 rounded-full bg-[#0052D4]/60 shadow-[0_0_6px_2px_rgba(0,82,212,0.5)]" />
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </motion.section>

        {/* ── Skill Market ── */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        >
          <motion.div variants={fadeUp} className="mb-12 flex items-start gap-4">
            <span className="mt-1 font-mono text-fluid-mono text-[#0052D4]/50">03</span>
            <div>
              <h2 className="text-fluid-h2 font-bold text-white">Skill Market</h2>
              <p className="mt-0.5 text-fluid-mono text-white/30">为什么内部市场优于公开市场</p>
            </div>
          </motion.div>

          {/* Core principle */}
          <motion.div
            variants={fadeUp}
            custom={1}
            className="mb-8 rounded-2xl border border-[#0052D4]/20 bg-[#0052D4]/5 p-8 backdrop-blur-sm"
          >
            <p className="text-fluid-h3 font-medium leading-relaxed text-white/70">
              "分享的是<span className="text-[#0052D4]">过去的经验</span>，而非<span className="text-white/40">当前的竞争优势</span>。"
            </p>
            <p className="mt-3 text-fluid-body text-white/30">
              奇绩 Skill Market 的核心逻辑：创始人将已验证的方法论沉淀为可复用的 Skill，在生态内共享——这不会削弱自身竞争力，反而通过协作加速整个生态的进化速度。
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {skillMarketReasons.map((r, i) => (
              <motion.div
                key={r.title}
                custom={i + 2}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={popIn}
                className="glass-card rounded-2xl p-7"
              >
                <span className="mb-3 inline-block rounded-full border border-[#0052D4]/30 bg-[#0052D4]/10 px-3 py-0.5 text-fluid-mono font-medium text-[#0052D4]">
                  {r.title}
                </span>
                <h4 className="mb-2 text-fluid-h3 font-bold text-white">{r.zh}</h4>
                <p className="text-fluid-body leading-relaxed text-white/40">{r.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>
    </main>
  );
}

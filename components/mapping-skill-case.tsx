"use client";

import { motion, type Variants } from "framer-motion";

const popIn: Variants = {
  hidden: { opacity: 0, scale: 0.92, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const, delay: i * 0.18 },
  }),
};

/* ── Animated beam between stages ── */
function Beam() {
  return (
    <div className="flex flex-col items-center gap-1 py-2 md:flex-row md:py-0 md:px-2">
      <motion.div
        className="h-12 w-px bg-gradient-to-b from-[#0052D4]/60 to-[#0052D4]/10 md:h-px md:w-16 md:bg-gradient-to-r"
        initial={{ scaleY: 0, scaleX: 0 }}
        whileInView={{ scaleY: 1, scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" as const }}
      />
      <motion.div
        className="h-2 w-2 rounded-full bg-[#0052D4] shadow-[0_0_8px_2px_rgba(0,82,212,0.7)]"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
      />
    </div>
  );
}

/* ── Stage 1: Terminal mockup ── */
function StageDiscovery() {
  return (
    <div className="rounded-2xl border border-white/[0.08] bg-[#0d0d0d] overflow-hidden shadow-[0_0_40px_-8px_rgba(0,82,212,0.3)]">
      {/* Terminal bar */}
      <div className="flex items-center gap-2 border-b border-white/[0.06] bg-black/40 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-red-500/60" />
        <span className="h-3 w-3 rounded-full bg-yellow-500/60" />
        <span className="h-3 w-3 rounded-full bg-green-500/60" />
        <span className="ml-3 font-mono text-xs text-white/30">openreview_scraper.py</span>
      </div>
      {/* Terminal body */}
      <div className="p-5 font-mono text-xs leading-6 space-y-1">
        <p><span className="text-[#0052D4]">$</span> <span className="text-white/60">python openreview_scraper.py --conf ICLR2025</span></p>
        <p className="text-white/30">Connecting to OpenReview API...</p>
        <p className="text-white/30">Fetching <span className="text-white/60">2,701</span> papers from ICLR 2025...</p>
        <p className="text-white/30">BrightData-MCP proxy active ✓</p>
        {/* Progress bar */}
        <div className="pt-2">
          <div className="flex justify-between text-white/20 mb-1">
            <span>Scraping Progress</span><span>87%</span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-white/[0.06]">
            <motion.div
              className="h-full rounded-full bg-[#0052D4]"
              initial={{ width: 0 }}
              whileInView={{ width: "87%" }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: "easeOut" as const, delay: 0.3 }}
            />
          </div>
        </div>
        <p className="text-white/30 pt-1">cvf_paper_scraper.py → CVPR / ICCV queued...</p>
        <p><span className="text-green-400/70">✓</span> <span className="text-white/40">1,423 authors extracted so far</span></p>
      </div>
    </div>
  );
}

/* ── Stage 2: Bitable mockup ── */
function StageStructuring() {
  const rows = [
    { title: "GCN for Social Networks", author: "Li Wei", affil: "Tsinghua", email: "l.wei@tsinghua.edu.cn" },
    { title: "Diffusion Policy", author: "Sara Kim", affil: "MIT CSAIL", email: "skim@mit.edu" },
    { title: "RLHF Alignment", author: "James Park", affil: "Stanford", email: "jpark@cs.stanford.edu" },
  ];
  return (
    <div className="rounded-2xl border border-white/[0.08] bg-[#0d0d0d] overflow-hidden shadow-[0_0_40px_-8px_rgba(0,82,212,0.3)]">
      {/* Bitable header */}
      <div className="flex items-center justify-between border-b border-white/[0.06] bg-black/40 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-white/50">Feishu Bitable</span>
          <span className="rounded bg-[#0052D4]/20 px-2 py-0.5 text-[10px] text-[#0052D4]">多维表格</span>
        </div>
        {/* Syncing indicator */}
        <div className="flex items-center gap-1.5">
          <motion.div
            className="h-2 w-2 rounded-full bg-[#0052D4] shadow-[0_0_6px_2px_rgba(0,82,212,0.8)]"
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.4, repeat: Infinity }}
          />
          <span className="text-[10px] text-[#0052D4]/70">Syncing...</span>
        </div>
      </div>
      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-white/[0.04]">
              {["Paper Title", "Author", "Affiliation", "Email"].map((h) => (
                <th key={h} className="px-4 py-2 text-left font-medium text-white/25">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="border-b border-white/[0.03] hover:bg-white/[0.02]">
                <td className="px-4 py-2.5 text-white/60 max-w-[160px] truncate">{r.title}</td>
                <td className="px-4 py-2.5 text-white/50">{r.author}</td>
                <td className="px-4 py-2.5 text-white/40">{r.affil}</td>
                <td className="px-4 py-2.5 text-[#0052D4]/70 font-mono">{r.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ── Stage 3: Email preview card ── */
function StageOutreach() {
  return (
    <div className="rounded-2xl border border-white/[0.08] bg-[#0d0d0d] overflow-hidden shadow-[0_0_40px_-8px_rgba(0,82,212,0.3)]">
      {/* Email header */}
      <div className="flex items-center justify-between border-b border-white/[0.06] bg-black/40 px-4 py-3">
        <span className="text-xs font-medium text-white/50">Email Preview</span>
        <span className="rounded bg-[#0052D4]/20 px-2 py-0.5 text-[10px] font-medium text-[#0052D4]">
          ✦ AI-Generated
        </span>
      </div>
      {/* Email body */}
      <div className="p-5 space-y-3 text-sm leading-relaxed">
        <div className="flex gap-2 text-xs text-white/30">
          <span className="text-white/20">To:</span>
          <span className="text-white/50">l.wei@tsinghua.edu.cn</span>
        </div>
        <div className="flex gap-2 text-xs text-white/30">
          <span className="text-white/20">Subject:</span>
          <span className="text-white/50">Invitation from MiraclePlus — GCN Research</span>
        </div>
        <div className="h-px bg-white/[0.05]" />
        <p className="text-white/60">
          Hi <span className="text-white/80">Li Wei</span>,
        </p>
        <p className="text-white/40">
          I noticed your work on{" "}
          <span className="text-[#0052D4]/80 font-medium">GCN for Social Networks</span>{" "}
          presented at <span className="text-white/60">ICLR 2025</span>. Your research aligns closely with what we&apos;re building at MiraclePlus.
        </p>
        <p className="text-white/40">
          We&apos;d love to connect and explore potential collaboration opportunities...
        </p>
        <div className="pt-1 flex gap-2 flex-wrap">
          <span className="rounded-full border border-[#0052D4]/30 bg-[#0052D4]/10 px-2.5 py-0.5 text-[10px] text-[#0052D4]">
            Field: Graph Neural Networks
          </span>
          <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 text-[10px] text-white/30">
            Template #07 / 22
          </span>
        </div>
      </div>
    </div>
  );
}

/* ── Main export ── */
export function MappingSkillCase() {
  const stages = [
    {
      index: "01",
      en: "The Discovery",
      zh: "自动化全网扫描",
      tools: ["OpenReview", "CVF", "BrightData-MCP"],
      component: <StageDiscovery />,
    },
    {
      index: "02",
      en: "The Structuring",
      zh: "结构化数据沉淀",
      tools: ["LLM Extraction", "Feishu Bitable"],
      component: <StageStructuring />,
    },
    {
      index: "03",
      en: "The Outreach",
      zh: "AI 个性化触达",
      tools: ["22 Templates", "field-mappings.md"],
      component: <StageOutreach />,
    },
  ];

  return (
    <div className="rounded-3xl border border-white/[0.06] bg-white/[0.01] p-8 md:p-10">
      {/* Case header */}
      <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <span className="rounded-full border border-[#0052D4]/40 bg-[#0052D4]/10 px-3 py-0.5 text-xs font-medium text-[#0052D4]">
              Case Study
            </span>
            <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-0.5 text-xs text-white/30">
              OpenClaw + BrightData + Feishu
            </span>
          </div>
          <h3 className="text-2xl font-bold text-white md:text-3xl">Mapping-Skill</h3>
          <p className="mt-1 text-sm text-white/40">
            AI researcher discovery pipeline — ICLR · CVPR · ICCV
          </p>
        </div>
        <a
          href="https://github.com/16Miku/Mapping-Skill"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs text-white/40 hover:border-[#0052D4]/30 hover:text-white/70 transition-all self-start"
        >
          <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
          </svg>
          GitHub
        </a>
      </div>

      {/* Three stages */}
      <div className="flex flex-col md:flex-row md:items-start gap-0">
        {stages.map((stage, i) => (
          <div key={stage.index} className="flex flex-col md:flex-row md:items-start flex-1 min-w-0">
            <motion.div
              className="flex-1 min-w-0"
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              variants={popIn}
            >
              {/* Stage label */}
              <div className="mb-4 flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0052D4]/20 font-mono text-[10px] text-[#0052D4]">
                  {stage.index}
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">{stage.en}</p>
                  <p className="text-xs text-white/30">{stage.zh}</p>
                </div>
              </div>

              {/* Tool tags */}
              <div className="mb-4 flex flex-wrap gap-1.5">
                {stage.tools.map((t) => (
                  <span key={t} className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 text-[10px] text-white/30">
                    {t}
                  </span>
                ))}
              </div>

              {/* Stage UI */}
              {stage.component}
            </motion.div>

            {/* Beam connector */}
            {i < stages.length - 1 && (
              <div className="flex items-center justify-center md:pt-16 md:px-3">
                <Beam />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

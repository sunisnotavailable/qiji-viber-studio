"use client";

import { motion } from "framer-motion";

const cases = [
  {
    name: "Ralph Loop",
    label: "Autonomous AI Loop",
    logic: "PRD → Ralph → Claude Code → Product",
    feature: "闭环自动迭代，一键完成产品开发全生命周期。",
    link: "https://github.com/frankbria/ralph-claude-code",
  },
  {
    name: "Filesystem + Bash-Tool",
    label: "System-Native Agent",
    logic: "Replace RAG with Direct FS + Bash Tooling",
    feature: "财务分析与销售优化精准匹配，大幅度降低 Token 成本。",
    link: "https://github.com/vercel-labs/bash-tool",
  },
  {
    name: "Claude Cowork",
    label: "Enterprise Async Agent",
    logic: "Async Delegation + Agentic Loop Verification",
    feature: "面向非技术用户，实现复杂任务的完全技术屏蔽与自主交付。",
    link: "https://github.com/Xaiver03/openwork-cn",
  },
  {
    name: "K2D",
    label: "Knowledge Assetization",
    logic: "CLI History → reusable experience & rules",
    feature: "自动记录并提炼 Claude Code 操作链路，生成可复用的知识资产。",
    link: "https://github.com/AllenChen-Xingan/k2d",
  },
  {
    name: "Blender-mcp",
    label: "Generative 3D Modeling",
    logic: "Natural Language → .blender file read/write",
    feature: "通过 Agent 直接操作 Blender 项目文件，实现 3D 场景的最终交付。",
    link: "https://github.com/",
  },
];

export function AgenticReproductions() {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
      {cases.map((c, i) => (
        <motion.a
          key={c.name}
          href={c.link}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative rounded-2xl border border-[#0052D4]/20 bg-[#0d0d0d] overflow-hidden cursor-pointer block"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, ease: "easeOut", delay: i * 0.1 }}
          whileHover={{
            rotateX: -3,
            rotateY: 4,
            scale: 1.02,
            boxShadow: "0 0 40px -8px rgba(0,82,212,0.45)",
            borderColor: "rgba(0,82,212,0.5)",
          }}
          style={{ transformStyle: "preserve-3d", perspective: 800 }}
        >
          {/* Terminal chrome */}
          <div className="flex items-center gap-2 border-b border-white/[0.06] bg-black/50 px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500/50" />
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/50" />
            <span className="h-2.5 w-2.5 rounded-full bg-green-500/50" />
            <span className="ml-2 font-mono text-[10px] text-white/20">{c.name.toLowerCase().replace(/\s+/g, "-")}.md</span>
          </div>

          {/* Card body */}
          <div className="p-6 space-y-4">
            {/* Label badge */}
            <span className="inline-block rounded-full border border-[#0052D4]/30 bg-[#0052D4]/10 px-3 py-0.5 text-[10px] font-medium text-[#0052D4]">
              {c.label}
            </span>

            {/* Title */}
            <h4 className="text-lg font-bold text-white group-hover:text-[#4d8fff] transition-colors duration-200">
              {c.name}
            </h4>

            {/* Core logic — monospace */}
            <div className="rounded-lg bg-black/40 border border-white/[0.05] px-4 py-3">
              <p className="mb-1 text-[10px] text-white/20 uppercase tracking-widest">Core Logic</p>
              <p className="font-mono text-xs text-[#0052D4]/80 leading-relaxed">{c.logic}</p>
            </div>

            {/* Feature */}
            <p className="text-sm text-white/40 leading-relaxed">{c.feature}</p>

            {/* GitHub link */}
            <div className="flex items-center gap-1.5 text-[10px] text-white/20 group-hover:text-[#0052D4]/60 transition-colors duration-200">
              <svg className="h-3 w-3 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
              </svg>
              <span className="truncate">{c.link.replace("https://", "")}</span>
            </div>
          </div>

          {/* Top accent line on hover */}
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#0052D4]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </motion.a>
      ))}
    </div>
  );
}

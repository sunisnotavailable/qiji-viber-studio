"use client";

import { RetroGrid } from "@/components/magicui/retro-grid";
import { SparklesText } from "@/components/magicui/sparkles-text";
import { MagneticButton } from "@/components/magnetic-button";
import { StarField } from "@/components/star-field";
import { siteConfig } from "@/config/site";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white overflow-hidden">
      {/* Hero */}
      <section className="relative flex h-screen flex-col items-center justify-center">
        <StarField />
        <RetroGrid className="absolute inset-0" />

        <motion.div
          className="relative z-10 flex flex-col items-center gap-6 text-center px-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <MagneticButton>
            <span className="rounded-full border border-[#0052D4]/40 bg-[#0052D4]/10 px-4 py-1 text-fluid-mono font-medium tracking-widest text-[#0052D4] uppercase cursor-default">
              MiraclePlus × Viber Studio
            </span>
          </MagneticButton>

          <SparklesText
            text={siteConfig.name}
            className="text-7xl font-bold tracking-tight text-white md:text-9xl"
            sparklesCount={14}
            colors={{ first: "#0052D4", second: "#4d8fff" }}
          />

          <motion.div
            className="max-w-2xl space-y-2 text-center"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.5 }}
          >
            <p className="text-lg font-light leading-relaxed text-white/70 lg:text-xl">
              定义 AI-First 的工作流。集成了深度对话、五层认知匹配与自动化工程能力的奇绩专属 AI 实验室。
            </p>
            <p className="text-xs font-light uppercase tracking-widest text-white/30 lg:text-sm">
              Define the AI-first workflow. The Qiji exclusive AI laboratory, which integrates deep dialogue, five-layer cognitive matching and automation engineering capabilities.
            </p>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          <span className="text-fluid-mono tracking-widest text-white/20 uppercase">Scroll</span>
          <motion.div
            className="h-8 w-px bg-gradient-to-b from-[#0052D4] to-transparent"
            animate={{ scaleY: [1, 0.4, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </section>

      {/* Cards */}
      <section className="relative z-10 mx-auto max-w-6xl px-8 pb-32">
        <motion.div
          className="grid grid-cols-1 gap-6 md:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.15 } },
          }}
        >
          {siteConfig.products.map((product) => {
            const href = (product as any).href as string | undefined;

            return (
              <motion.div
                key={product.id}
                layoutId={`card-${product.id}`}
                variants={{
                  hidden: { opacity: 0, y: 40 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
                }}
              >
                {href ? (
                  <Link href={href} className="block h-full">
                    <CardInner product={product} href={href} />
                  </Link>
                ) : (
                  <CardInner product={product} href={undefined} />
                )}
              </motion.div>
            );
          })}
        </motion.div>
      </section>
    </main>
  );
}

function CardInner({
  product,
  href,
}: {
  product: (typeof siteConfig.products)[number];
  href: string | undefined;
}) {
  return (
    <div className="glass-card group relative h-full rounded-2xl p-8 cursor-pointer">
      {/* Top accent line */}
      <div className="absolute inset-x-0 top-0 h-px rounded-t-2xl bg-gradient-to-r from-transparent via-[#0052D4]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      {/* Inner glow */}
      <div className="absolute inset-0 rounded-2xl bg-[#0052D4]/0 group-hover:bg-[#0052D4]/[0.03] transition-colors duration-500" />

      <div className="relative z-10">
        <MagneticButton strength={0.2}>
          <span className="mb-4 inline-block rounded-full border border-[#0052D4]/30 bg-[#0052D4]/10 px-3 py-0.5 text-fluid-mono font-medium text-[#0052D4]">
            {product.tag}
          </span>
        </MagneticButton>

        <h3 className="mb-1 text-fluid-h3 font-bold text-white">{product.name}</h3>
        <p className="mb-4 text-fluid-mono font-medium text-[#0052D4]">{product.subtitle}</p>
        <p className="text-fluid-body leading-relaxed text-white/40">{product.description}</p>

        {href && (
          <p className="mt-6 text-fluid-mono text-[#0052D4]/50 group-hover:text-[#0052D4] transition-colors duration-200">
            Explore →
          </p>
        )}
      </div>
    </div>
  );
}

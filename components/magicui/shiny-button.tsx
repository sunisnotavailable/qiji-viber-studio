"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface ShinyButtonProps {
  children: React.ReactNode;
  className?: string;
  href?: string;
}

export function ShinyButton({ children, className, href }: ShinyButtonProps) {
  const content = (
    <motion.span
      className={cn(
        "relative inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white",
        "bg-[#0052D4] border border-[#0052D4]",
        "overflow-hidden cursor-pointer select-none",
        className,
      )}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
    >
      {/* Shiny sweep */}
      <motion.span
        className="pointer-events-none absolute inset-0 rounded-full"
        style={{
          background:
            "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.25) 50%, transparent 60%)",
          backgroundSize: "200% 100%",
        }}
        initial={{ backgroundPosition: "200% 0" }}
        whileHover={{ backgroundPosition: "-200% 0" }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
      />
      <span className="relative z-10">{children}</span>
    </motion.span>
  );

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    );
  }
  return content;
}

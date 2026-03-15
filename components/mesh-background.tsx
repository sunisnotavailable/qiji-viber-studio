"use client";

import { motion } from "framer-motion";

export function MeshBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Grain overlay */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.035]" xmlns="http://www.w3.org/2000/svg">
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>

      {/* Mesh blob 1 — top left */}
      <motion.div
        className="absolute -left-64 -top-64 h-[700px] w-[700px] rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(0,82,212,0.12) 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
        animate={{ x: [0, 40, -20, 0], y: [0, -30, 20, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Mesh blob 2 — bottom right */}
      <motion.div
        className="absolute -bottom-48 -right-48 h-[600px] w-[600px] rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(0,82,212,0.10) 0%, transparent 70%)",
          filter: "blur(100px)",
        }}
        animate={{ x: [0, -50, 30, 0], y: [0, 40, -20, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut", delay: 3 }}
      />

      {/* Mesh blob 3 — center */}
      <motion.div
        className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(0,82,212,0.06) 0%, transparent 70%)",
          filter: "blur(120px)",
        }}
        animate={{ scale: [1, 1.15, 0.95, 1] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 6 }}
      />
    </div>
  );
}

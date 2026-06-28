"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function AnimatedHeroCard() {
  return (
    <motion.div
      animate={{ y: [0, -12, 0], rotate: [0, 1, 0] }}
      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      className="mx-auto w-full max-w-[420px] rounded-[2rem] border border-cyan-400/20 bg-gradient-to-br from-cyan-500/20 via-slate-900 to-slate-950 p-3 sm:p-4"
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.6rem] border border-white/10 bg-slate-950">
        <Image src="/profile-placeholder.svg" alt="Profile placeholder" fill className="object-cover" />
      </div>
    </motion.div>
  );
}

"use client";

import { motion } from "framer-motion";

interface ProgressBarProps {
  progress: number;
  delay?: number;
}

export function ProgressBar({ progress, delay = 0.3 }: ProgressBarProps) {
  return (
    <div className="w-full h-1.5 bg-secondary rounded-full overflow-hidden">
      <motion.div
        initial={{ width: "0%" }}
        animate={{ width: `${progress}%` }}
        transition={{ duration: 1.2, ease: "easeOut", delay }}
        className="h-full bg-gradient-to-r from-violet-500 to-cyan-400 rounded-full"
      />
    </div>
  );
}

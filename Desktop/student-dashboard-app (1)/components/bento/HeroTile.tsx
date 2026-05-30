"use client";

import { motion } from "framer-motion";
import { Flame, Calendar } from "lucide-react";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08 }
  }
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { 
    opacity: 1, 
    y: 0, 
    transition: { type: "spring", stiffness: 300, damping: 24 } 
  }
};

export function HeroTile() {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  const streakDays = 12;

  return (
    <motion.article
      variants={item}
      whileHover={{ scale: 1.01 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="relative col-span-1 lg:col-span-2 p-6 rounded-2xl overflow-hidden mesh-gradient glass-card glow-border"
    >
      <div className="relative z-10">
        <div className="flex items-center gap-2 text-muted-foreground mb-2">
          <Calendar size={16} />
          <span className="text-sm">{today}</span>
        </div>
        
        <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2 text-balance">
          Welcome back, Alex
        </h1>
        
        <p className="text-muted-foreground mb-6 max-w-md">
          You&apos;re making great progress! Keep up the momentum and continue your learning journey.
        </p>

        <div className="flex items-center gap-3">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, type: "spring", stiffness: 300 }}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/20 border border-orange-500/30"
          >
            <Flame className="text-orange-400" size={20} />
            <span className="font-semibold text-orange-300">{streakDays}-day streak</span>
          </motion.div>
        </div>
      </div>

      {/* Decorative gradient orbs */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-violet-600/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
    </motion.article>
  );
}

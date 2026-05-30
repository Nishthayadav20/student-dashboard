"use client";

import { motion } from "framer-motion";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { ProgressBar } from "@/components/ui/ProgressBar";
import type { Course } from "@/types";

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { 
    opacity: 1, 
    y: 0, 
    transition: { type: "spring", stiffness: 300, damping: 24 } 
  }
};

interface CourseTileProps {
  course: Course;
  index: number;
}

export function CourseTile({ course, index }: CourseTileProps) {
  const progressColor = course.progress >= 75 
    ? "text-emerald-400" 
    : course.progress >= 50 
    ? "text-cyan-400" 
    : "text-violet-400";

  return (
    <motion.article
      variants={item}
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="relative p-5 rounded-xl glass-card glow-border group cursor-pointer"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="p-2.5 rounded-lg bg-violet-600/20 group-hover:bg-violet-600/30 transition-colors">
          <DynamicIcon 
            name={course.icon_name} 
            size={22} 
            className="text-violet-400" 
          />
        </div>
        <span className={`text-sm font-semibold ${progressColor}`}>
          {course.progress}%
        </span>
      </div>

      <h3 className="font-semibold text-foreground mb-3 line-clamp-2 group-hover:text-violet-300 transition-colors">
        {course.title}
      </h3>

      <ProgressBar progress={course.progress} delay={0.3 + index * 0.1} />
    </motion.article>
  );
}

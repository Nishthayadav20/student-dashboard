"use client";

import { motion } from "framer-motion";
import { HeroTile } from "./HeroTile";
import { CourseTile } from "./CourseTile";
import { ActivityTile } from "./ActivityTile";
import { AchievementsTile } from "./AchievementsTile";
import { DeadlinesTile } from "./DeadlinesTile";
import { QuickLinksTile } from "./QuickLinksTile";
import type { Course } from "@/types";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08 }
  }
};

interface BentoGridProps {
  courses: Course[];
}

export function BentoGrid({ courses }: BentoGridProps) {
  return (
    <motion.section
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
      aria-label="Dashboard overview"
    >
      {/* Row 1: Hero + Activity */}
      <HeroTile />
      <ActivityTile />

      {/* Row 2: Course Cards */}
      {courses.map((course, index) => (
        <CourseTile key={course.id} course={course} index={index} />
      ))}

      {/* Row 3: Additional Tiles */}
      <AchievementsTile />
      <DeadlinesTile />
      <QuickLinksTile />
    </motion.section>
  );
}

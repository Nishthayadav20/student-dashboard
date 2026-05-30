"use client";

import { motion } from "framer-motion";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import type { Achievement } from "@/types";

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { 
    opacity: 1, 
    y: 0, 
    transition: { type: "spring", stiffness: 300, damping: 24 } 
  }
};

const mockAchievements: Achievement[] = [
  { id: "1", title: "First Course Complete", description: "Completed your first course", icon_name: "Trophy", unlocked: true },
  { id: "2", title: "7-Day Streak", description: "Studied for 7 days in a row", icon_name: "Flame", unlocked: true },
  { id: "3", title: "Night Owl", description: "Studied past midnight", icon_name: "Moon", unlocked: false },
  { id: "4", title: "Speed Learner", description: "Complete 5 courses in a month", icon_name: "Rocket", unlocked: false },
];

interface AchievementsTileProps {
  achievements?: Achievement[];
}

export function AchievementsTile({ achievements = mockAchievements }: AchievementsTileProps) {
  const unlockedCount = achievements.filter(a => a.unlocked).length;

  return (
    <motion.article
      variants={item}
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="relative p-5 rounded-xl glass-card glow-border"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-foreground">Achievements</h3>
        <span className="text-sm text-muted-foreground">{unlockedCount}/{achievements.length}</span>
      </div>

      <div className="grid grid-cols-4 gap-2">
        {achievements.map((achievement) => (
          <motion.div
            key={achievement.id}
            whileHover={{ scale: 1.1 }}
            className={`relative p-3 rounded-lg flex items-center justify-center ${
              achievement.unlocked 
                ? "bg-violet-600/20 text-violet-400" 
                : "bg-secondary/50 text-muted-foreground/40"
            }`}
            title={achievement.title}
          >
            <DynamicIcon name={achievement.icon_name} size={20} />
            {!achievement.unlocked && (
              <div className="absolute inset-0 bg-background/60 rounded-lg" />
            )}
          </motion.div>
        ))}
      </div>
    </motion.article>
  );
}

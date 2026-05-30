"use client";

import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell } from "recharts";
import { Activity } from "lucide-react";
import type { ActivityData } from "@/types";

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { 
    opacity: 1, 
    y: 0, 
    transition: { type: "spring", stiffness: 300, damping: 24 } 
  }
};

const mockActivityData: ActivityData[] = [
  { id: "1", day: "Mon", hours: 4.5 },
  { id: "2", day: "Tue", hours: 3.2 },
  { id: "3", day: "Wed", hours: 5.8 },
  { id: "4", day: "Thu", hours: 2.9 },
  { id: "5", day: "Fri", hours: 6.1 },
  { id: "6", day: "Sat", hours: 4.0 },
  { id: "7", day: "Sun", hours: 3.5 },
];

interface ActivityTileProps {
  data?: ActivityData[];
}

export function ActivityTile({ data = mockActivityData }: ActivityTileProps) {
  const totalHours = data.reduce((sum, d) => sum + d.hours, 0).toFixed(1);
  const maxHours = Math.max(...data.map(d => d.hours));

  return (
    <motion.article
      variants={item}
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="relative p-5 rounded-xl glass-card glow-border"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-cyan-500/20">
            <Activity className="text-cyan-400" size={18} />
          </div>
          <h3 className="font-semibold text-foreground">Weekly Activity</h3>
        </div>
        <span className="text-sm text-muted-foreground">{totalHours}h total</span>
      </div>

      <div className="h-32">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barCategoryGap="20%">
            <XAxis 
              dataKey="day" 
              axisLine={false} 
              tickLine={false}
              tick={{ fill: "oklch(0.65 0 0)", fontSize: 12 }}
            />
            <YAxis hide />
            <Bar dataKey="hours" radius={[4, 4, 0, 0]}>
              {data.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`}
                  fill={entry.hours === maxHours 
                    ? "oklch(0.55 0.25 285)" 
                    : "oklch(0.7 0.15 195 / 0.6)"
                  }
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.article>
  );
}

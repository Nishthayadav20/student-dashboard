"use client";

import { motion } from "framer-motion";
import { Clock, AlertTriangle, AlertCircle, Info } from "lucide-react";
import type { Deadline } from "@/types";

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { 
    opacity: 1, 
    y: 0, 
    transition: { type: "spring", stiffness: 300, damping: 24 } 
  }
};

const mockDeadlines: Deadline[] = [
  { id: "1", title: "React Hooks Assignment", due_date: "Tomorrow", course: "Advanced React", priority: "high" },
  { id: "2", title: "System Design Quiz", due_date: "In 3 days", course: "System Design", priority: "medium" },
  { id: "3", title: "TypeScript Project", due_date: "Next Week", course: "TypeScript", priority: "low" },
];

const priorityConfig = {
  high: { icon: AlertTriangle, color: "text-red-400", bg: "bg-red-500/20" },
  medium: { icon: AlertCircle, color: "text-yellow-400", bg: "bg-yellow-500/20" },
  low: { icon: Info, color: "text-blue-400", bg: "bg-blue-500/20" },
};

interface DeadlinesTileProps {
  deadlines?: Deadline[];
}

export function DeadlinesTile({ deadlines = mockDeadlines }: DeadlinesTileProps) {
  return (
    <motion.article
      variants={item}
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="relative p-5 rounded-xl glass-card glow-border"
    >
      <div className="flex items-center gap-2 mb-4">
        <div className="p-2 rounded-lg bg-violet-600/20">
          <Clock className="text-violet-400" size={18} />
        </div>
        <h3 className="font-semibold text-foreground">Upcoming Deadlines</h3>
      </div>

      <div className="space-y-3">
        {deadlines.map((deadline) => {
          const config = priorityConfig[deadline.priority];
          const PriorityIcon = config.icon;
          
          return (
            <div 
              key={deadline.id}
              className="flex items-start gap-3 p-2 rounded-lg hover:bg-secondary/30 transition-colors cursor-pointer"
            >
              <div className={`p-1.5 rounded-md ${config.bg}`}>
                <PriorityIcon size={14} className={config.color} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">{deadline.title}</p>
                <p className="text-xs text-muted-foreground">{deadline.course} - {deadline.due_date}</p>
              </div>
            </div>
          );
        })}
      </div>
    </motion.article>
  );
}

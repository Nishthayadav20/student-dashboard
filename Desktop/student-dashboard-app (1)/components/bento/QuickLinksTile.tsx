"use client";

import { motion } from "framer-motion";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import Link from "next/link";
import type { QuickLink } from "@/types";

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { 
    opacity: 1, 
    y: 0, 
    transition: { type: "spring", stiffness: 300, damping: 24 } 
  }
};

const mockQuickLinks: QuickLink[] = [
  { id: "1", title: "Course Library", icon_name: "BookOpen", href: "/courses" },
  { id: "2", title: "Study Groups", icon_name: "Users", href: "/groups" },
  { id: "3", title: "Resources", icon_name: "FolderOpen", href: "/resources" },
  { id: "4", title: "Settings", icon_name: "Settings", href: "/settings" },
];

interface QuickLinksTileProps {
  links?: QuickLink[];
}

export function QuickLinksTile({ links = mockQuickLinks }: QuickLinksTileProps) {
  return (
    <motion.article
      variants={item}
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="relative p-5 rounded-xl glass-card glow-border"
    >
      <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>

      <div className="grid grid-cols-2 gap-2">
        {links.map((link) => (
          <Link
            key={link.id}
            href={link.href}
            className="flex items-center gap-2 p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors group"
          >
            <DynamicIcon 
              name={link.icon_name} 
              size={18} 
              className="text-violet-400 group-hover:text-violet-300" 
            />
            <span className="text-sm text-foreground group-hover:text-violet-300">{link.title}</span>
          </Link>
        ))}
      </div>
    </motion.article>
  );
}

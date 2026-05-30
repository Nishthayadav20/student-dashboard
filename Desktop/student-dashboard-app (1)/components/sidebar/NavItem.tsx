"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import type { NavItem as NavItemType } from "@/types";

interface NavItemProps {
  item: NavItemType;
  isActive: boolean;
  isCollapsed: boolean;
  onClick: () => void;
}

export function NavItem({ item, isActive, isCollapsed, onClick }: NavItemProps) {
  return (
    <Link
      href={item.href}
      onClick={onClick}
      className={`relative flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
        isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
      }`}
    >
      {isActive && (
        <motion.div
          layoutId="nav-highlight"
          className="absolute inset-0 bg-violet-600/20 rounded-lg border border-violet-500/30"
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
        />
      )}
      <span className="relative z-10">
        <DynamicIcon name={item.icon} size={20} />
      </span>
      {!isCollapsed && (
        <span className="relative z-10 text-sm font-medium">{item.label}</span>
      )}
    </Link>
  );
}

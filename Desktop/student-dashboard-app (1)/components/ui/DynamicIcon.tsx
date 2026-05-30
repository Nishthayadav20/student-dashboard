"use client";

import * as Icons from "lucide-react";
import { LucideProps } from "lucide-react";

interface DynamicIconProps extends Omit<LucideProps, "ref"> {
  name: string;
}

export function DynamicIcon({ name, size = 20, className, ...props }: DynamicIconProps) {
  const Icon = (Icons as Record<string, React.ComponentType<LucideProps>>)[name];
  
  if (!Icon) {
    return <Icons.BookOpen size={size} className={className} {...props} />;
  }
  
  return <Icon size={size} className={className} {...props} />;
}

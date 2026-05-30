export interface Course {
  id: string;
  title: string;
  progress: number;
  icon_name: string;
  created_at: string;
}

export interface ActivityData {
  id: string;
  day: string;
  hours: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon_name: string;
  unlocked: boolean;
}

export interface Deadline {
  id: string;
  title: string;
  due_date: string;
  course: string;
  priority: "high" | "medium" | "low";
}

export interface QuickLink {
  id: string;
  title: string;
  icon_name: string;
  href: string;
}

export interface NavItem {
  label: string;
  icon: string;
  href: string;
}

import { BentoGrid } from "@/components/bento/BentoGrid";
import type { Course } from "@/types";

// Mock data - in production this would come from Supabase
const mockCourses: Course[] = [
  { id: "1", title: "Advanced React Patterns", progress: 75, icon_name: "Code2", created_at: new Date().toISOString() },
  { id: "2", title: "System Design Fundamentals", progress: 40, icon_name: "Network", created_at: new Date().toISOString() },
  { id: "3", title: "TypeScript Deep Dive", progress: 90, icon_name: "FileCode", created_at: new Date().toISOString() },
  { id: "4", title: "Next.js App Router Mastery", progress: 55, icon_name: "Zap", created_at: new Date().toISOString() },
];

export default async function DashboardPage() {
  // When Supabase tables are set up, uncomment:
  // const supabase = createClient();
  // const { data: courses, error } = await supabase
  //   .from("courses")
  //   .select("*")
  //   .order("created_at", { ascending: true });
  // if (error) throw new Error(error.message);

  const courses = mockCourses;

  return <BentoGrid courses={courses} />;
}

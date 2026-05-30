"use client";

import { motion } from "framer-motion";
import { Code2, Network, FileCode, Zap, Clock, Users, Star } from "lucide-react";
import { ProgressBar } from "@/components/ui/ProgressBar";

const courses = [
  {
    id: 1,
    title: "Advanced React Patterns",
    description: "Master advanced React concepts including compound components, render props, and custom hooks.",
    progress: 75,
    icon: Code2,
    lessons: 24,
    students: 1250,
    rating: 4.8,
    category: "Frontend",
  },
  {
    id: 2,
    title: "System Design Fundamentals",
    description: "Learn how to design scalable distributed systems from the ground up.",
    progress: 40,
    icon: Network,
    lessons: 32,
    students: 890,
    rating: 4.9,
    category: "Architecture",
  },
  {
    id: 3,
    title: "TypeScript Deep Dive",
    description: "Go beyond the basics with advanced TypeScript features and patterns.",
    progress: 90,
    icon: FileCode,
    lessons: 18,
    students: 2100,
    rating: 4.7,
    category: "Languages",
  },
  {
    id: 4,
    title: "Next.js App Router Mastery",
    description: "Build modern web applications with Next.js 14 and the new App Router.",
    progress: 55,
    icon: Zap,
    lessons: 28,
    students: 1560,
    rating: 4.8,
    category: "Frameworks",
  },
  {
    id: 5,
    title: "Node.js Performance",
    description: "Optimize your Node.js applications for maximum performance and scalability.",
    progress: 20,
    icon: Zap,
    lessons: 16,
    students: 720,
    rating: 4.6,
    category: "Backend",
  },
  {
    id: 6,
    title: "GraphQL Essentials",
    description: "Learn to build flexible APIs with GraphQL and Apollo.",
    progress: 0,
    icon: Network,
    lessons: 22,
    students: 980,
    rating: 4.7,
    category: "API",
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function CoursesPage() {
  return (
    <div className="min-h-screen p-6 lg:p-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-foreground mb-2">My Courses</h1>
        <p className="text-muted-foreground">Continue learning where you left off</p>
      </motion.div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
      >
        {courses.map((course) => {
          const Icon = course.icon;
          return (
            <motion.div
              key={course.id}
              variants={item}
              whileHover={{ scale: 1.02, y: -4 }}
              className="group relative bg-card/50 backdrop-blur-xl border border-border/50 rounded-2xl p-6 cursor-pointer overflow-hidden"
            >
              {/* Glow effect on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="relative z-10">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 rounded-xl bg-primary/10 text-primary">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-xs px-2 py-1 rounded-full bg-muted text-muted-foreground">
                    {course.category}
                  </span>
                </div>

                {/* Title & Description */}
                <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {course.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  {course.description}
                </p>

                {/* Stats */}
                <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{course.lessons} lessons</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5" />
                    <span>{course.students.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 text-yellow-500" />
                    <span>{course.rating}</span>
                  </div>
                </div>

                {/* Progress */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="text-foreground font-medium">{course.progress}%</span>
                  </div>
                  <ProgressBar progress={course.progress} />
                </div>

                {/* Action Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full mt-4 py-2.5 rounded-xl bg-primary/10 text-primary font-medium text-sm hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  {course.progress > 0 ? "Continue Learning" : "Start Course"}
                </motion.button>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}

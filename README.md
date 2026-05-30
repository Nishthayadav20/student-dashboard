# 🚀 Student Learning Dashboard

A futuristic dark-mode student dashboard built with Next.js 14 (App Router), TypeScript, Supabase, Tailwind CSS, Framer Motion, and Lucide React. Features a Bento Grid layout with live course data, staggered entrance animations, spring hover effects, animated progress bars, skeleton loaders, and full responsiveness across desktop, tablet, and mobile.

**Live Demo:** https://v0-student-dashboard-p33nlftdn-nishthayadav20s-projects.vercel.app

## Setup

Clone the repo, run `npm install`, copy `.env.example` to `.env.local` and add your Supabase URL and anon key, then run `npm run dev`. In Supabase, create a `courses` table with `id`, `title`, `progress`, `icon_name`, and `created_at` columns and seed a few rows.

## Architecture

All data fetching runs in Next.js Server Components — Supabase queries execute on the server so no credentials are exposed to the client. Client Components are used only where interactivity is needed, such as animations and the sidebar toggle. Framer Motion animations use only `transform` and `opacity` to ensure zero layout shifts. A React Suspense boundary shows a pulsing skeleton grid while data loads, and an error boundary catches any database failures gracefully.

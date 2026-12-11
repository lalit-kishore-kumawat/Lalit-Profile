"use client";

import { motion } from "framer-motion";
import { ExternalLink, Terminal, Users } from "lucide-react";
import Link from "next/link";

type Project = {
  title: string;
  description: string;
  tech: string[];
  github: string;
  live?: string;
  team?: boolean;
};

const projects: Project[] = [
  {
    title: "RevaVerse — REVA Campus Route Finder",
    description:
      "Team project: a mobile-first campus route finder for REVA University with 23 stations across 4 metro-style lines on a real OpenStreetMap. Routes are found with a from-scratch Dijkstra algorithm (min-heap, (station, line) states) and Haversine distances. My part: campus network data, TypeScript types and distance utilities.",
    tech: ["React", "TypeScript", "Leaflet", "OpenStreetMap", "Dijkstra"],
    github: "https://github.com/jtr-0901/RevaVerse",
    live: "https://revaverse-blue.vercel.app",
    team: true,
  },
  {
    title: "CricGoal",
    description:
      "A live cricket and football platform with match scores and updates, built and deployed as a public website.",
    tech: ["JavaScript", "Next.js", "Supabase"],
    github: "https://github.com/lalit-kishore-kumawat/CricGoal",
    live: "https://www.cricgoal.info",
  },
  {
    title: "FairWork",
    description:
      "A freelance project-management platform — “Trust. Track. Deliver. Get Paid.” — with milestone escrow states, deliverable submission and approval, a payment ledger and evidence-based dispute handling. Working frontend prototype with mock data.",
    tech: ["TypeScript", "React", "Tailwind CSS"],
    github: "https://github.com/lalit-kishore-kumawat/FairWork",
  },
  {
    title: "Task-Flow",
    description:
      "A task manager with search, filters, priorities, due dates and subtasks. Tasks are stored in the browser with localStorage, so it works with no login and persists across reloads.",
    tech: ["TypeScript", "React", "Vite", "Tailwind CSS"],
    github: "https://github.com/lalit-kishore-kumawat/Task-Flow",
    live: "https://task-flow-wine-two.vercel.app",
  },
  {
    title: "KCET College Predictor",
    description:
      "Part of Student Toolkit 2026: predicts likely KCET colleges from a student's rank, category and branch using real KEA UGCET-2025 cutoff data, grouping results as Safe, Target and Dream.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/lalit-kishore-kumawat/student-toolkit-2026",
    live: "https://student-toolkit-2026.vercel.app",
  },
  {
    title: "Freelancer Client Tool",
    description:
      "A tool for freelancers to manage clients and project work, built as part of exploring freelance workflows alongside FairWork.",
    tech: ["JavaScript"],
    github: "https://github.com/lalit-kishore-kumawat/Freelancer-Client-tool",
  },
  {
    title: "FairWork Product Development",
    description:
      "Product development work for FairWork — requirements, wireframes and planning for the freelance platform.",
    tech: ["Product Design", "Documentation"],
    github: "https://github.com/lalit-kishore-kumawat/fairwork-product-development",
  },
  {
    title: "Lalit Profile (this site)",
    description:
      "My personal portfolio website, built with Next.js and deployed on Vercel.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    github: "https://github.com/lalit-kishore-kumawat/Lalit-Profile",
    live: "https://lalit-profile.vercel.app",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 border-t border-border/50">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-bold font-display text-foreground mb-4">Projects</h2>
          <div className="h-1 w-12 bg-primary mx-auto rounded-full" />
          <p className="text-foreground/70 max-w-2xl mx-auto mt-6">
            Things I have built — from a campus route finder and a live sports
            platform to tools for students and freelancers.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
              className="bg-surface/50 border border-border p-6 rounded-2xl hover:border-primary/50 transition-colors flex flex-col"
            >
              <h3 className="text-xl font-bold font-display text-foreground mb-3">
                {project.title}
              </h3>
              {project.team && (
                <p className="flex items-center gap-2 text-sm text-secondary mb-3">
                  <Users className="w-4 h-4" /> Team project
                </p>
              )}
              <p className="text-foreground/70 leading-relaxed flex-1">
                {project.description}
              </p>

              <ul className="flex flex-wrap gap-2 mt-5">
                {project.tech.map((tech) => (
                  <li
                    key={tech}
                    className="text-xs font-medium bg-background border border-border rounded-full px-3 py-1 text-foreground/70"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="flex items-center gap-3 pt-6">
                <Link
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-transparent hover:bg-surface border border-border text-foreground px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                >
                  <Terminal className="w-4 h-4" />
                  GitHub
                </Link>
                {project.live && (
                  <Link
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-primary hover:bg-primary-hover text-background px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Live
                  </Link>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

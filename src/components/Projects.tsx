"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

interface Project {
  title: string;
  description: string;
  image: string;
  link?: string;
  tags: string[];
}

const projects: Project[] = [
  {
    title: "Ensemble",
    description:
      "An autonomous developer workspace platform that coordinates multiple AI coding agents simultaneously across isolated Git worktrees with zero merge conflicts. Built with FastAPI and React, featuring real-time Redis streaming, self-healing background runners, multi-tenant OAuth, and all-in-one containerized deployment.",
    image: "/screenshots/ensemble.png",
    link: "https://ensemble-2.onrender.com",
    tags: [
      "FastAPI",
      "React",
      "TypeScript",
      "Redis",
      "Docker",
      "Git Worktrees",
    ],
  },
  {
    title: "Reviewly",
    description:
      "A privacy-first, zero-trust AI pull request reviewer triggered via GitHub Actions that provides high-precision inline PR feedback without storing repository credentials. Features a 2-stage verified LLM pipeline (84–86% precision), active maintainer feedback loops, secret redaction, and SSRF/DNS-rebinding protection.",
    image: "/screenshots/reviewly.png",
    link: "https://reviewly-api.onrender.com",
    tags: [
      "FastAPI",
      "React",
      "PostgreSQL",
      "Redis",
      "GitHub Actions",
      "Docker",
    ],
  },
  {
    title: "Klaxon",
    description:
      "A high-throughput, developer-first error tracking and observability platform built as a lightweight, privacy-focused alternative to Sentry. Features sub-5ms ingest, stack trace fingerprinting to collapse thousands of cascading crashes into unified issues, spam-proof alert cooldowns, SSRF-hardened webhooks, and LLM triage.",
    image: "/screenshots/klaxon.png",
    link: "https://klaxon-app-vippawar.onrender.com",
    tags: [
      "FastAPI",
      "React 19",
      "PostgreSQL",
      "Docker",
      "Gemini",
      "Tailwind CSS",
    ],
  },
  {
    title: "X Post Agent",
    description:
      "An intelligent social media automation agent that manages X (Twitter) posts, schedules content, analyzes engagement, and optimizes posting strategies for maximum reach and impact.",
    image: "/screenshots/Xpostagent.png",
    tags: ["n8n", "Social Media", "Automation", "X/Twitter"],
  },
  {
    title: "RAG Chatbot",
    description:
      "A sophisticated conversational AI that uses Retrieval-Augmented Generation to provide accurate, context-aware responses by retrieving relevant information from knowledge bases.",
    image: "/screenshots/RAGagent.png",
    tags: ["n8n", "RAG", "AI", "Chatbot"],
  },
  {
    title: "Research Agent",
    description:
      "An automated research assistant that uses Eleven Labs API to gather, analyze, and synthesize information from multiple sources, providing comprehensive insights and data-driven recommendations with vocal responses to questions.",
    image: "/screenshots/Researchagent.png",
    tags: ["n8n", "Eleven Labs", "Automation", "AI"],
  },
];

const Projects = () => {
  const [modalOpen, setModalOpen] = useState(false);

  const [modalScreenshots, setModalScreenshots] = useState<string[]>([]);

  const [modalTitle, setModalTitle] = useState("");

  const openModal = (screenshots: string[], title: string) => {
    setModalScreenshots(screenshots);
    setModalTitle(title);
    setModalOpen(true);
  };

  const closeModal = () => setModalOpen(false);

  return (
    <section id="projects" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.5,
          }}
          viewport={{
            once: true,
          }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-md border border-white/15 bg-white/[0.03] text-zinc-300 text-xs font-bold uppercase tracking-[0.2em] mb-4">
            <span className="text-zinc-600">[</span>
            My Work
            <span className="text-zinc-600">]</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-300 mb-4">
            Featured Projects{" "}
          </h2>
          <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
            Explore my latest AI-powered projects and innovations that showcase
            my passion for creating intelligent solutions{" "}
          </p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{
                opacity: 0,
                y: 20,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              viewport={{
                once: true,
              }}
              className="group relative liquid-glass rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-black/50 transition-all duration-300 hover:scale-[1.02] hover:-translate-y-2"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transform group-hover:scale-110 transition-transform duration-300"
                  priority={index === 0}
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = "/screenshots/CodeOn.png";
                    // Fallback to first image
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-zinc-300 mb-2 group-hover:text-zinc-400 transition-colors">
                  {project.title}{" "}
                </h3>
                <p className="text-zinc-400 mb-4 line-clamp-3">
                  {project.description}{" "}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags &&
                    project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-white/5 backdrop-blur-md text-zinc-400 border border-white/10 rounded-full text-sm font-medium"
                      >
                        {tag}{" "}
                      </span>
                    ))}{" "}
                </div>
                {project.link && (
                  <Link
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-zinc-400 hover:text-zinc-400 font-medium transition-all duration-300 hover:scale-105 hover:-translate-y-1 group/link"
                  >
                    View Project{" "}
                    <svg
                      className="w-4 h-4 ml-2 transform group-hover/link:translate-x-1 transition-transform duration-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M14 5l7 7m0 0l-7 7m7-7H3"
                      />
                    </svg>
                  </Link>
                )}
              </div>
            </motion.div>
          ))}{" "}
        </div>
      </div>
    </section>
  );
};

export default Projects;

"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { GitHubIcon, ArrowUpRightIcon } from "./Icons";
import ProjectVisual from "./ProjectVisual";

type ProjectKind = "dashboard" | "chat" | "pipeline" | "interview";

interface ProjectCardProps {
  title: string;
  tagline: string;
  problem: string;
  solution: string;
  achievements: string[];
  tech: string[];
  github?: string;
  live?: string;
  date?: string;
  image?: string;
  gradient: string;
  kind: ProjectKind;
  index: number;
}

export default function ProjectCard(props: ProjectCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const [compiled, setCompiled] = useState(false);
  const [visible, setVisible] = useState(false);

  if (prefersReducedMotion) {
    return (
      <div className="border border-border rounded-xl bg-bg-card overflow-hidden">
        <CardInner {...props} />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      onViewportEnter={() => {
        setCompiled(true);
        setTimeout(() => setVisible(true), 260);
      }}
      className="card-hover group relative border border-border rounded-xl bg-bg-card overflow-hidden hover:border-border-hover"
    >
      {compiled && !visible && (
        <div className="absolute top-0 left-0 right-0 z-20 h-[2px]">
          <div className="h-full bg-accent animate-pulse-slow" />
        </div>
      )}
      <div className={`transition-opacity duration-500 ${visible ? "opacity-100" : "opacity-0"}`}>
        <CardInner {...props} />
      </div>
    </motion.div>
  );
}

function Banner({ title, gradient, image, kind, index }: { title: string; gradient: string; image?: string; kind: ProjectKind; index: number }) {
  return (
    <div className="relative w-full lg:w-[40%] aspect-[16/10] lg:aspect-auto lg:min-h-[300px] overflow-hidden shrink-0 border-b lg:border-b-0 lg:border-r border-border">
      {image ? (
        <Image src={image} alt={title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width: 1024px) 100vw, 40vw" />
      ) : (
        <div className="absolute inset-0" style={{ background: gradient }}>
          {/* grid texture */}
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />
          <span className="absolute top-3.5 right-4 z-10 font-mono text-[10px] text-white/50 tracking-widest">
            {String(index + 1).padStart(2, "0")}
          </span>
          {/* relevant mock UI */}
          <div className="transition-transform duration-700 group-hover:scale-[1.04]">
            <ProjectVisual kind={kind} />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-bg-card/50 via-transparent to-transparent" />
        </div>
      )}
    </div>
  );
}

function CardInner({ title, tagline, problem, solution, achievements, tech, github, live, date, image, gradient, kind, index }: ProjectCardProps) {
  return (
    <div className="flex flex-col lg:flex-row">
      <Banner title={title} gradient={gradient} image={image} kind={kind} index={index} />

      <div className="p-5 sm:p-6 md:p-7 flex-1 min-w-0">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-4 mb-5">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <h3 className="font-mono font-medium text-base sm:text-[1.15rem] text-text-primary group-hover:text-accent transition-colors duration-300">
                {title}
              </h3>
              {date && (
                <span className="font-mono text-[10px] text-text-tertiary bg-bg-secondary px-2 py-0.5 rounded">
                  {date}
                </span>
              )}
            </div>
            <p className="font-mono text-[11px] sm:text-[12px] text-text-tertiary mt-1.5">{tagline}</p>
          </div>
          {(github || live) && (
            <div className="flex gap-2 shrink-0">
              {github && (
                <a href={github} target="_blank" rel="noopener noreferrer" aria-label="GitHub repository"
                  className="btn-outline inline-flex items-center gap-1.5 font-mono text-[10px] tracking-wider uppercase text-text-secondary hover:text-accent border border-border px-3 py-1.5 rounded-[5px] hover:border-accent/40 transition-all duration-300">
                  <GitHubIcon width={13} height={13} /> Code
                </a>
              )}
              {live && (
                <a href={live} target="_blank" rel="noopener noreferrer" aria-label="Live project"
                  className="btn-outline inline-flex items-center gap-1.5 font-mono text-[10px] tracking-wider uppercase text-text-secondary hover:text-accent border border-border px-3 py-1.5 rounded-[5px] hover:border-accent/40 transition-all duration-300">
                  Live <ArrowUpRightIcon width={12} height={12} />
                </a>
              )}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
          <div className="p-3.5 rounded-lg bg-bg-secondary/60 border border-border/50">
            <p className="font-mono text-[10px] tracking-[0.1em] uppercase text-accent/80 mb-1.5 font-medium">Problem</p>
            <p className="text-text-secondary text-[0.8rem] leading-[1.65]">{problem}</p>
          </div>
          <div className="p-3.5 rounded-lg bg-bg-secondary/60 border border-border/50">
            <p className="font-mono text-[10px] tracking-[0.1em] uppercase text-accent/80 mb-1.5 font-medium">Solution</p>
            <p className="text-text-secondary text-[0.8rem] leading-[1.65]">{solution}</p>
          </div>
        </div>

        <ul className="space-y-2 mb-5">
          {achievements.map((a, i) => (
            <li key={i} className="flex items-start gap-2.5 text-[0.83rem]">
              <span className="mt-1.5 shrink-0 block w-1.5 h-1.5 rounded-full bg-accent/70" />
              <span className="text-text-secondary leading-[1.6]">{a}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-1.5 pt-4 border-t border-border/40">
          {tech.map((t) => (
            <span key={t} className="font-mono text-[10px] text-text-tertiary bg-bg-primary/80 px-2.5 py-1 rounded border border-border/40 hover:border-border-bright hover:text-text-secondary transition-all duration-300">
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

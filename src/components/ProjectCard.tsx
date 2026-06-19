"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";

interface ProjectCardProps {
  title: string;
  tagline: string;
  description: string;
  tech: string[];
  github?: string;
  live?: string;
}

export default function ProjectCard({
  title,
  tagline,
  description,
  tech,
  github,
  live,
}: ProjectCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const [compiled, setCompiled] = useState(false);
  const [visible, setVisible] = useState(false);

  if (prefersReducedMotion) {
    return <CardContent title={title} tagline={tagline} description={description} tech={tech} github={github} live={live} />;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      onViewportEnter={() => {
        setCompiled(true);
        setTimeout(() => setVisible(true), 250);
      }}
      className="relative border border-border rounded-[6px] bg-bg-secondary overflow-hidden"
    >
      {compiled && !visible && (
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-accent animate-pulse" />
      )}
      <div
        className={`transition-opacity duration-400 ${
          visible ? "opacity-100" : "opacity-0"
        }`}
      >
        <CardContent title={title} tagline={tagline} description={description} tech={tech} github={github} live={live} />
      </div>
    </motion.div>
  );
}

function CardContent({
  title,
  tagline,
  description,
  tech,
  github,
  live,
}: ProjectCardProps) {
  return (
    <div className="p-6 md:p-8">
      <h3 className="font-mono font-medium text-lg text-text-primary">
        {title}
      </h3>
      <p className="font-mono text-sm text-accent-dim mt-1">{tagline}</p>
      <p className="text-text-secondary text-sm leading-[1.7] mt-4">
        {description}
      </p>
      <div className="flex flex-wrap gap-2 mt-5">
        {tech.map((t) => (
          <span
            key={t}
            className="font-mono text-[11px] text-text-tertiary border border-border px-2 py-0.5 rounded-[3px]"
          >
            {t}
          </span>
        ))}
      </div>
      {(github || live) && (
        <div className="flex gap-4 mt-5">
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-text-secondary hover:text-accent transition-colors"
            >
              GitHub
            </a>
          )}
          {live && (
            <a
              href={live}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-text-secondary hover:text-accent transition-colors"
            >
              Live
            </a>
          )}
        </div>
      )}
    </div>
  );
}

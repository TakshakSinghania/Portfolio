"use client";

import React, { useState } from "react";
import { Project, PROJECTS } from "@/data/projects";
import BrickWall from "./BrickWall";
import CaseStudyModal from "./CaseStudyModal";
import ScrollHeading from "@/components/ui/ScrollHeading";

export default function ProjectsSection() {
  const [openProject, setOpenProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="w-full bg-ink">
      <div className="px-6 md:px-12 lg:px-16 xl:px-20 pt-24 md:pt-32 pb-12 md:pb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <ScrollHeading
          as="h2"
          className="editorial-headline font-bold text-pink"
          lines={[{ text: "Brick" }, { text: "by brick" }]}
        />
        <p className="max-w-xs text-base text-text-muted leading-relaxed">
          Things I&apos;ve built, laid as a wall that never ends.{" "}
          <span className="[@media(hover:none)]:hidden">
            Move your mouse to look around: the further you go, the faster the wall comes to you.
          </span>
          <span className="[@media(hover:hover)]:hidden">Drag it sideways to look around.</span> Pick a
          brick to see how it was made.
        </p>
      </div>

      <BrickWall onOpen={setOpenProject} />

      <div className="px-6 md:px-12 lg:px-16 xl:px-20 py-20 md:py-28">
        <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-text-main">
          The same bricks, neatly stacked
        </h3>
        <ul className="mt-8 border-b border-surface-border-bright">
          {PROJECTS.map((project) => (
            <li key={project.id} className="border-t border-surface-border-bright">
              <button
                onClick={() => setOpenProject(project)}
                style={{ "--brick": project.color } as React.CSSProperties}
                className="group w-full py-4 md:py-5 grid md:grid-cols-12 md:items-baseline gap-x-8 gap-y-1 text-left cursor-pointer transition-[background-color,padding] duration-200 hover:bg-[var(--brick)] hover:px-5 focus-visible:bg-[var(--brick)] focus-visible:px-5 focus:outline-none"
              >
                <span className="md:col-span-5 text-xl md:text-3xl font-bold tracking-tight text-text-main group-hover:text-ink group-focus-visible:text-ink">
                  {project.title}
                </span>
                <span className="md:col-span-7 text-sm md:text-base text-text-muted group-hover:text-ink group-focus-visible:text-ink">
                  {project.subtitle}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <CaseStudyModal project={openProject} onClose={() => setOpenProject(null)} />
    </section>
  );
}

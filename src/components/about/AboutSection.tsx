"use client";

import React from "react";
import ScrollHeading from "@/components/ui/ScrollHeading";
import { RESUME_DATA } from "@/data/resume";

interface AboutSectionProps {
  onOpenResume: () => void;
}

export default function AboutSection({ onOpenResume }: AboutSectionProps) {
  const [education] = RESUME_DATA.education;

  return (
    <section
      id="about"
      className="w-full py-24 md:py-32 px-6 md:px-12 lg:px-16 xl:px-20 bg-mint text-ink"
    >
      <ScrollHeading
        as="h2"
        className="editorial-headline font-bold"
        lines={[{ text: "About me" }]}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-12 gap-y-16 pt-12 md:pt-16">
        <div className="lg:col-span-6 space-y-10">
          <p className="text-lg md:text-xl leading-relaxed">{RESUME_DATA.summary}</p>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={onOpenResume}
              className="px-5 py-2.5 rounded-full bg-ink text-mint text-sm font-semibold cursor-pointer hover:bg-surface-elevated transition-colors"
            >
              View resume
            </button>
            <a
              href="/resume.pdf"
              download="Takshak_Singhania_Resume.pdf"
              className="px-5 py-2.5 rounded-full border-2 border-ink text-sm font-semibold hover:bg-ink hover:text-mint transition-colors"
            >
              Download resume
            </a>
          </div>

          {RESUME_DATA.experience.map((job) => (
            <div key={job.organization} className="border-t-2 border-ink pt-5 space-y-2">
              <h3 className="text-xl font-bold tracking-tight">{job.organization}</h3>
              <p>
                {job.role}, {job.period}
              </p>
              <ul className="list-disc pl-5 space-y-1 text-sm leading-relaxed text-ink/80">
                {job.highlights.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          ))}

          <div className="border-t-2 border-ink pt-5 space-y-2">
            <h3 className="text-xl font-bold tracking-tight">{education.institution}</h3>
            <p>
              {education.degree}, {education.period}
            </p>
            <p className="text-sm text-ink/80">{education.coursework.join(", ")}</p>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {RESUME_DATA.achievements.map((ach) => (
              <div key={ach.platform} className="border-t-2 border-ink pt-5 space-y-2">
                <h3 className="text-2xl font-bold tracking-tight leading-tight">{ach.headline}</h3>
                <p className="text-ink/80">{ach.platform}</p>
              </div>
            ))}
          </div>

          <dl className="space-y-5 border-t-2 border-ink pt-5">
            {RESUME_DATA.skills.map((cat) => (
              <div key={cat.title} className="grid sm:grid-cols-3 gap-x-6 gap-y-1">
                <dt className="font-bold">{cat.title}</dt>
                <dd className="sm:col-span-2 text-ink/80 leading-relaxed">{cat.skills.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

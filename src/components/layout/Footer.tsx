"use client";

import React, { useRef, useState } from "react";
import ScrollHeading from "@/components/ui/ScrollHeading";
import WaitingCrowd from "./WaitingCrowd";
import { RESUME_DATA } from "@/data/resume";
import { scrollPageTo } from "@/lib/utils";

const { email, github, linkedin, codechef } = RESUME_DATA.contact;

const LINKS = [
  { label: "LinkedIn", href: linkedin },
  { label: "GitHub", href: github },
  { label: "CodeChef", href: codechef },
  { label: "Resume", href: "/resume.pdf" },
];

const BUTTON =
  "px-5 py-2.5 rounded-full border-2 border-ink text-sm font-semibold cursor-pointer transition-colors hover:bg-ink hover:text-pink focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-pink";

export default function Footer() {
  const waveRef = useRef<(() => void) | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      return; // clipboard blocked: the address is still there to select or click
    }
    setCopied(true);
    waveRef.current?.();
    setTimeout(() => setCopied(false), 2500);
  };

  // The button scrolls into view before the crowd does, so bring them on stage first.
  const startWave = () => {
    if (stageRef.current) scrollPageTo(stageRef.current, () => waveRef.current?.());
  };

  return (
    <footer id="contact" className="relative w-full overflow-hidden bg-pink text-ink">
      <div className="px-6 md:px-12 lg:px-16 xl:px-20 pt-24 md:pt-32 grid lg:grid-cols-12 gap-x-8 gap-y-12">
        <ScrollHeading
          as="h2"
          className="lg:col-span-7 font-bold tracking-tighter leading-[0.95] text-[clamp(2.75rem,6.6vw,7rem)]"
          lines={[{ text: "They stopped" }, { text: "walking. Now" }, { text: "say something." }]}
        />

        <div className="lg:col-span-5 lg:max-w-md lg:justify-self-end lg:pt-3 space-y-7">
          <p className="text-lg leading-relaxed">
            At the top of the page this crowd walked straight past you. Down here they wait, and they look
            where you point. I&apos;m looking for software engineering roles, so if you have one, say hello.
          </p>

          <div className="space-y-4">
            <a
              href={`mailto:${email}`}
              className="block w-fit max-w-full break-all text-xl md:text-2xl font-bold tracking-tight underline decoration-[3px] decoration-tomato underline-offset-[6px] hover:decoration-ink"
            >
              {email}
            </a>
            <button onClick={copyEmail} className={BUTTON}>
              <span aria-live="polite">{copied ? "Copied. The crowd approves." : "Copy email"}</span>
            </button>
          </div>

          <ul className="flex flex-wrap gap-x-6 gap-y-3 text-lg font-semibold">
            {LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-2 decoration-ink/30 underline-offset-4 hover:decoration-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="px-6 md:px-12 lg:px-16 xl:px-20 mt-14 md:mt-20 flex flex-wrap items-center gap-3">
        <button onClick={startWave} className={`${BUTTON} motion-reduce:hidden`}>
          Start a wave
        </button>
        <button onClick={() => scrollPageTo(0)} className={BUTTON}>
          Back to top
        </button>
      </div>

      {/* The name stands behind the crowd, like letters on a hillside. Its glyphs reach up over the
          buttons, so it must not catch clicks. */}
      <div ref={stageRef} className="relative mt-8 md:mt-4 select-none">
        <div
          aria-hidden="true"
          className="pointer-events-none text-center font-bold text-tomato leading-[0.8] tracking-[-0.06em] text-[23.5vw] whitespace-nowrap"
        >
          TAKSHAK
        </div>
        <WaitingCrowd
          waveRef={waveRef}
          className="relative block w-full h-[210px] sm:h-[280px] lg:h-[360px] -mt-[9vw]"
        />
      </div>
    </footer>
  );
}

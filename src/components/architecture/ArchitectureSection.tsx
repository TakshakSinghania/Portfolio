"use client";

import React, { useRef } from "react";
import { motion, MotionValue, useScroll, useTransform } from "framer-motion";

const LINES = [["BACKEND?"], ["THAT'S", "A"], ["TOMORROW"], ["PROBLEM."]];
const WORD_COUNT = LINES.flat().length;

const TOOLS = [
  { name: "REST APIs", desc: "Express" },
  { name: "PostgreSQL", desc: "transactions and row locks" },
  { name: "Redis", desc: "queues with BullMQ" },
  { name: "Socket.IO", desc: "live updates" },
  { name: "Razorpay", desc: "signed webhooks" },
  { name: "Docker", desc: "containers" },
];

function Word({ text, order, progress }: { text: string; order: number; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [order / WORD_COUNT, (order + 1) / WORD_COUNT], [0.2, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.2em]">
      {text}
    </motion.span>
  );
}

export default function ArchitectureSection() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  // The words ink in one after another as the heading crosses the screen. Nothing moves.
  const { scrollYProgress } = useScroll({
    target: headingRef,
    offset: ["start 0.85", "end 0.6"],
  });

  let order = 0;

  return (
    <section
      id="architecture-transition"
      className="w-full py-28 md:py-36 px-6 md:px-12 lg:px-16 xl:px-20 bg-tomato text-ink"
    >
      <h2 ref={headingRef} className="editorial-headline font-bold">
        {LINES.map((words) => (
          <span key={words[0]} className="block">
            {words.map((word) => (
              <Word key={word} text={word} order={order++} progress={scrollYProgress} />
            ))}
          </span>
        ))}
      </h2>

      <ul className="mt-14 md:mt-20 grid grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
        {TOOLS.map((tool) => (
          <li key={tool.name} className="border-t-2 border-ink pt-3">
            <span className="block font-bold text-lg md:text-xl tracking-tight">{tool.name}</span>
            <span className="block text-sm">{tool.desc}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

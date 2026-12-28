"use client";

import React from "react";
import { motion } from "framer-motion";

interface ScrollHeadingProps {
  lines: { text: React.ReactNode; className?: string }[];
  as?: "h1" | "h2" | "div";
  className?: string;
}

/** Each line rises into place once, in reading order, the first time it is seen. */
export default function ScrollHeading({ lines, as = "div", className = "" }: ScrollHeadingProps) {
  const Tag = motion[as];

  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.4 }}
      transition={{ staggerChildren: 0.09 }}
    >
      {lines.map((line, index) => (
        <span key={index} className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
          <motion.span
            className={`block ${line.className || ""}`}
            variants={{ hidden: { y: "115%" }, shown: { y: 0 } }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            {line.text}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

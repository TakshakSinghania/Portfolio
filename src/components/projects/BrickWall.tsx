"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { Project, PROJECTS } from "@/data/projects";

// Flemish bond, like a real wall: every course alternates a long brick (the screenshot) with a
// half brick (its caption), and is shifted so each half brick sits centred over a long one.
function measure(width: number, height: number) {
  const long = width < 640 ? 250 : Math.max(360, Math.min(width * 0.31, 620));
  const gap = width < 640 ? 8 : 12;
  const brick = long * 0.625;
  const unit = long * 1.5 + gap * 2;
  return {
    width,
    height,
    long,
    gap,
    brick,
    unit,
    course: brick + gap,
    radius: Math.max(width * 2.4, unit * 4.5),
  };
}

// Each course starts three projects further along, so a project never touches itself.
function projectAt(row: number, col: number) {
  const n = PROJECTS.length;
  return PROJECTS[(((col + row * 3) % n) + n) % n];
}

// Nothing in the middle half of the wall, then a steadily stronger pull towards the edge.
function pull(look: number) {
  return Math.sign(look) * Math.pow(Math.max(0, Math.abs(look) - 0.5) / 0.5, 1.5);
}

export default function BrickWall({ onOpen }: { onOpen: (project: Project) => void }) {
  const wallRef = useRef<HTMLDivElement>(null);
  const position = useRef({ x: 0, y: 0 });
  const dragged = useRef(false);
  const [size, setSize] = useState<ReturnType<typeof measure> | null>(null);
  const [cell, setCell] = useState({ row: 0, col: 0 });

  // Hang every brick on the inside of a very wide cylinder, so the wall curves around the reader.
  const place = () => {
    if (!wallRef.current || !size) return;
    for (const el of wallRef.current.children as HTMLCollectionOf<HTMLElement>) {
      const row = Number(el.dataset.row);
      const col = Number(el.dataset.col);
      const left = col * size.unit + (row % 2 ? size.unit / 2 : 0) - position.current.x;
      const angle = (left + size.unit / 2 - size.width / 2) / size.radius;
      const x = size.radius * Math.sin(angle) + size.width / 2 - size.unit / 2;
      const y = row * size.course - position.current.y;
      const z = size.radius * (1 - Math.cos(angle));
      el.style.transform = `translate3d(${x}px, ${y}px, ${z}px) rotateY(${-angle}rad)`;
    }
  };

  // New bricks need a position before they are painted.
  useLayoutEffect(place);

  useEffect(() => {
    const wall = wallRef.current;
    if (!wall) return;
    const observer = new ResizeObserver(() => setSize(measure(wall.clientWidth, wall.clientHeight)));
    observer.observe(wall);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const wall = wallRef.current;
    if (!wall || !size) return;

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const velocity = { x: 0, y: 0 };
    let pointer: { id: number; x: number; y: number; startX: number; startY: number } | null = null;
    // Where the mouse is, from -1 to 1 on each axis, and where the reader's gaze has got to.
    let aim: { x: number; y: number } | null = null;
    const look = { x: 0, y: 0 };
    let grip = 0;
    let frame = 0;
    let lastTime = 0;
    let lastScroll: number | null = null;

    const move = (dx: number, dy: number) => {
      if (!dx && !dy) return;
      position.current.x += dx;
      position.current.y += dy;
      place();
      const row = Math.floor(position.current.y / size.course);
      const col = Math.floor(position.current.x / size.unit);
      setCell((old) => (old.row === row && old.col === col ? old : { row, col }));
    };

    const tick = (time: number) => {
      frame = requestAnimationFrame(tick);
      const frames = Math.min(time - lastTime, 50) / 16.7;
      lastTime = time;

      // An open case study pins the body, which resets scrollY. Ignore that jump.
      const locked = document.body.style.position === "fixed";
      const scrolled = locked || lastScroll === null ? 0 : window.scrollY - lastScroll;
      lastScroll = locked ? null : window.scrollY;

      if (!pointer) {
        const friction = Math.pow(0.94, frames);
        velocity.x = Math.abs(velocity.x) < 0.05 ? 0 : velocity.x * friction;
        velocity.y = Math.abs(velocity.y) < 0.05 ? 0 : velocity.y * friction;
      }
      const glide = pointer ? 0 : frames;
      let dx = velocity.x * glide;
      let dy = velocity.y * glide + scrolled * 0.9;

      // The mouse is the reader's gaze: the wall slides the opposite way to it, and keeps
      // coming while it rests near an edge. Pressing holds the wall still for the click.
      const steering = aim && !pointer && !locked;
      grip = pointer || locked ? 0 : grip + ((steering ? 1 : 0) - grip) * (1 - Math.pow(0.93, frames));
      if (aim && steering) {
        const follow = 1 - Math.pow(0.9, frames);
        const turnX = (aim.x - look.x) * follow;
        const turnY = (aim.y - look.y) * follow;
        look.x += turnX;
        look.y += turnY;
        dx += turnX * size.width * 0.45;
        dy += turnY * size.height * 0.45;
      }
      dx += pull(look.x) * 15 * grip * frames;
      dy += pull(look.y) * 11 * grip * frames;

      move(dx, dy);
    };

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      dragged.current = false;
      velocity.x = velocity.y = 0;
      pointer = { id: e.pointerId, x: e.clientX, y: e.clientY, startX: e.clientX, startY: e.clientY };
    };
    const onAim = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || calm) return;
      const box = wall.getBoundingClientRect();
      const next = {
        x: ((e.clientX - box.left) / box.width) * 2 - 1,
        y: ((e.clientY - box.top) / box.height) * 2 - 1,
      };
      if (!aim) Object.assign(look, next); // arriving is not a glance across the wall
      aim = next;
    };
    const onLeave = () => {
      aim = null;
    };
    // Trackpads can also push the wall sideways, which the page itself never scrolls.
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      move(e.deltaX, 0);
    };
    // Fingers drag the wall. So does the mouse when reduced motion turns steering off.
    const onMove = (e: PointerEvent) => {
      if (!pointer || e.pointerId !== pointer.id || (e.pointerType === "mouse" && !calm)) return;
      if (!dragged.current) {
        if (Math.hypot(e.clientX - pointer.startX, e.clientY - pointer.startY) < 6) return;
        dragged.current = true;
        wall.setPointerCapture(e.pointerId);
      }
      const dx = pointer.x - e.clientX;
      const dy = pointer.y - e.clientY;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      if (!calm) {
        velocity.x = velocity.x * 0.6 + dx * 0.4;
        velocity.y = velocity.y * 0.6 + dy * 0.4;
      }
      move(dx, dy);
    };
    const onUp = (e: PointerEvent) => {
      if (pointer?.id === e.pointerId) pointer = null;
    };

    const observer = new IntersectionObserver((entries) => {
      const entry = entries[entries.length - 1]; // a busy page reports several at once
      cancelAnimationFrame(frame);
      lastScroll = null;
      aim = null;
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    observer.observe(wall);
    wall.addEventListener("pointerdown", onDown);
    wall.addEventListener("pointermove", onAim);
    wall.addEventListener("pointerleave", onLeave);
    wall.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      wall.removeEventListener("pointerdown", onDown);
      wall.removeEventListener("pointermove", onAim);
      wall.removeEventListener("pointerleave", onLeave);
      wall.removeEventListener("wheel", onWheel);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
    // place() only reads refs and size
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [size]);

  const bricks: { row: number; col: number }[] = [];
  if (size) {
    for (let row = cell.row - 1; row <= cell.row + Math.ceil(size.height / size.course) + 1; row++) {
      for (let col = cell.col - 1; col <= cell.col + Math.ceil(size.width / size.unit); col++) {
        bricks.push({ row, col });
      }
    }
  }

  // The wall stays pinned for one extra screen of scrolling, so there is time to look around.
  // It repeats forever, so screen readers and keyboards get the plain list below it instead.
  return (
    <div className="relative h-[200svh]" aria-hidden="true">
      <div
        ref={wallRef}
        className="sticky top-0 h-svh overflow-hidden select-none touch-pan-y cursor-pointer [perspective:1200px]"
      >
        {size &&
          bricks.map(({ row, col }) => {
            const project = projectAt(row, col);
            return (
              <div
                key={`${row}:${col}`}
                data-row={row}
                data-col={col}
                onClick={() => {
                  if (!dragged.current) onOpen(project);
                }}
                className="group absolute left-0 top-0 hover:z-10 flex [transform-style:preserve-3d] will-change-transform"
                style={{ width: size.unit, height: size.brick, gap: size.gap }}
              >
                <div
                  className="relative shrink-0 overflow-hidden rounded-[3px] bg-surface transition-[transform,box-shadow] duration-300 ease-out group-hover:[transform:translateZ(56px)] group-hover:shadow-[0_22px_44px_rgba(0,0,0,0.5)]"
                  style={{ width: size.long }}
                >
                  <Image
                    src={project.image}
                    alt=""
                    fill
                    loading="eager"
                    draggable={false}
                    unoptimized={project.image.endsWith(".svg")}
                    sizes="(max-width: 640px) 250px, (max-width: 2000px) 31vw, 620px"
                    className="object-cover"
                  />
                </div>
                <div
                  className="shrink-0 overflow-hidden rounded-[3px] p-3 sm:p-4 xl:p-5 flex flex-col justify-between text-ink transition-[transform,box-shadow] duration-300 ease-out group-hover:[transform:translateZ(56px)] group-hover:shadow-[0_22px_44px_rgba(0,0,0,0.5)]"
                  style={{ width: size.long / 2, background: project.color }}
                >
                  <span className="font-bold tracking-tight leading-none text-base sm:text-2xl xl:text-[1.75rem]">
                    {project.title.split(" — ")[0]}
                  </span>
                  <span className="hidden sm:line-clamp-5 text-[13px] xl:text-sm leading-snug">
                    {project.subtitle}
                  </span>
                  <span className="sm:hidden text-[11px] font-semibold">Open</span>
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
}

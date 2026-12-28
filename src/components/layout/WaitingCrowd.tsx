"use client";

import React, { useEffect, useRef } from "react";

// The same sprite sheet as the hero crowd: 15 people across, 7 down.
const COLS = 15;
const ROWS = 7;
const KNIFE_HOLDERS = [17, 72, 92, 100];

interface Person {
  sprite: number;
  x: number;
  top: number;
  y: number;
  speed: number;
  face: number;
}

interface WaitingCrowdProps {
  /** Filled with a function that sends a wave through the crowd. */
  waveRef: React.RefObject<(() => void) | null>;
  className?: string;
}

/** The crowd from the hero, standing still. They watch the pointer, jump under it, and do the wave. */
export default function WaitingCrowd({ waveRef, className = "" }: WaitingCrowdProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sprites = Array.from({ length: COLS * ROWS }, (_, i) => i)
      .filter((i) => !KNIFE_HOLDERS.includes(i))
      .sort(() => Math.random() - 0.5);

    const sheet = new Image();
    let people: Person[] = [];
    let waves: number[] = [];
    let pointer: { x: number; y: number } | null = null;
    let width = 0;
    let height = 0;
    let w = 0;
    let h = 0;
    let frame = 0;
    let last = 0;
    let greeted = false;

    const layout = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Three rows, front row last. Each figure is cut off at the waist, so the front row
      // starts below the edge by the height of a jump.
      h = height / 1.3;
      w = h * (240 / 324);
      people = [];
      for (let row = 0; row < 3; row++) {
        const step = w * 0.56;
        for (let x = -w * 0.3 + (row % 2) * step * 0.5; x < width + w * 0.3; x += step) {
          people.push({
            sprite: sprites[people.length % sprites.length],
            x: x + (Math.random() - 0.5) * step * 0.25,
            top: height + h * 0.2 - h * 0.89 - (2 - row) * h * 0.25,
            y: 0,
            speed: 0,
            face: Math.random() > 0.5 ? 1 : -1,
          });
        }
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const sw = sheet.naturalWidth / COLS;
      const sh = sheet.naturalHeight / ROWS;
      for (const p of people) {
        ctx.save();
        ctx.translate(p.x, p.top + p.y);
        ctx.scale(p.face, 1);
        ctx.drawImage(sheet, (p.sprite % COLS) * sw, Math.floor(p.sprite / COLS) * sh, sw, sh, -w / 2, 0, w, h);
        ctx.restore();
      }
    };

    const tick = (time: number) => {
      frame = requestAnimationFrame(tick);
      const dt = Math.min(time - last, 32) / 1000;
      last = time;

      const reach = w * 1.1;
      const over = pointer && pointer.y > 0 && pointer.y < height;
      const front = waves.map((x) => x + width * 0.75 * dt);

      for (const p of people) {
        const near = over ? Math.max(0, 1 - Math.abs(pointer!.x - p.x) / reach) : 0;
        const rest = -h * 0.17 * near * near;
        if (waves.some((x, i) => x <= p.x && front[i] > p.x)) p.speed = -h * 2.1;
        p.speed += ((rest - p.y) * 150 - p.speed * 13) * dt;
        p.y += p.speed * dt;
        if (pointer) p.face += ((pointer.x > p.x ? 1 : -1) - p.face) * Math.min(1, dt * 9);
      }
      waves = front.filter((x) => x < width + w);
      draw();
    };

    const wave = () => {
      if (!calm && waves.length < 3) waves.push(-w);
    };
    waveRef.current = wave;

    const onPointer = (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      pointer = { x: e.clientX - box.left, y: e.clientY - box.top };
    };

    const seen = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1]; // a busy page reports several at once
        cancelAnimationFrame(frame);
        if (!entry.isIntersecting) return;
        frame = requestAnimationFrame(tick);
        if (!greeted && entry.intersectionRatio >= 0.5) {
          greeted = true;
          wave();
        }
      },
      { threshold: [0, 0.5] }
    );
    const resized = new ResizeObserver(() => {
      layout();
      draw();
    });

    sheet.onload = () => {
      resized.observe(canvas);
      if (calm) return;
      seen.observe(canvas);
      window.addEventListener("pointermove", onPointer);
      canvas.addEventListener("click", wave);
    };
    sheet.src = "/images/peeps/all-peeps.png";

    return () => {
      sheet.onload = null;
      cancelAnimationFrame(frame);
      seen.disconnect();
      resized.disconnect();
      window.removeEventListener("pointermove", onPointer);
      canvas.removeEventListener("click", wave);
      waveRef.current = null;
    };
  }, [waveRef]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}

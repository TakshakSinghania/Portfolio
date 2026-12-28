import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatNumber(num: number): string {
  return num < 10 ? `0${num}` : `${num}`;
}

/** Glides the page to an element or offset. Lenis cancels native smooth scrolls while it is moving, so ask it instead. */
export function scrollPageTo(target: HTMLElement | number, onComplete?: () => void) {
  const lenis = (window as any).__lenis;
  if (lenis) {
    lenis.scrollTo(target, { onComplete });
    return;
  }
  // No Lenis means reduced motion: jump straight there.
  if (typeof target === "number") window.scrollTo(0, target);
  else target.scrollIntoView();
  onComplete?.();
}

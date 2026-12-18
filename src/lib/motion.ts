"use client";
// One place to register GSAP plugins and share live scroll state with
// the WebGL galaxy and marquees (velocity makes them react to scrolling).
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger, useGSAP);

export { gsap, ScrollTrigger, useGSAP };

export const scrollState = {
  /** 0..1 across the whole page */
  progress: 0,
  /** pixels per frame, smoothed; positive = scrolling down */
  velocity: 0,
  /** which section the viewer is in (set by [data-scene] sections) */
  scene: 0,
};

export const prefersReducedMotion = (): boolean =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

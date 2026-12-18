"use client";
// Loads the WebGL galaxy in the browser only; falls back to the 2D starfield
// if WebGL is unavailable or the 3D scene crashes.
import dynamic from "next/dynamic";
import { Component, useEffect, useState, type ReactNode } from "react";
import Starfield from "../Starfield";

const Galaxy = dynamic(() => import("./Galaxy"), { ssr: false });

class Boundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

export default function Background() {
  const [webgl, setWebgl] = useState<boolean | null>(null);
  useEffect(() => {
    try {
      const c = document.createElement("canvas");
      setWebgl(!!(c.getContext("webgl2") || c.getContext("webgl")));
    } catch {
      setWebgl(false);
    }
  }, []);
  return (
    <>
      <div className="nebula" aria-hidden />
      {webgl === false && <Starfield />}
      {webgl && (
        <Boundary fallback={<Starfield />}>
          <Galaxy />
        </Boundary>
      )}
      <div className="grid-overlay" aria-hidden />
    </>
  );
}

"use client";

import { cn } from "@/lib/utils";
import React from "react";

type CirclesBackgroundProps = {
  className?: string;
};

/**
 * Decorative background composed of large radial circles.
 * Place inside a relatively positioned container.
 */
export default function CirclesBackground({ className }: CirclesBackgroundProps) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 overflow-hidden isolate",
        className
      )}
    >
      {/* Left-top circle */}
      <div
        className={
          "absolute -left-40 -top-28 h-[70vh] w-[70vh] rounded-full " +
          "[background:radial-gradient(closest-side,oklch(0.488_0.243_264.376/_0.14),transparent_70%)]"
        }
      />

      {/* Left-bottom circle */}
      <div
        className={
          "absolute -left-60 bottom-[-25%] h-[90vh] w-[90vh] rounded-full " +
          "[background:radial-gradient(closest-side,oklch(0.696_0.17_162.48/_0.12),transparent_70%)]"
        }
      />

      {/* Right circle */}
      <div
        className={
          "absolute -right-48 top-[-10%] h-[95vh] w-[95vh] rounded-full " +
          "[background:radial-gradient(closest-side,oklch(0.398_0.07_227.392/_0.14),transparent_70%)]"
        }
      />

      {/* Subtle vignette to blend edges */}
      <div className="absolute inset-0 [mask-image:radial-gradient(120%_120%_at_50%_20%,#000_60%,transparent)]" />
    </div>
  );
}

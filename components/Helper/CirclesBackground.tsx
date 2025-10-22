"use client";

import { cn } from "@/lib/utils";

type CirclesBackgroundProps = {
  className?: string;
};

// Large, subtle overlapped radial circles similar to modern hero backgrounds.
// Place inside a relatively positioned container.
export default function CirclesBackground({ className }: CirclesBackgroundProps) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 overflow-hidden",
        className,
      )}
    >
      {/* Left circle (purple) */}
      <div
        className={
          "absolute -left-1/4 -top-1/3 h-[46rem] w-[46rem] rounded-full opacity-30 " +
          "bg-[radial-gradient(45%_45%_at_50%_50%,rgba(139,92,246,0.45)_0%,transparent_70%)]"
        }
      />

      {/* Right circle (emerald) */}
      <div
        className={
          "absolute -right-1/3 -top-1/6 h-[52rem] w-[52rem] rounded-full opacity-30 " +
          "bg-[radial-gradient(45%_45%_at_50%_50%,rgba(16,185,129,0.45)_0%,transparent_70%)]"
        }
      />

      {/* Bottom circle (cyan) */}
      <div
        className={
          "absolute left-1/4 -bottom-1/3 h-[56rem] w-[56rem] rounded-full opacity-25 " +
          "bg-[radial-gradient(45%_45%_at_50%_50%,rgba(34,211,238,0.45)_0%,transparent_70%)]"
        }
      />
    </div>
  );
}

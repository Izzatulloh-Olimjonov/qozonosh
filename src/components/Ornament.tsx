import { useId } from "react";

import { cn } from "@/lib/utils";

/** A strip of eight-pointed stars and diamonds, like the border of a suzani or a carved door. */
export function PatternBand({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg aria-hidden="true" className={cn("block h-7 w-full", className)}>
      <defs>
        <pattern id={id} width="44" height="28" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="currentColor" strokeWidth="1.2">
            <path d="M0 2.5H44M0 25.5H44" />
            <rect x="15" y="7" width="14" height="14" />
            <rect x="15" y="7" width="14" height="14" transform="rotate(45 22 14)" />
            <rect x="-3.5" y="10.5" width="7" height="7" transform="rotate(45 0 14)" />
            <rect x="40.5" y="10.5" width="7" height="7" transform="rotate(45 44 14)" />
          </g>
          <circle cx="22" cy="14" r="1.6" fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="28" fill={`url(#${id})`} />
    </svg>
  );
}

const petals = Array.from({ length: 16 }, (_, i) => i * 22.5);

/** A round rosette in the manner of a painted lagan plate. */
export function Rosette({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" className={className}>
      <g fill="none" stroke="currentColor" strokeWidth="0.8">
        <circle cx="100" cy="100" r="98" />
        <circle cx="100" cy="100" r="92" strokeDasharray="1.5 4" strokeWidth="1.6" />
        <circle cx="100" cy="100" r="86" />
        {petals.map((a) => (
          <path
            key={a}
            d="M100 16C108 34 108 52 100 62C92 52 92 34 100 16Z"
            transform={`rotate(${a} 100 100)`}
          />
        ))}
        <rect x="62" y="62" width="76" height="76" />
        <rect x="62" y="62" width="76" height="76" transform="rotate(45 100 100)" />
        <circle cx="100" cy="100" r="30" />
        <circle cx="100" cy="100" r="22" strokeDasharray="2 3.5" strokeWidth="1.4" />
        <rect x="90" y="90" width="20" height="20" transform="rotate(45 100 100)" />
      </g>
    </svg>
  );
}

/** Small eight-pointed star used next to headings. */
export function Star({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={cn("size-4", className)}>
      <g fill="currentColor">
        <rect x="5" y="5" width="14" height="14" />
        <rect x="5" y="5" width="14" height="14" transform="rotate(45 12 12)" />
      </g>
    </svg>
  );
}

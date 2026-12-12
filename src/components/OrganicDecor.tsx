import React from "react";

export function LeafVeinDivider({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex items-center justify-center gap-4 py-2 select-none ${className}`}
      aria-hidden="true"
    >
      <span className="h-px flex-1 max-w-[140px] bg-border-moss/80" />
      <svg
        width="68"
        height="22"
        viewBox="0 0 68 22"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-leaf shrink-0"
      >
        <path
          d="M2 11C14 11 22 11 34 11C46 11 54 11 66 11"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeOpacity="0.6"
        />
        <path
          d="M20 11C23 4.5 31 2.5 38 6.5C34.5 11 27.5 13 20 11Z"
          fill="currentColor"
          fillOpacity="0.16"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        <path
          d="M34 11C38.5 16.5 45.5 18 51 14C46.5 10.5 39.5 9.5 34 11Z"
          fill="currentColor"
          fillOpacity="0.12"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        <path
          d="M25 9.5L31 7.5M40 12.2L46 13.5"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </svg>
      <span className="h-px flex-1 max-w-[140px] bg-border-moss/80" />
    </div>
  );
}

export function OrganicEdge({
  fillClass,
  flip = false,
}: {
  fillClass: string;
  flip?: boolean;
}) {
  return (
    <div
      className={`w-full overflow-hidden leading-none pointer-events-none ${
        flip ? "rotate-180" : ""
      }`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className={`w-full h-9 sm:h-12 md:h-14 block ${fillClass}`}
      >
        <path
          d="M0,32 C220,70 430,8 710,34 C990,60 1220,14 1440,40 L1440,72 L0,72 Z"
          fill="currentColor"
        />
      </svg>
    </div>
  );
}

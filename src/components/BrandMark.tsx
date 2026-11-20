import React from "react";

export function BrandMark({ size = 30 }: { size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 72 68"
      fill="none"
      className="shrink-0"
    >
      <path
        d="M29 6h-6c-7 0-9 4-9 10v5c0 4-2 7-7 7 5 0 7 3 7 7v5c0 6 2 10 9 10h6"
        stroke="#ffaa3d"
        strokeWidth="7.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M43 18h6c7 0 9 4 9 10v5c0 4 2 7 7 7-5 0-7 3-7 7v5c0 6-2 10-9 10h-6"
        stroke="#e47a14"
        strokeWidth="7.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}


import React from "react";

interface ArrowProps {
  width?: number;
  height?: number;
}

export function ArrowRight({ width = 16, height = 10 }: ArrowProps) {
  return (
    <svg width={width} height={height} viewBox="0 0 16 10" fill="none" aria-hidden="true">
      <path d="M1 5h13M10 1l4 4-4 4" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

export function ArrowLeft({ width = 16, height = 10 }: ArrowProps) {
  return (
    <svg width={width} height={height} viewBox="0 0 16 10" fill="none" aria-hidden="true">
      <path d="M15 5H2M6 1L2 5l4 4" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

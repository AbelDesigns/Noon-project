import type { SVGProps } from "react";

export default function Microchip(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <rect
        x="9"
        y="9"
        width="14"
        height="14"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <rect x="13" y="13" width="6" height="6" rx="0.5" stroke="currentColor" strokeWidth="1.1" />
      {[12, 16, 20].map((y) => (
        <g key={`l-${y}`}>
          <path d={`M9 ${y}H6`} stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
          <path d={`M23 ${y}H26`} stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
        </g>
      ))}
      {[12, 16, 20].map((x) => (
        <g key={`v-${x}`}>
          <path d={`M${x} 9V6`} stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
          <path d={`M${x} 23V26`} stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
        </g>
      ))}
    </svg>
  );
}

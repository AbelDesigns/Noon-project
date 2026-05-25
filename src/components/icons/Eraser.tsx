import type { SVGProps } from "react";

// Stylized eraser / sweep icon — represents "Clear process".
export default function Eraser(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="m10.5 3 4.5 4.5-7 7H4l-1.5-3.5L10.5 3Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path d="m7 7.5 5 5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M2 16h14" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

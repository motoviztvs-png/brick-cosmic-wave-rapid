import { cn } from "@/lib/utils";

export function PalaceMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      className={cn("size-8", className)}
      aria-hidden="true"
    >
      <path
        d="M18 4.5 31 16.2V31H5V16.2L18 4.5Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M18 8.2 27.2 16.4V27.4H8.8V16.4L18 8.2Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.1"
        opacity="0.7"
      />
      <circle cx="18" cy="19.5" r="1.6" fill="currentColor" />
    </svg>
  );
}

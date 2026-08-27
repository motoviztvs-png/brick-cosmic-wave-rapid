import type { TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Textarea({
  className,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        "min-h-28 w-full rounded-lg border border-ink/15 bg-ivory px-3 py-3 text-sm text-ink outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-taupe focus-visible:border-champagne-deep focus-visible:ring-2 focus-visible:ring-champagne/40",
        className,
      )}
      {...props}
    />
  );
}

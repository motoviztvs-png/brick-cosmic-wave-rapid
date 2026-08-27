import type { InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "h-11 w-full rounded-md border border-ink/15 bg-ivory px-3 text-sm text-ink shadow-none outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-taupe focus-visible:border-champagne-deep focus-visible:ring-2 focus-visible:ring-champagne/40",
        className,
      )}
      {...props}
    />
  );
}

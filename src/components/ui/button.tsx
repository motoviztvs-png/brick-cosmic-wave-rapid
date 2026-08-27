import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium tracking-wide transition-[color,background-color,border-color,transform,opacity] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne/70 focus-visible:ring-offset-2 focus-visible:ring-offset-ink disabled:pointer-events-none disabled:opacity-50 active:not-disabled:scale-[0.96]",
  {
    variants: {
      variant: {
        primary:
          "bg-champagne text-ink hover:bg-champagne-deep hover:text-ivory",
        ink: "bg-ink text-ivory hover:bg-stone",
        outline:
          "border border-champagne/50 bg-transparent text-ivory hover:border-champagne hover:bg-ivory/10",
        ghost: "text-ivory/80 hover:bg-ivory/10 hover:text-ivory",
        light: "bg-ink text-ivory hover:bg-stone",
        line: "border border-ink/20 bg-transparent text-ink hover:border-ink/50",
      },
      size: {
        default: "h-11 px-5",
        sm: "h-10 px-4 text-xs uppercase tracking-[0.16em]",
        lg: "h-12 px-6",
        icon: "size-11",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  },
);

export function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp className={cn(buttonVariants({ variant, size, className }))} {...props} />
  );
}

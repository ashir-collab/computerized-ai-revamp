"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 disabled:pointer-events-none disabled:opacity-50 overflow-hidden group",
  {
    variants: {
      variant: {
        primary:
          "bg-gradient-to-r from-sky-400 to-accent text-navy shadow-glow hover:shadow-glow-lg hover:scale-[1.03] active:scale-100",
        solid:
          "bg-navy text-white hover:bg-navy-light hover:scale-[1.03] active:scale-100 dark:bg-sky-100 dark:text-navy dark:hover:bg-white",
        glass:
          "glass text-navy hover:bg-white/60 hover:scale-[1.03] active:scale-100 dark:text-sky-100 dark:hover:bg-white/[0.1]",
        ghost: "text-navy hover:bg-white/50 dark:text-sky-100 dark:hover:bg-white/[0.08]",
        outline:
          "border border-navy/20 bg-white/30 text-navy backdrop-blur hover:border-accent/50 hover:bg-white/60 dark:border-white/15 dark:bg-white/[0.06] dark:text-sky-100 dark:hover:bg-white/[0.1]",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-6 text-sm",
        lg: "h-14 px-8 text-base",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  /** Adds an animated shimmer sweep across the button */
  shimmer?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, variant, size, asChild = false, shimmer, children, ...props },
    ref
  ) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      >
        <span className="relative z-10 inline-flex items-center gap-2">
          {children}
        </span>
        {shimmer && (
          <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/60 to-transparent group-hover:animate-shimmer" />
        )}
      </Comp>
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };

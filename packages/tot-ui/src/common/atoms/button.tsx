import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "../../utils";

export interface ButtonProps
  extends
    Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "aria-label" | "color">,
    VariantProps<typeof buttonVariants> {
  /** If true, renders as a child component instead of a button */
  asChild?: boolean;
  /** Accessibility label (required) */
  "aria-label": string;
  /** If true, applies a hover effect change */
  hoverChange?: boolean;
}

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-normal transition-colors focus-visible:outline-none disabled:pointer-events-none [&_svg]:shrink-0 cursor-pointer overflow-hidden",
  {
    variants: {
      variant: {
        default:
          "bg-button-primary text-button-primary-foreground shadow hover:bg-button-primary-hover disabled:bg-gray-300",
        outline:
          "border bg-transparent border-button-outline text-button-outline hover:bg-button-outline hover:text-button-outline-foreground disabled:text-gray-300",
        link: "underline-offset-2 underline w-fit disabled:text-gray-300",
        ghost: "disabled:text-gray-400",
      },
      size: {
        default: "h-8 px-4 py-2 text-sm",
        sm: "h-8 px-4 py-2 text-sm",
        md: "h-[36px] px-4 py-2.5 text-base",
        lg: "h-10 px-6 py-3 text-base",
        xl: "h-12 px-6 py-3 text-base",
        "2xl": "h-[52px] px-8 py-4 text-base",
        "3xl": "h-14 px-8 py-4 text-base",
        icon: "h-9 w-9",
        none: "",
      },
      radius: {
        none: "rounded-none",
        sm: "rounded-sm",
        md: "rounded-md",
        lg: "rounded-lg",
        full: "rounded-full",
      },
    },
    defaultVariants: { variant: "default", size: "default", radius: "sm" },
  },
);

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, radius, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, radius, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";
export { Button, buttonVariants };

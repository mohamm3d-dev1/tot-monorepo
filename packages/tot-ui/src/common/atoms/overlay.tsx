import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../utils";

const overlayVariants = cva(
  "absolute inset-0 z-[-1]",
  {
    variants: {
      variant: {
        primary: "bg-primary",
        secondary: "bg-secondary",
        success: "bg-success",
        danger: "bg-danger",
        info: "bg-info",
        black: "bg-black",
        dark: "bg-dark",
      },
      opacity: {
        10: "opacity-10",
        15: "opacity-15",
        20: "opacity-20",
        25: "opacity-25",
        30: "opacity-30",
        35: "opacity-35",
        40: "opacity-40",
        45: "opacity-45",
        50: "opacity-50",
        55: "opacity-55",
        60: "opacity-60",
        65: "opacity-65",
        70: "opacity-70",
        75: "opacity-75",
        80: "opacity-80",
        85: "opacity-85",
        90: "opacity-90",
        95: "opacity-95",
        100: "opacity-100",
      },
    },
    defaultVariants: {
      opacity: 20,
    },
  }
);

export interface OverlayProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof overlayVariants> { 
      gradient?: string
}

const Overlay = ({ variant,gradient, opacity, className, ...props }: OverlayProps ) => (
  <div
  style={{
    backgroundImage: gradient
  }}
    className={cn(overlayVariants({ variant , opacity }), className)}
    {...props}
  />
);

export { Overlay };
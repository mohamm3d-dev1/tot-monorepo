import { cva, type VariantProps } from "class-variance-authority";
import { toast as sonnerToast, ExternalToast } from "sonner";
import React from "react";
import { CircleAlert, CircleCheck, CircleX, Info, X } from "lucide-react";
import { cn } from "../utils";

const toastVariants = cva("", {
  variants: {
    variant: {
      success:
        "!border-toast-success-border !text-toast-success-text !bg-toast-success-bg",
      error:
        "!border-toast-error-border !text-toast-error-text !bg-toast-error-bg",
      warning:
        "!border-toast-warning-border !text-toast-warning-text !bg-toast-warning-bg",
      info: "!border-toast-info-border !text-toast-info-text !bg-toast-info-bg",
    },
  },
  defaultVariants: {
    variant: "success",
  },
});

interface ToastProps extends ExternalToast, VariantProps<typeof toastVariants> {
  title: string;
  icon?: React.ReactNode;
}

function toast({ title, variant, icon, ...props }: ToastProps) {
  let displayIcon = icon;
  if (!displayIcon) {
    if (variant === "success") {
      displayIcon = React.createElement(CircleCheck, {
        className: "size-6 !fill-toast-success-border !text-toast-white",
      });
    } else if (variant === "error") {
      displayIcon = React.createElement(CircleX, {
        className: "size-6 !fill-toast-error-border !text-toast-white",
      });
    } else if (variant === "info") {
      displayIcon = React.createElement(Info, {
        className: "size-6 !fill-toast-info-border !text-toast-white",
      });
    } else if (variant === "warning") {
      displayIcon = React.createElement(CircleAlert, {
        className: "size-6 !fill-toast-warning-border !text-toast-white",
      });
    }
  }

  const toastId = sonnerToast(
    displayIcon
      ? React.createElement(
          "div",
          {
            className: cn(
              "flex items-center justify-between gap-2 w-full",
              toastVariants({ variant: variant }),
            ),
          },
          React.createElement(
            "div",
            { className: "flex items-center gap-2" },
            displayIcon,
            React.createElement("span", null, title),
          ),
        )
      : title,
    {
      className: toastVariants({ variant: variant }),
      classNames: {
        actionButton:
          "!bg-transparent absolute top-1 rtl:left-1 ltr:right-1 !text-primary/60",
      },
      action: {
        label: React.createElement(X, {
          className: "size-4",
        }),
        onClick: () => sonnerToast.dismiss(toastId),
      },
      ...props,
    },
  );

  return toastId;
}

export const useSonnerToast = () => {
  return {
    toast,
  };
};

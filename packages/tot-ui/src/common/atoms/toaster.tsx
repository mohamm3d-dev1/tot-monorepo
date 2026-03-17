"use client";

import { LucideIcon } from "lucide-react";
import { useToast } from "../../hooks/useToast";
import {
  Toast,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from "../atoms";
import { IconProvider } from "../molecules";

interface IToasterProps {
  successIcon?: string | LucideIcon;
  errorIcon?: string | LucideIcon;
  warningIcon?: string | LucideIcon;
  infoIcon?: string | LucideIcon;
}
export function Toaster(props: IToasterProps) {
  const { toasts } = useToast();
  const { successIcon, errorIcon, warningIcon, infoIcon } = props;
  return (
    <ToastProvider>
      {toasts.map(function ({
        id,
        title,
        description,
        action,
        icon,
        variant,
        ...props
      }) {
        let toastIcon = null;
        switch (variant) {
          case "success":
            toastIcon = successIcon;

            break;
          case "error":
            toastIcon = errorIcon;

            break;
          case "warning":
            toastIcon = warningIcon;

            break;
          case "info":
            toastIcon = infoIcon;
            break;
        }
        return (
          <Toast key={id} variant={variant} {...props} duration={3000}>
            {toastIcon && (
              <IconProvider
                icon={toastIcon}
                width={24}
                height={24}
                className="object-contain"
              />
            )}
            <div className="grid gap-1">
              {title && <ToastTitle>{title}</ToastTitle>}
              {description && (
                <ToastDescription>{description}</ToastDescription>
              )}
            </div>
            {action}
            <ToastClose />
          </Toast>
        );
      })}
      <ToastViewport />
    </ToastProvider>
  );
}

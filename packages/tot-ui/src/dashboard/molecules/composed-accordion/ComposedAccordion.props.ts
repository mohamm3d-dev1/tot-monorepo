import { ReactNode } from "react";

export interface IAccordionProps {
  items: Array<{ title: ReactNode; content: ReactNode }>;
  type?: "single" | "multiple";
  collapsible?: boolean;
  orientation?: "horizontal" | "vertical";
  className?: string;
  spaceBetween?: number;
  option?: number;
}

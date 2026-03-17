"use client";
import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  useSidebar,
} from "../../../common";

export const SidebarAccordion = ({
  accordionTrigger,
  accordionContent,
  value,
  isActive,
  activeAccordion,
  setActiveAccordion,
}: {
  accordionTrigger: React.ReactNode;
  accordionContent: React.ReactNode;
  value: string;
  isActive: boolean;
  activeAccordion: string | null;
  setActiveAccordion: React.Dispatch<React.SetStateAction<string | null>>;
}) => {
  const { open, toggleSidebar } = useSidebar();
  const isOpen = activeAccordion === value;

  const toggleAccordion = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!open) {
      toggleSidebar();
      setActiveAccordion(value);
    } else {
      setActiveAccordion((prev) => (prev === value ? null : value));
    }
  };

  return (
    <Accordion type="single" collapsible value={isOpen ? value : undefined}>
      <AccordionItem
        value={value}
        className="border mt-1 border-transparent data-[active=true]:border-primary-300 rounded-xl"
        data-active={isActive}
      >
        <AccordionTrigger
          onClick={toggleAccordion}
          data-active={isActive}
          className="p-3 group-data-[collapsible=icon]:p-0 cursor-pointer data-[active=true]:text-primary-300 group-data-[collapsible=icon]:[&>svg]:hidden"
        >
          {accordionTrigger}
        </AccordionTrigger>
        {open && isOpen && (
          <AccordionContent className="p-0 pb-2">
            {accordionContent}
          </AccordionContent>
        )}
      </AccordionItem>
    </Accordion>
  );
};

"use client";
import React, { Suspense, useState } from "react";
import { useSession } from "next-auth/react";
import { SidebarMenuButton, Svg } from "../../../common";
import { cn } from "../../../utils";
import { Link, usePathname } from "../../../i18n/navigation";
import { useTranslate } from "../../../hooks";
import { SidebarSkeleton } from "./SidebarSkeleton";
import { AccordionSidebarItem } from "./AccordionSidebarItem";

export const AppLinks = ({ groups }: { groups: Array<any> }) => {
  const path = usePathname();
  const [open] = useState<boolean>(true);
  const t = useTranslate("Menu");
  const { data: session } = useSession() as any;

  const [activeAccordion, setActiveAccordion] = useState<string | null>(null);

  const menuItems = (
    data: any,
    activeAccordion: string | null,
    setActiveAccordion: React.Dispatch<React.SetStateAction<string | null>>
  ) => {
    return data
      .filter((group: any) => {
        if (!group.allowedRoles || group.allowedRoles.length === 0) return true;
        return session?.role?.some((role: string) =>
          group.allowedRoles.includes(role)
        );
      })
      .map((group: any, index: number) => {
        const isMatch = new RegExp(group.matcher || "", "i").test(path);
        return (
          <React.Fragment key={`parent-${index}`}>
            {group.children && group.children.length > 0 ? (
              <AccordionSidebarItem
                item={group}
                open={open}
                session={session}
                menuItems={menuItems}
                path={path}
                activeAccordion={activeAccordion}
                setActiveAccordion={setActiveAccordion}
              />
            ) : (
              <SidebarMenuButton asChild isActive={isMatch}>
                <Link
                  href={group.link}
                  title={group.title}
                  className={cn(
                    "p-3 h-11 group border border-transparent data-[active=true]:border-primary-300 text-black data-[active=true]:text-primary-300 rounded-xl text-md flex items-center group-data-[collapsible=icon]:!size-10 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:!p-0 mb-1"
                  )}
                >
                  {group.icon && (
                    <Svg removeStroke svg={group.icon} width={24} height={24} />
                  )}
                  {open && <span>{t(group.title)}</span>}
                </Link>
              </SidebarMenuButton>
            )}
          </React.Fragment>
        );
      });
  };

  return (
    <div className="no-scrollbar overflow-auto pt-3">
      <Suspense fallback={<SidebarSkeleton count={10} />}>
        {menuItems(groups, activeAccordion, setActiveAccordion)}
      </Suspense>
    </div>
  );
};

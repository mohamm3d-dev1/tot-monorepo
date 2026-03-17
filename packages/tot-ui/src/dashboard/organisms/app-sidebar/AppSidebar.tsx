"use client";
import React, { Suspense, useState } from "react";
import { useLocale } from "next-intl";
import { useSession } from "next-auth/react";
import {
  Sidebar,
  SidebarFooter,
  SidebarHeader,
  SidebarMenuButton,
  SidebarTrigger,
  useSidebar,
  IconProvider,
  SidebarContent,
  Svg,
} from "../../../common";
import { cn } from "../../../utils";
import { Link, usePathname } from "../../../i18n/navigation";
import { useTranslate } from "../../../hooks";
import { SidebarSkeleton } from "./SidebarSkeleton";
import { AccordionSidebarItem } from "./AccordionSidebarItem";

interface ISidebarProps {
  groups: Array<any>;
  headerLogo?: string;
  footer?: { className?: string; children: React.ReactNode };
}

export const AppSidebar = (props: ISidebarProps) => {
  const { groups, headerLogo, footer } = props;
  const locale = useLocale();
  const path = usePathname();
  const { open, toggleSidebar } = useSidebar();
  const t = useTranslate("Menu");
  const { data: session } = useSession() as any;

  const [activeAccordion, setActiveAccordion] = useState<string | null>(null);

  const menuItems = (
    data: any,
    activeAccordion: string | null,
    setActiveAccordion: React.Dispatch<React.SetStateAction<string | null>>
  ) => {
    return data.map((group: any, index: number) => {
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
                  "p-3 mt-1 text-sm font-medium h-12 w-full flex items-center gap-3 text-dark group-data-[collapsible=icon]:!h-12 group-data-[collapsible=icon]:!w-full group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:!p-3",
                  isMatch &&
                    "text-primary-300 border border-primary-300 rounded-xl"
                )}
              >
                {group.icon && (
                  <Svg
                    className="shrink-0"
                    svg={isMatch ? group.activeIcon : group.icon}
                    width={24}
                    height={24}
                  />
                )}
                {open && <span className="truncate">{t(group.title)}</span>}
              </Link>
            </SidebarMenuButton>
          )}
        </React.Fragment>
      );
    });
  };

  return (
    <Sidebar
      variant="sidebar"
      className={`sticky top-0 left-0 h-screen z-50 !border-e border-[#D6D6D7] border-l-0 border-y-0 !bg-white`}
      collapsible="icon"
      side={locale === "ar" ? "right" : "left"}
    >
      <SidebarContent className="max-h-screen relative overflow-hidden overflow-y-auto !border-none">
        {headerLogo && (
          <SidebarHeader className="border-b border-gray-300 h-12 min-h-12 px-4 flex justify-center">
            <IconProvider
              icon={headerLogo}
              width={open ? 225 : 57}
              height={32}
            />
          </SidebarHeader>
        )}

        <div className="no-scrollbar overflow-auto py-3 p-4">
          <Suspense fallback={<SidebarSkeleton count={10} />}>
            {menuItems(groups, activeAccordion, setActiveAccordion)}
          </Suspense>
        </div>

        <SidebarFooter
          className={`sticky w-full p-4 bottom-0 flex flex-col ${!open && "items-center"} gap-0 bg-white border-t border-[#D6D6D7]`}
        >
          <Link
            href={"/settings"}
            className={`border flex gap-2 border-[#D6D6D7] p-3 mb-4 rounded-lg ${open ? "w-full" : "w-fit"}`}
          >
            <Svg
              className="text-primary"
              svg={"/images/menu-icons/settings.svg"}
              width={24}
              height={24}
            />
            {open && <span>{t("Settings")}</span>}
          </Link>
          {open ? (
            <div className="pt-4 text-sm border-t border-[#D6D6D7]">
              Copyright © 2024{" "}
              <a
                target="_blank"
                href="https://www.totplatform.com/"
                className="text-primary underline"
              >
                TOT
              </a>{" "}
              Company
            </div>
          ) : (
            <a
              target="_blank"
              href="https://www.totplatform.com/"
              className="pt-4 text-sm border-t w-fit text-primary underline border-[#D6D6D7]"
            >
              TOT
            </a>
          )}
        </SidebarFooter>
      </SidebarContent>

      <SidebarTrigger
        className={cn(
          "absolute !text-gray-600 hidden md:flex border-gray-300 top-9 -end-3 z-[1000] bg-white hover:!bg-white",
          !open && "-rotate-180"
        )}
        aria-label="Toggle Sidebar"
      />
    </Sidebar>
  );
};

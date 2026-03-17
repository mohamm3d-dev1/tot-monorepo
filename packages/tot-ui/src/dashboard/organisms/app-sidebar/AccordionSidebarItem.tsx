"use client";
import { useState } from "react";
import { cn } from "../../../utils";
import { useTranslate } from "../../../hooks";
import { SidebarMenuButton, Svg } from "../../../common";
import { SidebarAccordion } from "./SidebarAccordion";
import { Link } from "../../../i18n/navigation";

export const AccordionSidebarItem = ({
  item,
  open,
  session,
  menuItems,
  path,
  activeAccordion,
  setActiveAccordion,
  className,
  level = 0,
}: {
  item: any;
  open: boolean;
  session: any;
  menuItems: any;
  path: string;
  activeAccordion: string | null;
  setActiveAccordion: React.Dispatch<React.SetStateAction<string | null>>;
  className?: string;
  level?: number;
}) => {
  const t = useTranslate("Menu");
  const isActive = new RegExp(item.matcher || "", "i").test(path);

  const [nestedActiveAccordion, setNestedActiveAccordion] = useState<
    string | null
  >(null);

  const currentActiveAccordion =
    level === 0 ? activeAccordion : nestedActiveAccordion;
  const currentSetActiveAccordion =
    level === 0 ? setActiveAccordion : setNestedActiveAccordion;

  return (
    <SidebarAccordion
      isActive={isActive}
      value={item.title}
      activeAccordion={currentActiveAccordion}
      setActiveAccordion={currentSetActiveAccordion}
      accordionContent={
        <div
          className={cn(
            "items-center group-data-[collapsible=icon]:flex group-data-[collapsible=icon]:flex-col px-2",
            className
          )}
        >
          {item.children
            .filter((child: any) =>
              session?.role.some((role: string) =>
                child.allowedRoles.includes(role)
              )
            )
            .map((sub: any) => {
              const isSubActive = new RegExp(sub.matcher || "", "i").test(path);
              return !sub.children || sub.children.length === 0 ? (
                <SidebarMenuButton
                  asChild
                  isActive={isSubActive}
                  key={sub.title}
                >
                  <Link
                    href={sub.link}
                    title={sub.title}
                    className={cn(
                      "p-3 group data-[active=true]:bg-primary-200 text-black data-[active=true]:text-primary-300 text-md fw-bold mt-1 flex items-center text-dark group-data-[collapsible=icon]:!size-10 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:!p-0"
                    )}
                  >
                    {open && <span className="truncate">{t(sub.title)}</span>}
                  </Link>
                </SidebarMenuButton>
              ) : (
                <AccordionSidebarItem
                  key={sub.title}
                  item={sub}
                  open={open}
                  session={session}
                  menuItems={menuItems}
                  path={path}
                  activeAccordion={nestedActiveAccordion}
                  setActiveAccordion={setNestedActiveAccordion}
                  className="group-data-[collapsible=icon]:!px-0"
                  level={level + 1}
                />
              );
            })}
        </div>
      }
      accordionTrigger={
        <div
          className={cn(
            "text-md fw-bold flex items-center gap-3 text-dark min-w-0 flex-1 group-data-[collapsible=icon]:!size-10 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:!p-0"
          )}
          data-active={isActive}
        >
          {item.icon && (
            <Svg
              className="shrink-0"
              svg={isActive ? item.activeIcon : item.icon}
              width={24}
              height={24}
            />
          )}
          {open && <span className="truncate max-w-40">{t(item.title)}</span>}
        </div>
      }
    />
  );
};

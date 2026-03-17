"use client";
import { ProfileDropdown } from "./ProfileDropdown";
import { ActionDropdown } from "../../molecules";
import { useTranslate, useRouteFav, useMediaQuery } from "../../../hooks";
import { Button, IconProvider, useSidebar } from "../../../common";
import { ThemeToggle } from "./ThemeToggle";
import { LanguagesDropDown } from "./LanguagesDropDown";
import { Link } from "../../../i18n/navigation";
import { QuickActions } from "./quick-actions";
import { Menu } from "lucide-react";
export const Header = ({
  searchParams,
  languages,
}: {
  languages: Array<{
    name: string;
    image?: string;
    code: string;
  }>;
  searchParams?: any;
}) => {
  const t = useTranslate("header");

  const {
    routesFav,
    addRouteToFavWithPath,
    removeRouteFromFav,
    clearFav,
    isRouteFav,
  } = useRouteFav();

  const { openMobile, setOpenMobile } = useSidebar();
  const isTablet = useMediaQuery("(max-width: 768px)");

  return (
    <header className="sticky top-0 px-6 py-2 bg-white z-40 shadow">
      <div className="flex items-center justify-between">
        <Menu
          onClick={() => setOpenMobile(!openMobile)}
          className={`size-8 text-primary ${isTablet ? "flex" : "hidden"} cursor-pointer`}
        />
        <ProfileDropdown className={`${isTablet ? "hidden" : "flex"}`} />
        <div className="flex items-center gap-2">
          <div className="hidden lg:flex">
            <ThemeToggle />
          </div>

          <QuickActions
            onAddRouteToFav={addRouteToFavWithPath}
            items={routesFav}
            handleDelete={removeRouteFromFav}
            handleClearAll={clearFav}
            isRouteFav={isRouteFav}
            searchParams={searchParams}
          />

          {/* <AppDialog /> */}

          <div className="hidden lg:flex gap-2">
            <ActionDropdown>
              <IconProvider removeStroke icon="/images/svgs/calendar.svg" />
              <span className="hidden lg:block">{t("lastWeek")}</span>
            </ActionDropdown>
          </div>

          <Button
            asChild
            aria-label="App Dialog Trigger"
            variant="ghost"
            className="hidden lg:flex p-0 hover:bg-gray-200"
          >
            <Link href="/history">
              <IconProvider removeStroke icon="/images/svgs/history.svg" />
            </Link>
          </Button>
          <Button
            aria-label="App Dialog Trigger"
            variant="ghost"
            className="relative p-0 hover:bg-gray-200"
          >
            <span className="absolute top-[1px] end-[0.7px] bg-danger-200 text-white size-[14px] flex justify-center items-center rounded-full text-xs">
              1
            </span>
            <IconProvider removeStroke icon="/images/svgs/notification.svg" />
          </Button>

          <ProfileDropdown className={`${isTablet ? "flex" : "hidden"}`} />

          <LanguagesDropDown
            languages={languages}
            searchParams={searchParams}
          />
        </div>
      </div>
    </header>
  );
};

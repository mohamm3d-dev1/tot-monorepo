import React from "react";
import { IconProvider } from "../../../../common";
import { useTranslate } from "../../../../hooks";
import QuickActionItem from "./QuickActionItem";
import { ActionDropdown } from "../../../molecules";
import { usePathname } from "../../../../i18n/navigation";
import { PointerOff } from "lucide-react";

export const QuickActions = ({
  onAddRouteToFav,
  items,
  handleDelete,
  handleClearAll,
  isRouteFav,
  searchParams,
}: {
  items: any[];
  onAddRouteToFav: any;
  handleDelete: any;
  handleClearAll: any;
  isRouteFav: any;
  searchParams: any;
}) => {
  const t = useTranslate("header");
  const pathName = usePathname();

  const menuContent = (
    <div className="max-w-[300px] lg:max-w-[400px] bg-white rounded-xl shadow-lg">
      <div className="flex items-center justify-between p-6 border-b border-gray-400 gap-4">
        <div className="font-medium text-md flex items-center gap-2">
          <p>{t("quickActions")}</p>
          <p className="bg-[#B12F30] text-white rounded-full size-4 flex items-center justify-center text-sm">
            {items.length}
          </p>
        </div>
        <button
          onClick={handleClearAll}
          className="text-[#B12F30] bg-none border-none underline text-base cursor-pointer"
          type="button"
        >
          {t("clearAll")}
        </button>
      </div>
      <div className="max-h-[400px] overflow-y-auto">
        {items.length === 0 ? (
          <div className="text-[#8a99a8] text-center py-10">
            {t("noQuickActions")}
          </div>
        ) : (
          items.map((item) => (
            <QuickActionItem
              path={item.path}
              key={item.id}
              title={item.title}
              timestamp={item.timestamp}
              onDelete={() => handleDelete(item)}
            />
          ))
        )}
      </div>
    </div>
  );
  const route = searchParams ? `${pathName}?${searchParams}` : pathName;
  return (
    <ActionDropdown
      triggerVariant="default"
      menuContent={menuContent}
      onClick={() =>
        isRouteFav({ path: route })
          ? handleDelete({ path: route })
          : onAddRouteToFav(route)
      }
    >
      <IconProvider
        removeStroke
        icon={
          isRouteFav({ path: route }) ? PointerOff : "/images/svgs/pick.svg"
        }
        className="w-5 h-5"
      />
      <span className="hidden md:block">{t("quickActions")}</span>
    </ActionDropdown>
  );
};

"use client";

import { Link, usePathname } from "../../../i18n/navigation";
import { signOut, useSession } from "next-auth/react";

import { ChevronDown } from "lucide-react";
import { useTranslate } from "../../../hooks";
import {
  Button,
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "../../../common";

export const ProfileDropdown = ({ className }: { className?: string }) => {
  const t = useTranslate("header");
  const { data: session } = useSession() as any;
  const pathName = usePathname();
  const handleSignOut = () => {
    signOut({
      callbackUrl: `/auth/login?callbackUrl=${pathName ?? "/"}`,
    });
  };
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button
          aria-label="Open user menu"
          variant="ghost"
          className={`hover:!bg-transparent flex items-center gap-2 px-0 py-2 rounded-lg ${className}`}
        >
          <div className="w-8 h-8 rounded-sm bg-gray-800 text-[white] flex justify-center items-center capitalize">
            {session?.name?.slice(0, 1)}
          </div>
          <div className="text-left hidden lg:block">
            <p className="text-sm font-medium text-black">
              {session?.name.split("@")?.at(0)}
            </p>
            <p className="text-sm text-gray-600">{session?.name}</p>
          </div>
          <ChevronDown className="w-4 h-4 text-black hidden lg:block" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-48 text-black shadow-md rounded-md p-2">
        <DropdownMenuItem className="cursor-pointer">
          <Link href={"profile"} className="dropdown-item">
            {t("profile")}
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem
          className="cursor-pointer"
          onClick={(e) => {
            e.preventDefault();
            handleSignOut();
          }}
        >
          {t("logout")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

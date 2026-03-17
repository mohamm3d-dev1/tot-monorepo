"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "../../../i18n/navigation";

import { ChevronDown } from "lucide-react";
import {
  Button,
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  IconProvider,
} from "../../../common";
import { Utils } from "@tot/core";

export const LanguagesDropDown = ({
  languages,
  searchParams,
}: {
  languages: Array<{ name: string; image?: string; code: string }>;
  searchParams?: any;
}) => {
  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale();
  const query = searchParams
    ? typeof searchParams === "string"
      ? searchParams
      : searchParams instanceof URLSearchParams
        ? Object.fromEntries(searchParams.entries())
        : searchParams
    : {};

  const url = `${pathname}${query ? Utils.generateQueryString(query) : ""}`;

  const changeLanguageAction = (selectedLangCode: string) => {
    router.push(url, { locale: selectedLangCode });
  };

  const selectedLang = languages.find((lang) => lang.code === locale);
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button
          aria-label="Open languages menu"
          variant="ghost"
          className="hover:!bg-transparent items-center gap-2 px-0 py-2 rounded-lg"
        >
          {selectedLang?.image && (
            <IconProvider
              removeStroke
              className="rounded-4xl"
              icon={selectedLang.image}
            />
          )}
          <ChevronDown className="w-4 h-4 text-black" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="text-black shadow-md rounded-md p-2">
        {languages.map((lang) => (
          <DropdownMenuItem
            key={lang.code}
            className={`cursor-pointer flex items-center gap-2 ${lang.code === locale ? "bg-primary-200" : ""}`}
            onClick={() => changeLanguageAction(lang.code)}
          >
            {lang.image && <IconProvider removeStroke icon={lang.image} />}
            {lang.name}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

"use client";

import { usePathname, useRouter } from "../../i18n/navigation";
import { useLocale } from "next-intl";
import { useTranslate } from "../../hooks";

export const LanguageSwitch = () => {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslate();

  const changeLanguageAction = () => {
    if (locale === "en") {
      router.push(`/ar/${pathname}`);
    } else {
      router.push(`/en/${pathname}`);
    }
  };

  return (
    <div
      className="absolute top-4 right-4 rtl:right-auto rtl:left-4 cursor-pointer z-[100]"
      onClick={() => changeLanguageAction()}
    >
      {t("LANGUAGE_SWITCH")}
    </div>
  );
};

"use client";
import { useMemo } from "react";
import { DTO } from "@tot/core";

import { DPArrayFieldMultiLanguage } from "./DPArrayFieldMultiLanguage";
import { DPFieldPropType } from "../DPFieldPropType";
import { Utils } from "../../../../../../utils";
import { DPArrayField } from "./DPArrayField";

interface IConditionProps extends DPFieldPropType {
  locale: string;
}

export const DPArrayFieldWrapper = (props: IConditionProps) => {
  const { dp, parentPropPath, index, locale } = props;
  const isMultiLanguage = useMemo(
    () =>
      (Utils.isIDynamicPropertyDTO(dp) && dp.isMultilingual) ||
      (Utils.isICatalogDynamicPropertyDTO(dp) && dp.multilanguage),
    [dp]
  );
  return isMultiLanguage ? (
    <DPArrayFieldMultiLanguage
      dp={dp}
      parentPropPath={parentPropPath}
      index={index}
      locale={locale}
    />
  ) : (
    <DPArrayField
      dp={dp}
      parentPropPath={parentPropPath}
      index={index}
      locale={locale}
    />
  );
};

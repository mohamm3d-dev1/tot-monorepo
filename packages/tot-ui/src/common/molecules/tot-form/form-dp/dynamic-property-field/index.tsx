"use client";

import React from "react";

import { DTO } from "@tot/core";

import { Utils } from "../../../../../utils";
import { DPImagesField } from "./DPImagesField";
import { DynamicPropertyTypes } from "../DPHelpers";
import { DPFieldPropType } from "./DPFieldPropType";
import { DPArrayFieldWrapper } from "./dp-array-field";
import { DPMultiValueWrapper } from "./dp-multi-values";
import { DPDictionaryField } from "./DPDictionaryField";

interface IConditionProps extends DPFieldPropType {
  locale: string;
  formType?: keyof typeof DynamicPropertyTypes;
  supportedLanguages: DTO.ILanguageDTO[] | undefined;
}

export const DynamicPropertyField = ({
  dp,
  parentPropPath,
  index,
  locale,
  formType,
  supportedLanguages,
}: IConditionProps) => {
  const isDictionary =
    (Utils.isIDynamicPropertyDTO(dp) && dp.isDictionary) ||
    (Utils.isICatalogDynamicPropertyDTO(dp) && dp.dictionary);

  const isMultiValue =
    (Utils.isIDynamicPropertyDTO(dp) && dp.isArray) ||
    (Utils.isICatalogDynamicPropertyDTO(dp) && dp.multivalue);
  const isMultiImages = dp.valueType?.toString() === "Images";
  return (
    <React.Fragment>
      {isMultiImages && (
        <DPImagesField
          dp={dp}
          parentPropPath={parentPropPath}
          index={index}
          locale={locale}
        />
      )}
      {!isDictionary && !isMultiValue && (
        <DPArrayFieldWrapper
          dp={dp}
          parentPropPath={parentPropPath}
          index={index}
          locale={locale}
        />
      )}
      {isDictionary && formType && (
        <DPDictionaryField
          dp={dp}
          name={`${parentPropPath}.values`}
          locale={locale}
          formType={formType}
        />
      )}
      {isMultiValue && !isDictionary && (
        <DPMultiValueWrapper
          dp={dp}
          parentPropPath={parentPropPath}
          index={index}
          locale={locale}
          supportedLanguages={supportedLanguages}
        />
      )}
    </React.Fragment>
  );
};

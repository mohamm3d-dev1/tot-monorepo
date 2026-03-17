"use client";

import React from "react";
import { DTO } from "@tot/core";
import { getIn, useFormikContext } from "formik";

import { TabsComponent } from "../../../../../../dashboard/molecules";
import { FormCreatableSelect } from "../../../form-creatable-select";
import { DPFieldPropType } from "../DPFieldPropType";
import { Utils } from "../../../../../../utils";
import { DPHelpers } from "../../DPHelpers";

interface IConditionProps extends DPFieldPropType {
  locale: string;
  supportedLanguages: DTO.ILanguageDTO[] | undefined;
}

export const DPMultiValueMultiLangField = ({
  dp,
  parentPropPath,
  locale,
  supportedLanguages,
}: IConditionProps) => {
  const { values, errors, touched } = useFormikContext<any>();
  const fieldName = `${parentPropPath}.values`;
  const isDPStoreType = Utils.isIDynamicPropertyDTO(dp)
    ? "locale"
    : "languageCode";

  const tabs =
    (supportedLanguages ?? []).map((lang) => {
      const langKey = lang.languageCode;

      const options = (getIn(values, fieldName) ?? [])
        .filter((v: any) => (v.languageCode || v.locale) === langKey)
        .map((v: any) => ({
          label: v.value ?? "",
          value: {
            value: v.value ?? "",
            [isDPStoreType]: v.languageCode ?? v.locale ?? "",
          },
        }));

      const hasError =
        errors[fieldName] && getIn(touched, fieldName) ? true : undefined;

      return {
        trigger: langKey,
        content: (
          <FormCreatableSelect
            name={fieldName}
            id={`${fieldName}-${langKey}`}
            className="mx-1 text-secondary border-0"
            placeholder="..."
            options={options}
            onCreateOption={(option: any) => {
              return {
                label: option.label,
                value: {
                  value: option.value,
                  [isDPStoreType]: langKey,
                },
              };
            }}
            isLoading={!options}
            invalid={hasError}
            isMulti={true}
          />
        ),
      };
    }) ?? [];

  return (
    <React.Fragment>
      <h5 className="text-sm font-bold mb-2">
        {DPHelpers.getDPLabel(dp, locale)}
      </h5>
      <TabsComponent tabs={tabs} />
    </React.Fragment>
  );
};

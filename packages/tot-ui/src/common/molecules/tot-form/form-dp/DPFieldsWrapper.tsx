"use client";
import { ArrayHelpers, FieldArray, useFormikContext } from "formik";
import React, { useEffect, useLayoutEffect, useState } from "react";
import _ from "lodash";

import { DTO } from "@tot/core";

import { DPHelpers, DynamicPropertyTypes, TriggerValues } from "./DPHelpers";
import { handleLanguageFetching, handleDPFetching } from "./FetchingHandler";
import { DynamicPropertyField } from "./dynamic-property-field";
import { DPSetting } from "./types";

interface IProps {
  properties:
    | Array<DTO.ICatalogDynamicPropertyDTO>
    | Array<DTO.IDynamicPropertyDTO>;
  dynamicPropertiesPropName: string;
  formType?: keyof typeof DynamicPropertyTypes;
  triggerValues: TriggerValues["triggerValues"];
  setUpdatedProperties: React.Dispatch<React.SetStateAction<any[]>>;
  locale: string;
  isLoading?: boolean;
  dPSetting?: DPSetting;
}

export const DPFieldsWrapper = ({
  properties,
  formType,
  triggerValues,
  setUpdatedProperties,
  locale,
  isLoading,
  dPSetting,
}: IProps) => {
  const { values, getFieldProps, setFieldValue } = useFormikContext<any>();
  const [languages, setLanguages] = useState<DTO.ILanguageDTO[] | undefined>(
    []
  );
  const keyValuesWithOnlyKey = DPHelpers.getKeyValuesWithOnlyKey(
    triggerValues ?? {}
  );
  const formReloadDependencies = keyValuesWithOnlyKey?.map(
    (trigger) => values[trigger]
  );
  const languageSource = dPSetting?.languageSource ?? "platform";
  const dynamicPropertiesPropName = dPSetting?.dynamicPropertiesPropName;
  useLayoutEffect(() => {
    handleLanguageFetching({
      values,
      triggerValues,
      setLanguages,
      lang: languageSource,
    });
  }, [languageSource]);

  useEffect(() => {
    if (!dPSetting || !languages) return;

    if (dPSetting?.dpType) {
      handleDPFetching({
        values,
        triggerValues,
        properties,
        languages,
        dPSetting,
        setUpdatedProperties,
        setFieldValue,
      });
    } else if (dPSetting?.handleCustomForm) {
      dPSetting?.handleCustomForm({
        values,
        triggerValues,
        properties,
        languages,
        dPSetting,
        setUpdatedProperties,
        setFieldValue,
      });
    }
  }, [languages, dPSetting, ...formReloadDependencies]);
  return isLoading && dynamicPropertiesPropName ? (
    getFieldProps(dynamicPropertiesPropName).value && (
      <FieldArray
        name={dynamicPropertiesPropName}
        render={(arrayHelpers: ArrayHelpers) =>
          getFieldProps(dynamicPropertiesPropName).value?.map(
            (dp: any, index: number) => {
              return (
                <DynamicPropertyField
                  key={dp.id}
                  index={index}
                  parentPropPath={`${dynamicPropertiesPropName}.${index}`}
                  dp={dp}
                  locale={locale}
                  formType={formType}
                  supportedLanguages={languages}
                />
              );
            }
          )
        }
      />
    )
  ) : (
    <></>
  );
};

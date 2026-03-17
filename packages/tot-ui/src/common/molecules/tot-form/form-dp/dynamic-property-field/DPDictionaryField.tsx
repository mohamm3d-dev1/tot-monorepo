"use client";
import { ErrorMessage } from "formik";

import { Utils } from "../../../../../utils";

import { LookupComponent } from "../../lookups";
import { Label } from "../../../../../common/atoms";
import { DPHelpers, DynamicPropertyTypes } from "../DPHelpers";

interface Props {
  name: string;
  dp: any;
  locale: string;
  formType: keyof typeof DynamicPropertyTypes;
}
export const DPDictionaryField = ({ name, dp, locale, formType }: Props) => {
  const isMultiValue =
    (Utils.isIDynamicPropertyDTO(dp) && dp.isDictionary) ||
    (Utils.isICatalogDynamicPropertyDTO(dp) && dp.multivalue);

  const type = formType === "catalog" ? "CatalogDictionary" : "StoreDictionary";
  return (
    <div>
      <Label htmlFor={name}>{DPHelpers.getDPLabel(dp, locale)}</Label>
      {LookupComponent(DPHelpers.getFieldType(type), {
        id: name,
        name,
        keyValues: formType === "catalog" ? ["value", "valueId"] : ["value"],
        className: "mx-1 text-secondary border-0",
        isMulti: isMultiValue,
        propertyId: dp.id,
        objectType: DPHelpers.getDynamicPropertyObjectType(formType),
        isValueAlwaysArray: true,
      })}
      <ErrorMessage name={name} className="text-danger" component="small" />
    </div>
  );
};

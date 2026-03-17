"use client";
import { ErrorMessage, getIn, useFormikContext } from "formik";

import { DPHelpers } from "../DPHelpers";
import { DPFormFile } from "./dp-form-file";
import { Label } from "../../../../../common";
import { DPFieldPropType } from "./DPFieldPropType";

interface IConditionProps extends DPFieldPropType {
  locale: string;
}

export const DPImagesField = ({
  dp,
  parentPropPath,
  locale,
}: IConditionProps) => {
  const { values, handleBlur, touched, errors, setFieldValue } =
    useFormikContext<any>();

  const label = DPHelpers.getDPLabel(dp, locale);
  const fieldName = `${parentPropPath}.values`;
  const hasError =
    getIn(errors, fieldName) && getIn(touched, fieldName) ? true : undefined;
  const handleChange = (value: Array<File>) => {
    const refinedValues = {
      ...dp,
      values: value.map((v) => ({
        value: v,
        propertyId: dp.id,
        propertyName: dp.name,
      })),
    };
    setFieldValue(fieldName, refinedValues.values);
  };
  return (
    <div>
      <Label htmlFor={fieldName}>{label}</Label>
      <DPFormFile
        className="form-control"
        id={fieldName}
        name={fieldName}
        onChange={handleChange}
        onBlur={handleBlur}
        multiple={true}
        value={getIn(values, fieldName)}
        invalid={hasError}
        type={"file"}
      />
      <ErrorMessage
        name={fieldName}
        className="text-danger"
        component="small"
      />
    </div>
  );
};

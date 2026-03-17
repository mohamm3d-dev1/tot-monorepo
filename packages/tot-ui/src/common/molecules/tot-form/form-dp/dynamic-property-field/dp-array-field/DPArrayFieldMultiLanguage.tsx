"use client";
import React from "react";
import { getIn, useFormikContext } from "formik";

import { TabsComponent } from "../../../../../../dashboard/molecules";
import { DPFieldPropType } from "../DPFieldPropType";
import { FormField } from "../../../form-field";
import { DPHelpers } from "../../DPHelpers";

interface IConditionProps extends DPFieldPropType {
  locale: string;
}

export const DPArrayFieldMultiLanguage = (props: IConditionProps) => {
  const { dp, parentPropPath, index, locale } = props;
  const { values, handleChange, handleBlur, touched, errors } =
    useFormikContext<any>();

  const tabInputs = dp.values?.map((value: any, index: number) => {
    const fieldName = `${parentPropPath}.values.${index}.value`;
    const hasError =
      getIn(errors, fieldName) && getIn(touched, fieldName) ? true : undefined;

    return {
      trigger: value.languageCode || value.locale,
      content: (
        <FormField
          className="form-control"
          id={fieldName}
          name={fieldName}
          onChange={handleChange}
          onBlur={handleBlur}
          options={{
            enableTime: true,
            altInput: true,
            altFormat: "F j, Y H:i",
          }}
          value={getIn(values, fieldName)}
          invalid={hasError}
          type={DPHelpers.getFieldType(dp.valueType)}
        />
      ),
    };
  });

  return (
    <React.Fragment>
      <h5 className="text-sm font-bold mb-2">
        {DPHelpers.getDPLabel(dp, locale)}
      </h5>
      <TabsComponent tabs={tabInputs} />
    </React.Fragment>
  );
};

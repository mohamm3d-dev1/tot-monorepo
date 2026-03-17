'use client';
import React from 'react';
import { FieldArray, getIn, useFormikContext } from 'formik';

import { Label } from '../../../../../../common/atoms';
import { DPFieldPropType } from '../DPFieldPropType';
import { FormField } from '../../../form-field';
import { DPHelpers } from '../../DPHelpers';

interface IConditionProps extends DPFieldPropType {
  locale: string;
}

export const DPArrayField = ({ dp, parentPropPath, locale }: IConditionProps) => {
  const { values, handleChange, handleBlur, touched, errors } = useFormikContext<any>();

  return (
    <FieldArray
      name={`${parentPropPath}.values`}
      render={arrayHelpers =>
        dp.values?.map((value: any, index: number) => {
          const fieldName = `${parentPropPath}.values.${index}.value`;
          const label = DPHelpers.getDPLabel(dp, locale);
          const hasError = getIn(errors, fieldName) && getIn(touched, fieldName) ? true : undefined;

          return (
            <div key={index}>
              <Label htmlFor={fieldName}>{label}</Label>
              <FormField
                className="form-control"
                id={fieldName}
                name={fieldName}
                onChange={handleChange}
                onBlur={handleBlur}
                options={{
                  enableTime: true,
                  altInput: true,
                  altFormat: 'F j, Y H:i',
                }}
                value={getIn(values, fieldName)}
                invalid={hasError}
                type={DPHelpers.getFieldType(dp.valueType)}
              />
              {hasError ? <div className="text-danger-200">{getIn(errors, fieldName) as React.ReactNode}</div> : null}
            </div>
          );
        })
      }
    />
  );
};

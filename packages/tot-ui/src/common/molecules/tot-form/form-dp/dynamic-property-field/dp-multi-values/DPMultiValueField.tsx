'use client';
import React from 'react';
import { ErrorMessage, getIn, useFormikContext } from 'formik';

import { FormCreatableSelect } from '../../../form-creatable-select';
import { DPFieldPropType } from '../DPFieldPropType';
import { DPHelpers } from '../../DPHelpers';
import { Label } from '../../../../../../common/atoms';

interface IConditionProps extends DPFieldPropType {
  locale: string;
}

export const DPMultiValueField = ({ dp, parentPropPath, index, locale }: IConditionProps) => {
  const { values, errors, touched } = useFormikContext<any>();

  const fieldName = `${parentPropPath}.values`;
  const label = DPHelpers.getDPLabel(dp, locale);
  const hasError = getIn(errors, fieldName) && getIn(touched, fieldName) ? true : undefined;

  return (
    <div>
      <Label htmlFor={fieldName}>{label}</Label>
      <FormCreatableSelect
        id={fieldName}
        name={fieldName}
        returnValueAsAnObject="value"
        className="mx-1 text-secondary border-0"
        placeholder="..."
        options={(getIn(values, fieldName) ?? []).map((v: any) => ({
          label: v.value ?? '',
          value: { value: v.value ?? '' },
        }))}
        invalid={hasError}
        isMulti={true}
        isValueNullable={true}
      />
      <ErrorMessage name={fieldName} className="text-danger" component="small" />
    </div>
  );
};

'use client';

import { useField } from 'formik';
import { ColorPicker } from '../../atoms';

export const ColorPickerField = ({ name }: { name: string }) => {
  const [field, meta, helpers] = useField(name);

  return <ColorPicker name={name} color={field.value} onChange={val => helpers.setValue(val)} />;
};

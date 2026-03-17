"use client";
import { useField } from "formik";
import { Checkbox } from "../../../common";

interface CheckboxFieldProps {
  name: string;
  className?: string;
  disabled?: boolean;
}

export const CheckboxField = ({
  name,
  className,
  disabled = false,
}: CheckboxFieldProps) => {
  const [field, meta, helpers] = useField({ name });

  return (
    <Checkbox
      checked={field.value}
      onCheckedChange={(checked) => {
        helpers.setValue(checked);
      }}
      className={className}
      name={field.name}
      onBlur={field.onBlur}
      disabled={disabled}
      aria-readonly={disabled}
    />
  );
};

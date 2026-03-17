"use client";

import { useField } from "formik";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import { cn } from "../../utils";
interface PhoneInputFieldProps {
  label: string;
  name: string;
  id?: string;
  placeholder?: string;
  defaultCountry?: string;
  className?: string;
  required?: boolean;
}

export const PhoneInputField = ({
  name,
  className,
  id,
  placeholder = "Enter phone number",
}: PhoneInputFieldProps) => {
  // useField hook from Formik to connect the input to Formik
  const [field, meta, helpers] = useField(name);
  const { setValue, setTouched } = helpers;
  const hasError = meta.touched && meta.error;

  return (
    <div
      className={cn(
        "rounded-md border border-input",
        hasError ? "border-red-500" : ""
      )}
    >
      <PhoneInput
        id={id || name}
        name={name}
        value={field.value}
        onChange={(value) => setValue(value || "")}
        onBlur={() => setTouched(true)}
        placeholder={placeholder}
        international
        defaultCountry="EG"
        className={cn(
          "flex h-10 w-full rounded-md bg-background px-3 py-2 text-sm phone-number-container",
          className
        )}
      />
    </div>
  );
};

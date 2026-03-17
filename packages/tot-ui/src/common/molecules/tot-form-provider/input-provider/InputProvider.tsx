import React, { forwardRef, Ref } from "react";
import { Outline, Basic } from "./options";
import { IBaseInputProviderProps } from "./types";
import { Checkbox, RadioGroupItem } from "../../../atoms";

interface IOutlineInput extends IBaseInputProviderProps {
  option: "outline";
  label: string;
}

export type IInputProviderProps = IOutlineInput | IBaseInputProviderProps;

export const InputProvider = forwardRef<HTMLInputElement, IInputProviderProps>(
  (
    {
      option = "basic",
      type = "text",
      id,
      label,
      variant,
      rounded,
      borderColor,
      ...props
    },
    ref
  ) => {
    if (type === "checkbox") {
      // return (
      //   // <Checkbox

      //   //   ref={ref as Ref<HTMLButtonElement>}
      //   //   {...props}
      //   // />
      // );
    } else if (type === "radio") {
      // return (
      //   <RadioGroupItem label={label as string} ref={ref} variant={variant} {...props} />
      // );
    } else {
      let input;
      switch (option) {
        case "outline":
          input = (
            <Outline
              rounded={rounded}
              borderColor={borderColor}
              id={id}
              label={label as string}
              ref={ref}
              {...props}
              type={type}
            />
          );
          break;
        case "basic":
          input = (
            <Basic
              rounded={rounded}
              borderColor={borderColor}
              id={id}
              {...props}
              ref={ref}
              label={label}
              type={type}
            />
          );
          break;
        case "underlined":
          input = (
            <Basic
              rounded={rounded}
              borderColor={borderColor}
              id={id}
              {...props}
              ref={ref}
              label={label}
              underline
              type={type}
            />
          );
      }
      return input;
    }
  }
);

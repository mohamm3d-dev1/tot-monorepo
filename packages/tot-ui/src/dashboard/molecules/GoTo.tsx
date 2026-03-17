"use client";
import React from "react";
import { Form, Formik } from "formik";

import { Input, Button, Label } from "../../common/atoms";

export const GoTo = ({
  onSubmit,
  name,
  children,
  label,
  placeholder,
  inputClassName,
}: {
  onSubmit: (values: any) => void;
  name: string;
  children: React.ReactNode;
  label?: string;
  placeholder?: string;
  inputClassName?: string;
}) => {
  return (
    <Formik
      initialValues={{ [name]: "" }}
      validate={(values) => {
        const errors: any = {};

        if (values[name]) {
          const value = Number(values[name]);
          if (isNaN(value) || value < 1) {
            errors[name] = "Invalid page number";
          }
        }

        return errors;
      }}
      onSubmit={(values) => onSubmit(values[name])}
    >
      {(props) => (
        <Form className="flex flex-row-reverse items-center gap-2">
          <Button
            aria-label="submit"
            type="submit"
            className="!border-none !p-0 font-semibold !text-white"
            disabled={props.errors[name] || !props.values[name] ? true : false}
          >
            {children}
          </Button>

          <Input
            id="go-to-input"
            name={name}
            type="number"
            onChange={props.handleChange}
            onBlur={props.handleBlur}
            value={props.values[name]}
            placeholder={placeholder}
            className={`!h-[32px] !w-[60px] bg-white ${props.errors[name] ? "border-red-500" : ""} ${inputClassName}`}
          />
          {label && (
            <Label
              htmlFor="go-to-input"
              className="text-sm shrink-0 hidden lg:flex"
            >
              {label}
            </Label>
          )}
        </Form>
      )}
    </Formik>
  );
};

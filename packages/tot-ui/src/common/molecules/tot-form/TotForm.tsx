"use client";
import React from "react";
import { Form, FormikProvider, useFormik } from "formik";

import { IFormControl, IFormNodeType } from "./props";
import { Button } from "../../../common/atoms";
import { FieldGenerator } from "./FieldGenerator";
import { createAliasFields } from "./formHelperFunction";
import { FormFieldType } from "./props";

export const TotForm = (
  props: IFormControl & { initialValues: any; validationSchema: any }
) => {
  const {
    fields,
    isLoading,
    submitLabel,
    cancelLabel,
    children,
    className,
    initialValues,
    validationSchema,
    onCancel,
    onSubmit,
    ActionComponent,
    FieldComponent,
    formId,
  } = props;

  const notNodeFields = fields.filter((field) =>
    (field as any).component ? false : true
  ) as Array<FormFieldType>;

  const nodeFields = fields.filter((field) =>
    (field as any).component ? true : false
  ) as Array<IFormNodeType>;

  const { newFields, newValidationSchema, newInitialValue } = createAliasFields(
    notNodeFields,
    validationSchema,
    initialValues
  );

  const allFields: Array<FormFieldType | IFormNodeType> = [
    ...newFields ?? [],
    ...nodeFields ?? [],
  ];

  const formHandler = useFormik({
    enableReinitialize: true,
    initialValues: newInitialValue,
    validationSchema: newValidationSchema,
    onSubmit,
  });
  return (
    <FormikProvider value={formHandler}>
      <Form
        className={`grid grid-cols-6 gap-x-4 ${className}`}
        onSubmit={(e) => {
          e.preventDefault();
          formHandler.handleSubmit();
          return false;
        }}
        id={formId}
      >
        {FieldComponent ? (
          <FieldComponent {...formHandler}>
            <FieldGenerator
              {...{
                fields: allFields,
                validationSchema: newValidationSchema,
                formHandler,
              }}
            />
            {children && children}
          </FieldComponent>
        ) : (
          <>
            <FieldGenerator
              {...{
                fields: newFields,
                validationSchema: newValidationSchema,
                formHandler,
              }}
            />
            {children && children}
          </>
        )}
        {ActionComponent ? (
          <ActionComponent {...formHandler}>
            <Button
              type="submit"
              className="m-1"
              aria-label="submit"
              disabled={formHandler.isSubmitting}
            >
              {submitLabel || "Submit"}
            </Button>
            {onCancel && (
              <Button
                aria-label="cancel"
                type="reset"
                className="m-1"
                onClick={onCancel}
              >
                {cancelLabel}
              </Button>
            )}
          </ActionComponent>
        ) : (
          <React.Fragment>
            <Button
              type="submit"
              className="m-1"
              aria-label="submit"
              disabled={formHandler.isSubmitting}
            >
              {submitLabel || "Submit"}
            </Button>
            {onCancel && (
              <Button
                aria-label="cancel"
                type="reset"
                className="m-1"
                onClick={onCancel}
              >
                {cancelLabel}
              </Button>
            )}
          </React.Fragment>
        )}
      </Form>
    </FormikProvider>
  );
};

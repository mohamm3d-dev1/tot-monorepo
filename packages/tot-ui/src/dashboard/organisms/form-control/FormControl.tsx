"use client";

import { useLocale } from "next-intl";
import { useState } from "react";
import * as Yup from "yup";

import {
  FormFieldType,
  IFormControl,
  IFormNodeType,
  DPFieldsWrapper,
  handleUploadFile,
  DPHelpers,
  DPSetting,
  TotForm,
  DialogModal,
} from "../../../common";
import { useTranslate } from "../../../hooks";
import { Utils } from "../../../utils";

type DynamicPropertyFormProps = IFormControl & {
  fileUploadUrl?: string;
  dPSetting?: DPSetting;
};

export const FormControl = (props: DynamicPropertyFormProps) => {
  const {
    initialValues,
    fields,
    onSubmit,
    validationSchema,
    children,
    dPSetting,
    modalProps,
    fileUploadUrl,
    ...formControlProps
  } = props;

  const triggerValuesKeyAndValue = DPHelpers.buildTriggerValuesKeyAndValue(
    dPSetting?.triggerValues
  );
  const t = useTranslate("COMP_FORM_CONTROL");
  const [updatedProperties, setUpdatedProperties] = useState<Array<any>>([]);
  const locale = useLocale();
  const dynamicPropertiesPropName = dPSetting?.dynamicPropertiesPropName;
  const isDynamicPropertyForm = dPSetting ? true : false;
  const isLoading = !!updatedProperties;

  const notNodeFields = fields.filter((field) =>
    (field as any).component ? false : true
  ) as Array<FormFieldType>;

  const nodeFields = fields.filter((field) =>
    (field as any).component ? true : false
  ) as Array<IFormNodeType>;

  const buildValidationSchema =
    validationSchema ??
    Yup.object(
      notNodeFields.reduce(
        (schema, field) => {
          if (field.validation) {
            schema[field.name] = field.validation;
          }
          return schema;
        },
        {} as Record<string, any>
      )
    );

  const buildInitialValues =
    initialValues ??
    notNodeFields.reduce(
      (values, field) => {
        values[field.name] =
          field.defaultValue !== undefined ? field.defaultValue : "";
        return values;
      },
      {} as Record<string, any>
    );

  const updatedInitialValues = dynamicPropertiesPropName
    ? Object.fromEntries(
        Object.entries(buildInitialValues).filter(
          ([key]) => key !== dynamicPropertiesPropName
        )
      )
    : buildInitialValues;

  const onFormSubmit = async (values: any, formikHelpers: any) => {
    let uploadFileResult = dynamicPropertiesPropName
      ? values[dynamicPropertiesPropName]
      : undefined;
    if (
      dynamicPropertiesPropName &&
      values[dynamicPropertiesPropName] &&
      values[dynamicPropertiesPropName].some(
        (f: any) => f.valueType === "Image" || f.valueType === "File"
      )
    ) {
      uploadFileResult =
        (await handleUploadFile({
          dynamicPropertiesPropName: dynamicPropertiesPropName,
          values,
          fileUploadUrl,
        })) ?? [];
    }

    const newValues = {
      ...values,
      ...(dynamicPropertiesPropName
        ? {
            [dynamicPropertiesPropName]: [
              ...Utils.cleanEmptyArray(uploadFileResult),
            ],
          }
        : {}),
    };
    onSubmit(newValues, formikHelpers);
  };

  let schema = buildValidationSchema;
  if (updatedProperties && dynamicPropertiesPropName)
    schema = DPHelpers.buildYupSchema(
      updatedProperties,
      dynamicPropertiesPropName,
      buildValidationSchema,
      locale,
      t
    );

  const form = () => {
    return (
      <TotForm
        {...formControlProps}
        fields={[...notNodeFields, ...nodeFields]}
        onSubmit={onFormSubmit}
        validationSchema={schema}
        initialValues={{
          ...triggerValuesKeyAndValue,
          ...updatedInitialValues,
        }}
      >
        {children && children}
        {isDynamicPropertyForm && (
          <DPFieldsWrapper
            properties={initialValues[dynamicPropertiesPropName!]}
            formType={dPSetting?.objectType}
            dynamicPropertiesPropName={dynamicPropertiesPropName!}
            triggerValues={dPSetting?.triggerValues}
            setUpdatedProperties={setUpdatedProperties}
            locale={locale}
            isLoading={isLoading}
            dPSetting={dPSetting}
          />
        )}
      </TotForm>
    );
  };
  return modalProps ? <DialogModal {...modalProps} content={form()} /> : form();
};

"use client";

import React, { ReactNode, useState } from "react";
import * as Yup from "yup";
import { useLocale } from "next-intl";
import { Field, FormikHelpers, FormikValues } from "formik";

import zones from "../../../helpers/egypt.json";
import { appRegx } from "../../../../../../../utils";
import {
  FormProvider,
  RadioGroup,
  RadioGroupItem,
} from "../../../../../../../common";
import { useTranslate } from "../../../../../../../hooks";
import { FormFieldType } from "../../../../../../../common/molecules/tot-form-provider/app-form";
import { BriefcaseBusiness, House } from "lucide-react";

interface IAddAddressProps {
  onSubmit: (
    values: FormikValues,
    formikHelpers: FormikHelpers<FormikValues>
  ) => Promise<any>;
  initialValues?: any;
  className?: string;
}

export const AddressFormDesktop = (props: IAddAddressProps) => {
  const { onSubmit, initialValues, className } = props;
  const t = useTranslate("COMP_AddressForm");
  const locale: "ar" | "en" = useLocale() as "ar" | "en";
  const [selectedRegion, setSelectedRegion] = useState<string>(
    initialValues?.regionId ?? ""
  );
  const egyptCities = Object(zones)["alkhbaz"] ?? zones["tot"];

  const formFields: Array<FormFieldType> = [
    {
      name: "firstName",
      label: t("FIRST_NAME"),
      type: "text",
      borderColor: "gray",

      design: "me-3 mb-0 [&_input]:!pt-2 [&_input]:!rounded-[12px] ",
      col: 3,
    },
    {
      name: "lastName",
      label: t("LAST_NAME"),
      type: "text",
      borderColor: "gray",

      design: "me-3 mb-0  [&_input]:!pt-2 [&_input]:!rounded-[12px]",
      col: 3,
    },
    {
      name: "email",
      label: t("EMAIL"),
      type: "email",
      borderColor: "gray",

      design: "me-3 mb-0 [&_input]:!pt-2 [&_input]:!rounded-[12px]",
      col: 3,
    },
    {
      name: "phone",
      label: t("PHONE_NUMBER"),
      type: "text",
      borderColor: "gray",

      design: "me-3 mb-0 [&_input]:!pt-2 [&_input]:!rounded-[12px]",
      col: 3,
    },
    {
      name: "region",
      label: t("REGION"),
      borderColor: "gray",

      type: "select",
      design:
        "me-3 mb-0 [&.form-control]:!border [&_input]:!pt-2 [&.form-control]:!border-[#E5E5E5]  [&.form-control]:!rounded-[12px]",
      col: 2,

      onSelectChange: (fieldName: string, newValue: any) =>
        setSelectedRegion(newValue.value.id),
      options: egyptCities
        .sort((a: Record<string, string>, b: Record<string, string>) =>
          a[locale].localeCompare(b[locale])
        )
        .map(
          (region: {
            id: string;
            ar: string;
            en: string;
            districts: {
              id: string;
              ar: string;
              en: string;
            }[];
          }) => {
            return {
              value: { id: region.id, name: region["ar"] },
              label: region[locale],
            };
          }
        ),
    },
    {
      name: "city",
      label: t("CITY"),
      type: "select",
      design:
        "me-3 mb-0 [&.form-control]:!border [&_input]:!pt-2 [&.form-control]:!border-[#E5E5E5]  [&.form-control]:!rounded-[12px]",
      col: 2,
      borderColor: "gray",

      options: egyptCities
        .find((city: Record<string, string>) => city.id === selectedRegion)
        ?.districts.sort(
          (a: Record<string, string>, b: Record<string, string>) =>
            a[locale].localeCompare(b[locale])
        )
        .map((dist: { id: string; ar: string; en: string }) => {
          return { value: dist.id, label: dist[locale] };
        }),
    },
    {
      name: "building",
      label: t("BUILDING"),
      borderColor: "gray",
      type: "text",
      design: "me-3 mb-0 [&_input]:!pt-2 [&_input]:!rounded-[12px]",
      col: 2,
    },

    {
      name: "floor",
      label: t("FLOOR"),
      type: "text",
      borderColor: "gray",

      design: "me-3 mb-0 [&_input]:!pt-2 [&_input]:!rounded-[12px]",
      col: 3,
    },
    {
      name: "flat",
      label: t("FLAT"),
      type: "text",
      borderColor: "gray",

      col: 3,
      design: "me-3 mb-0 [&_input]:!pt-2 [&_input]:!rounded-[12px]",
    },
    {
      name: "address",
      label: t("LINE1"),
      borderColor: "gray",

      type: "textarea",
      design: "me-3 mb-0 [&_input]:!pt-2  [&_input]:!rounded-[12px]",
      col: 6,
    },
    {
      name: "countryName",
      label: "",
      type: "hidden",
      value: "Egypt",
    },
    {
      name: "countryCode",
      label: "",
      type: "hidden",
      value: "EGY",
    },
    {
      name: "postalCode",
      label: "",
      type: "hidden",
      value: "0020",
    },
    {
      name: "id",
      label: "",
      type: "hidden",
    },
  ];

  const refineInitialValues = (values: any) => {
    if (values)
      return {
        ...values,
        region: { id: values.regionId ?? "", name: values.regionName ?? "" },
      };
    else {
    }
  };

  const defaultValues = {
    firstName: "",
    lastName: "",
    line1: "",
    phone: "",
    postalCode: "",
    city: "",
    addressType: "",
    email: "",
    region: undefined,
    ...refineInitialValues(initialValues),
  };

  const validationSchema = Yup.object().shape({
    addressType: Yup.string().min(1).required(t("requiredAddressType")),
    firstName: Yup.string()
      .min(3, t("errorFirstName", { length: 3 }))
      .max(128, t("errorFirstNameMax", { length: 128 }))
      .required(t("requiredFirstName")),
    lastName: Yup.string()
      .min(3, t("errorLastNameMin", { length: 3 }))
      .max(128, t("errorLastNameMax", { length: 128 }))
      .required(t("requiredLastName")),
    email: Yup.string().email(t("invalidEmail")).required(t("requiredEmail")),
    phone: Yup.string()
      .required(t("requiredPhoneNumber"))
      .matches(appRegx.PhoneRegExp, t("invalidPhoneNumber")),
    region: Yup.object().required(t("requiredRegion")),
    city: Yup.string().required(t("requiredCity")),
    building: Yup.string().required(t("requiredBuilding")),
    floor: Yup.string().required(t("requiredFloor")),
    flat: Yup.string().required(t("requiredFlat")),
    address: Yup.string().required(t("requiredLine")),
  });

  const FieldComponents = ({
    children,
    setFieldValue,
    values,
    errors,
  }: {
    children: ReactNode;
    setFieldValue: any;
    values: any;
    errors: any;
  }) => (
    <React.Fragment>
      <RadioGroup
        name="addressType"
        className="flex gap-4 justify-center items-center mb-3"
        defaultValue={values.addressType}
        onValueChange={(value) => setFieldValue("addressType", value)}
      >
        <div className="flex items-center gap-2">
          <Field
            name="addressType"
            as={RadioGroupItem}
            className="border-gray-200 aria-checked:!border-primary aria-checked:[&_svg]:stroke-primary aria-checked:[&_svg]:fill-primary shrink-0 [&_svg]:border-primary"
            id={"home"}
            checked={values.addressType === "2"}
            value="2"
          />
          <label htmlFor={"home"} className="flex items-center gap-1">
            <House />
            <p>{t("home")}</p>
          </label>
        </div>
        <div className="flex items-center gap-2">
          <Field
            name="addressType"
            as={RadioGroupItem}
            className="border-gray-200 aria-checked:!border-primary aria-checked:[&_svg]:stroke-primary aria-checked:[&_svg]:fill-primary shrink-0 [&_svg]:border-primary"
            id={"work"}
            checked={values.addressType === "1"}
            value="1"
          />
          <label htmlFor={"work"} className="flex items-center gap-1">
            <BriefcaseBusiness />
            <p>{t("work")}</p>
          </label>
        </div>
      </RadioGroup>
      {errors.addressType && (
        <small className="text-danger w-full">{t("requiredAddressType")}</small>
      )}
      {children}
    </React.Fragment>
  );

  return (
    <div className={`${className}`}>
      <FormProvider
        initialValues={defaultValues}
        validationSchema={validationSchema}
        fields={formFields}
        formId="address-form"
        FieldComponent={FieldComponents}
        onSubmit={(
          values: FormikValues,
          formikHelpers: FormikHelpers<FormikValues>
        ) => {
          return onSubmit(
            {
              ...values,
              postalCode: values.city,
              regionId: values.region.id,
              regionName: values.region.name,
            },
            formikHelpers
          );
        }}
      ></FormProvider>
    </div>
  );
};

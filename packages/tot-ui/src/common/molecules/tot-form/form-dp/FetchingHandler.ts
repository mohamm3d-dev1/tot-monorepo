import { Actions, DTO } from "@tot/core";
import {
  DPHelpers,
  DynamicPropertyInitialValuesTypes,
  FormType,
  TriggerValues,
} from "./DPHelpers";
import { FormikErrors } from "formik";
import { IFetchingDynamicHandlerProps, ILangProps } from "./types";

export const handleLanguageFetching = async ({
  values,
  triggerValues,
  setLanguages,
  lang,
}: ILangProps) => {
  try {
    let languages: DTO.ILanguageDTO[] = [];
    switch (lang) {
      case "catalog": {
        const catalogRes = await Actions.rest.catalog.getCatalog({
          id:
            values?.[DynamicPropertyInitialValuesTypes.Catalog] ??
            values?.[triggerValues?.CatalogValue?.key ?? ""],
        });
        languages = catalogRes?.data?.data?.languages ?? [];
        break;
      }

      case "store": {
        const storeRes = await Actions.rest.store.getStore({
          id:
            values?.[DynamicPropertyInitialValuesTypes.Store] ??
            values?.[triggerValues?.StoreValue?.key ?? ""],
        });
        const storeData = storeRes?.data?.data;
        languages =
          storeData?.languages?.map((l: any) => ({
            languageCode: l,
            isDefault: false,
          })) ?? [];
        break;
      }

      case "platform": {
        const languagesRes = await Actions.rest.setting.getLanguages();
        const systemLanguages = languagesRes?.data?.data;
        const usedLanguages = systemLanguages?.allowedValues;
        languages =
          usedLanguages?.map((l: any) => ({
            languageCode: l,
            isDefault: false,
          })) ?? [];
        break;
      }

      default:
        console.warn(`Unknown language type: ${lang}`);
        return;
    }

    if (languages?.length > 0) {
      setLanguages(languages);
    }
  } catch (error) {
    console.error(`Error fetching languages for type "${lang}":`, error);
  }
};

export const handleDPFetching = async (props: IFetchingDynamicHandlerProps) => {
  const {
    values,
    triggerValues,
    properties,
    languages,
    dPSetting,
    setUpdatedProperties,
    setFieldValue,
  } = props;
  const { dpType, objectType, dynamicPropertiesPropName } = dPSetting;
  if (dpType === "catalog") {
    const [catalogRes, categoryRes] = await Promise.all([
      Actions.rest.catalog.getCatalog({
        id:
          values[DynamicPropertyInitialValuesTypes.Catalog] ??
          values[triggerValues?.CatalogValue?.key ?? ""],
      }),
      Actions.rest.category.getCategory({
        id:
          values[DynamicPropertyInitialValuesTypes.Category] ??
          values[triggerValues?.CategoryValue?.key ?? ""],
      }),
    ]);

    const catalogData = catalogRes?.data?.data;
    const categoryData = categoryRes?.data?.data;

    let propertiesValues;
    if (categoryData) {
      propertiesValues = DPHelpers.processProperties(properties, {
        languages: languages ?? [],
        properties: DPHelpers.filterDP(
          categoryData?.properties ?? [],
          objectType ?? ""
        ),
      });
    }

    if (catalogData) {
      propertiesValues = DPHelpers.processProperties(
        (propertiesValues as any) ?? properties,
        {
          languages: languages ?? [],
          properties: DPHelpers.filterDP(
            categoryData?.properties ?? [],
            objectType ?? ""
          ),
        }
      );
    }
    propertiesValues = DPHelpers.filterDP(
      propertiesValues?.sort((a: any, b: any) => a.name.localeCompare(b.name)) ??
        ([] as any),
      objectType ?? ""
    );

    if (propertiesValues) {
      setUpdatedProperties(propertiesValues);
      setFieldValue(dynamicPropertiesPropName, propertiesValues);
    }
  } else {
    if (objectType) {
      const dynamicPropertiesRes =
        await Actions.rest.dynamicProperty.searchDynamicProperties({
          objectType: DPHelpers.getDynamicPropertyObjectType(objectType),
          take: 100,
        });
      const dynamicPropertyData = dynamicPropertiesRes?.data?.data;
      if (dynamicPropertyData) {
        let propertiesValues = DPHelpers.processProperties(
          properties ? properties : dynamicPropertyData?.results,
          {
            languages: languages ?? [],
            properties: dynamicPropertyData?.results ?? [],
          }
        );
        propertiesValues = propertiesValues?.sort((a: any, b: any) =>
          a.name.localeCompare(b.name)
        );
        if (propertiesValues) {
          setUpdatedProperties(propertiesValues);
          setFieldValue(dynamicPropertiesPropName, propertiesValues);
        }
      }
    }
  }
};

export const handleUploadFile = async ({
  dynamicPropertiesPropName,
  values,
  fileUploadUrl,
}: {
  dynamicPropertiesPropName: string;
  values: any;
  fileUploadUrl?: string;
}) => {
  let fileProperties;
  let updatedProperties;

  fileProperties = values[dynamicPropertiesPropName].filter(
    (f: any) => f.valueType === "Image"
  );

  if (fileProperties?.length > 0) {
    updatedProperties = values[dynamicPropertiesPropName].filter(
      (f: any) => f.valueType !== "Image"
    );
    const _formData = new FormData();
    _formData.append("folderName", fileUploadUrl ?? "/temp");

    fileProperties?.map((f: any) => {
      f.values?.map((ff: any) => {
        if (ff.value instanceof File) {
          _formData.append("files", ff.value);
        }
      });
    });
    if (Array.from(_formData.entries()).length) {
      const {
        data: result,
        serverError,
        validationErrors,
      } = (await Actions.rest.assets.uploadFile(_formData)) ?? {};
      if (result?.data) {
        fileProperties = fileProperties?.map((f: any) => {
          return {
            ...f,
            values: [
              ...result.data.map((ff: any) => ({
                value: ff.url,
                valueType: "Image",
                propertyName: f.name,
                propertyId: f.id,
                objectType: f.objectType,
              })),
            ],
          };
        });
        return (updatedProperties = [...updatedProperties, ...fileProperties]);
      } else {
        return values[dynamicPropertiesPropName];
      }
    }
  } else {
    return values[dynamicPropertiesPropName];
  }
};

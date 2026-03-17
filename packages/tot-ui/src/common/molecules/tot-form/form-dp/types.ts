import { FormikErrors } from 'formik';
import { DTO } from '@tot/core/rest';
import { DynamicPropertyTypes, TriggerValues } from './DPHelpers';

export interface IFetchingDynamicHandlerProps {
  values: any;
  triggerValues: TriggerValues['triggerValues'];
  properties: Array<DTO.ICatalogDynamicPropertyDTO> | Array<DTO.IDynamicPropertyDTO>;
  languages: DTO.ILanguageDTO[] | undefined;
  dPSetting: DPSetting;
  setUpdatedProperties: React.Dispatch<React.SetStateAction<any[]>>;
  setFieldValue: (field: string, value: any, shouldValidate?: boolean) => Promise<void | FormikErrors<any>>;
  customType?: keyof typeof DynamicPropertyTypes;
}

export type HandleCustomForm = (params: IFetchingDynamicHandlerProps) => void;
export type Language = 'catalog' | 'store' | 'platform';

export type CommonDPSettings = {
  languageSource?: Language;
  dynamicPropertiesPropName: string;
} & TriggerValues;

export type DPSetting =
  | ({
      dpType?: 'catalog';
      objectType?: keyof typeof DynamicPropertyTypes;
      handleCustomForm?: never;
    } & CommonDPSettings)
  | ({
      dpType?: Exclude<string, 'catalog'>;
      objectType?: keyof typeof DynamicPropertyTypes;
      handleCustomForm?: never;
    } & CommonDPSettings)
  | ({
      handleCustomForm: HandleCustomForm;
      dpType?: never;
      objectType?: keyof typeof DynamicPropertyTypes;
    } & CommonDPSettings);

export interface ILangProps {
  values: any;
  triggerValues: TriggerValues['triggerValues'];
  setLanguages: React.Dispatch<React.SetStateAction<DTO.ILanguageDTO[] | undefined>>;
  lang: Language;
}

export type TParams = {
  dynamicProperties?: Array<DTO.IDynamicPropertyDTO>;
};

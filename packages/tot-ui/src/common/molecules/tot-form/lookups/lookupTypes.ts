import type { InferSafeActionFnResult } from "next-safe-action";
import { IFormSelectProps, ISelectOption } from "../form-select";

export interface ILookupProps extends Omit<IFormSelectProps, "options"> {
  lookupReturnedValueType?: "string" | "object";
}

export interface ILookupProps extends Omit<IFormSelectProps, "options"> {
  lookupReturnedValueType?: "string" | "object";
}

export interface ILookupError {
  serverError?: string | undefined;
  validationErrors?:
    | {
        _errors?: string[];
      }
    | undefined;
}

export interface IBaseInitialData<TSchema> {
  data: ISelectOption[];
  isLoading: boolean;
  hasMore: boolean;
  filterObject: TSchema;
  error: ILookupError | null;
  searchValue?: string;
  isMenuOpen: boolean;
  debounceSearch: string;
}

export interface IBaseLookupProps<
  TSchema,
  TDTOResponse,
  TAction extends Function,
> {
  fetcher: (params: TSchema) => Promise<InferSafeActionFnResult<TAction>>;
  dependencies?: string[];
  filterObject?: TSchema;
  keySearch?: keyof TSchema;
  transformer: (item: TDTOResponse) => ISelectOption;
  responseDTOExtractor: (
    response: InferSafeActionFnResult<TAction>
  ) => TDTOResponse[];
  maxItemsDTOExtractor: (response: InferSafeActionFnResult<TAction>) => number;
  [key: string]: any;
}

export interface ITimezone {
  text: string;
  utc: string[];
}

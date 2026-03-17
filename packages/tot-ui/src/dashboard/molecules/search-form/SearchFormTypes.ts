import { ReadonlyURLSearchParams } from "next/navigation";

export interface ISearchFormOptionProps {
  wordPropName: string;
  searchParams: ReadonlyURLSearchParams;
  onClickEnter?: (params: { [key: string]: string }) => void;
  onClear?: () => void;
}

export interface ISearchFormProps {
  wordPropName: string;
  option: "option1";
  onClickEnter?: (params: { [key: string]: string }) => void;
  onClear?: () => void;
}

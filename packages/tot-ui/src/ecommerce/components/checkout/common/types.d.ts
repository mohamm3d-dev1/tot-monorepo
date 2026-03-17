import { IAddressOffCanvasProps } from '../address/options/form/option-1/types';

export interface ICallBackProps {
  data?: any;
  error?: any;
  trace?: any;
}

export interface ICommonProps {
  onFinish: (value: ICallBackProps) => void;
  onLoading?: (isLoading: boolean) => ReactNode;
  className?: string;
}
export interface ICanvasAddress extends IAddressOffCanvasProps {
  children: ReactNode;
}

import { GetComponentProps } from '@/helpers/types-utils';
import { PopoverCalender } from './PopoverCalender';
import { IRenderIconProps, RenderIcon } from '../atoms/RenderIconOrImage';

export interface IChangeDateProps {
  icon?: IRenderIconProps;
  wrapperClassName?: string;
  text: {
    text: (selectedDate: Date) => string;
    className?: string;
  };
  popoverCalender: GetComponentProps<typeof PopoverCalender>;
}
export const ChangeDate = ({ text, icon, popoverCalender, wrapperClassName }: IChangeDateProps) => {
  return (
    <div className={`flex gap-2 items-center ${wrapperClassName}`}>
      <div className='flex items-center gap-2'>
        {icon && RenderIcon({ ...icon })}
        <p className={text.className}>{text.text((popoverCalender.calendar as any).selected)}</p>
      </div>
      <PopoverCalender {...popoverCalender} />
    </div>
  );
};

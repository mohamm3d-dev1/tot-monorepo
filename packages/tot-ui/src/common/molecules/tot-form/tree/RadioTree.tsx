import { ChevronDown, ChevronRight } from 'lucide-react';
import { Options } from './types';
import { useState } from 'react';
import { RadioGroup, RadioGroupItem } from '../../../../common';
import { useLocale } from 'next-intl';

interface Props {
  options: Options;
  value: any;
  onChange: (value: any) => void;
  grouped?: boolean;
  view?: 'expanded' | 'collapsed';
  isChild?: boolean;
}

export const RadioTree = ({ options, value, onChange, grouped, view = 'expanded', isChild }: Props) => {
  const [open, setOpen] = useState(view === 'expanded');
  const isLeaf = !options.children || options.children.length === 0;
  const locale = useLocale();

  const handleRadio = (selectedValue: any) => {
    onChange(selectedValue);
  };

  return (
    <div className="ms-4 space-y-1">
      <div className={`flex items-center gap-2`}>
        {options.children && (
          <button type="button" onClick={() => setOpen(!open)} className="-ms-5">
            {open ? (
              <ChevronDown size={16} />
            ) : (
              <ChevronRight size={16} className={`${locale === 'ar' ? 'rotate-180' : ''}`} />
            )}
          </button>
        )}

        {isLeaf && grouped ? (
          <RadioGroup value={value || ''} onValueChange={val => handleRadio(val)}>
            <div className="flex items-center gap-2">
              <RadioGroupItem value={options.value} id={options.value} />
              <label htmlFor={options.value} className="text-sm">
                {options.label}
              </label>
            </div>
          </RadioGroup>
        ) : !grouped ? (
          <RadioGroup value={value || ''} onValueChange={val => handleRadio(val)}>
            <div className="flex items-center gap-2">
              <RadioGroupItem value={options.value} id={options.value} />
              <label htmlFor={options.value} className="text-sm">
                {options.label}
              </label>
            </div>
          </RadioGroup>
        ) : (
          <span className="text-sm">{options.label}</span>
        )}
      </div>

      {open &&
        options.children?.map(child => (
          <RadioTree key={child.label} options={child} value={value} onChange={onChange} isChild />
        ))}
    </div>
  );
};

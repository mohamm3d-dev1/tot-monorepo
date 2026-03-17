'use client';

import { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { Checkbox } from '../../../../common';
import { Options } from './types';
import { useLocale } from 'next-intl';

interface Props {
  options: Options;
  values: string[];
  onChange: (value: any) => void;
  grouped?: boolean;
  checkAllChild?: boolean;
  view?: 'expanded' | 'collapsed';
  isChild?: boolean;
}

export const CheckboxTree = ({
  options,
  values,
  onChange,
  grouped,
  checkAllChild,
  view = 'expanded',
  isChild,
}: Props) => {
  const [open, setOpen] = useState(view === 'expanded');
  const locale = useLocale();
  const isLeaf = !options.children || options.children.length === 0;
  const isChecked = values?.includes(options.value);

  const handleCheck = (checked: boolean) => {
    const newValues = new Set(values);

    const toggle = (opt: Options) => {
      if (checked) {
        newValues.add(opt.value);
        opt.children?.forEach(toggle);
      } else {
        newValues.delete(opt.value);
        opt.children?.forEach(toggle);
      }
    };

    if (checkAllChild) {
      toggle(options);
    } else {
      if (checked) {
        newValues.add(options.value);
      } else {
        newValues.delete(options.value);
      }
    }

    onChange(Array.from(newValues));
  };

  const shouldShowCheckbox = !grouped || isLeaf || (checkAllChild && options?.children && options.children.length > 0);

  return (
    <div className="ms-4 space-y-2">
      <div className={`flex items-center gap-2`}>
        {options.children && (
          <button type="button" onClick={() => setOpen(!open)} className="focus:outline-none -ms-5">
            {open ? (
              <ChevronDown size={16} />
            ) : (
              <ChevronRight size={16} className={`${locale === 'ar' ? 'rotate-180' : ''}`} />
            )}
          </button>
        )}
        {shouldShowCheckbox ? (
          <>
            <Checkbox checked={isChecked} onCheckedChange={checked => handleCheck(!!checked)} />
            <label className="text-sm">{options.label}</label>
          </>
        ) : (
          <label className="text-sm">{options.label}</label>
        )}
      </div>

      {open && options.children && (
        <div className="ms-4 space-y-2">
          {options.children.map(child => (
            <CheckboxTree
              key={child.value}
              options={child}
              values={values}
              onChange={onChange}
              grouped={grouped}
              checkAllChild={checkAllChild}
              view={view}
              isChild
            />
          ))}
        </div>
      )}
    </div>
  );
};

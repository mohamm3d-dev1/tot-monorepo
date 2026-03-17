import React from 'react';
import { Select as TotSelect, SelectTrigger, SelectContent, SelectItem } from '@tot/ui';

export type SelectProps = {
  selectProps?: {
    defaultValue?: string;
    value?: string;
    onValueChange?: (value: string) => void;
    disabled?: boolean;
    dir?: 'ltr' | 'rtl';
  };
  trigger: {
    triggerContent: React.ReactNode;
    className?: string;
  };
  content: {
    items: Array<{ value: string; label: string }>;
    itemClassName?: string;
    className?: string;
    align?: 'center' | 'start' | 'end';
  };
};

export const Select = ({ selectProps, trigger, content }: SelectProps) => {
  const { items, itemClassName, ...contentRest } = content;

  return (
    <TotSelect {...selectProps}>
      <SelectTrigger className={trigger.className}>{trigger.triggerContent}</SelectTrigger>
      <SelectContent {...contentRest}>
        {items.map((item) => (
          <SelectItem className={itemClassName} key={item.value} value={item.value}>
            {item.label}
          </SelectItem>
        ))}
      </SelectContent>
    </TotSelect>
  );
};

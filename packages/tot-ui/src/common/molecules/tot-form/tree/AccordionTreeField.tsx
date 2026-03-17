'use client';
import { useField } from 'formik';

import { TreeProps } from './types';
import { TreeField } from './TreeField';
import { useTranslate } from '../../../../hooks';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../../../../common';

interface IAccordionTreeFieldProps extends TreeProps {}
export const AccordionTreeField = (props: IAccordionTreeFieldProps) => {
  const t = useTranslate('form');
  const [field, meta, helpers] = useField(props.name);

  const findLabelByValue = (options: any[], value: any): string | undefined => {
    for (const option of options) {
      if (option.value === value) return option.label;
      if (option.children) {
        const childLabel = findLabelByValue(option.children, value);
        if (childLabel) return childLabel;
      }
    }
    return undefined;
  };

  const getSelectedValues = (value: any) => {
    if (Array.isArray(value)) {
      return (
        <div className="flex gap-3">
          {value.map((val: any) => {
            const label = findLabelByValue(props.options, val);
            if (!label) return t('treeTrigger');
            return (
              <p className="bg-[#EAF1FB] text-[#12709B] px-2 py-1 rounded" key={val}>
                {label}
              </p>
            );
          })}
        </div>
      );
    } else {
      const label = findLabelByValue(props.options, value) || value;
      return <p className="bg-[#EAF1FB] text-[#12709B] px-2 py-1 rounded">{label}</p>;
    }
  };

  return (
    <Accordion type="single" collapsible className="w-full">
      <AccordionItem value="content">
        <AccordionTrigger type="button" className="border border-[#D6D6D7] rounded-md max-h-[40px] !pt-3">
          {!field.value ? t('treeTrigger') : getSelectedValues(field.value)}
        </AccordionTrigger>
        <AccordionContent className="p-0">
          <TreeField {...props} />
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};

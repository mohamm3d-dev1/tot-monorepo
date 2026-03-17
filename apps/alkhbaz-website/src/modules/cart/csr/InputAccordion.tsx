'use client';
import React, { Activity, useRef } from 'react';
import { Loader2 } from 'lucide-react';

interface InputAccordionProps {
  items: {
    wrapperClassName?: string;
    trigger: {
      text: React.ReactNode;
    };
  };
  onChange: (value: string) => void;
  isOpen?: boolean;
  value: string;
  loading?: boolean;
}

export const InputAccordion = ({
  items,
  onChange,
  isOpen = true,
  value,
  loading,
}: InputAccordionProps) => {
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  return (
    <div className={`${items.wrapperClassName || ''} relative`}>
      {items.trigger.text}

      <Activity mode={isOpen ? 'visible' : 'hidden'}>
        <textarea
          className='border w-full rounded-md border-gray/40 bg-white p-3 resize-none focus-visible:outline-none'
          rows={7}
          defaultValue={value}
          disabled={loading}
          onChange={(e) => {
            const value = e.target.value;

            if (timeoutRef.current) {
              clearTimeout(timeoutRef.current);
            }

            timeoutRef.current = setTimeout(() => {
              onChange(value);
            }, 600);
          }}
        />
        {loading && (
          <Loader2 className='animate-spin absolute bottom-3 right-2 cursor-default text-primary' />
        )}
      </Activity>
    </div>
  );
};

'use client';
import React from 'react';

import { cn } from '@tot/ui';

import { FulFillmentComponentProps } from '../../../lib';
import { IRenderIconProps, RenderIcon } from '../../../../../../common/atoms/RenderIconOrImage';

export type IFulFillmentCardO1Props = {
  title: {
    title: string;
    icon?: IRenderIconProps;
    className?: string;
  };
  content: {
    items: Array<{
      item: string;
      icon?: IRenderIconProps;
      className?: string;
    }>;
    wrapperClassName?: string;
  };
  footer?: React.ReactNode;
  wrapperClassName?: string;
};

type IFulFillmentCardProps = FulFillmentComponentProps & IFulFillmentCardO1Props & {};

export const CardO1 = ({ content, title, footer, wrapperClassName }: IFulFillmentCardProps) => {
  return (
    <div
      className={cn(
        'bg-light border flex flex-col gap-3 items-center p-4 rounded-lg border-primary/20',
        wrapperClassName,
      )}
    >
      <div className='flex items-center gap-2'>
        {title.icon && <RenderIcon {...title.icon} />}
        <h1 className={cn(`font-bold text-[24px] text-primary`, title.className)}>{title.title}</h1>
      </div>
      <div className={cn('flex flex-col gap-4 justify-center', content.wrapperClassName)}>
        {content.items
          .filter((item) => item.item)
          .map((item, index) => (
            <div key={index} className='flex items-start gap-4 justify-center'>
              {item.icon && <RenderIcon {...item.icon} />}
              <p className='font-bold w-full max-w-[80%]'>{item.item}</p>
            </div>
          ))}
      </div>
      {footer && footer}
    </div>
  );
};

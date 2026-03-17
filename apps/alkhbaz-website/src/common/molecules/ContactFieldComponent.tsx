'use client';
import { LucideIcon } from 'lucide-react';

import { RenderIcon } from '../atoms';

interface ContactFieldComponentProps {
  icon?: {
    icon: LucideIcon | string;
    className?: string;
    size?: 'sm' | 'md' | 'lg';
  };
  href: string;
  wrapperClassName?: string;
  text: {
    text: string;
    className?: string;
  };
}

export const ContactFieldComponent = ({
  href,
  text,
  icon,
  wrapperClassName,
}: ContactFieldComponentProps) => {
  return (
    <a className={`flex items-center gap-2 ${wrapperClassName ?? ''}`} href={href} target='_blank'>
      {icon &&
        RenderIcon({
          src: icon.icon,
          className: icon.className,
          size: icon.size,
        })}

      <p dir='ltr' className={`'shrink-0' ${text.className ?? ''}`}>
        {text.text}
      </p>
    </a>
  );
};

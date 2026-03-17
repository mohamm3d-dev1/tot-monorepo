'use client';

import { GetComponentProps } from '@/helpers/types-utils';
import { Button } from '@tot/ui';

import { IRenderIconProps, RenderIcon } from '../atoms/RenderIconOrImage';

export interface IButtonWithIconProps {
  button: Omit<GetComponentProps<typeof Button>, 'children'> & {
    text: string;
  };
  icon?: IRenderIconProps & { align?: 'start' | 'end' };
  asLink?: {
    linkTag: any;
    className?: string;
    href: string;
  };
}

export const ButtonWithIcon = ({ icon, button, asLink }: IButtonWithIconProps) => {
  const content = (
    <div className='flex items-center justify-center gap-2 h-full'>
      {icon &&
        icon?.align === 'start' &&
        RenderIcon({
          src: icon.src,
          className: icon.className,
          size: icon.size,
        })}
      <span className='text-nowrap'>{button.text || ''}</span>
      {icon &&
        (icon?.align === 'end' || !icon?.align) &&
        RenderIcon({
          src: icon?.src,
          className: icon?.className,
          size: icon?.size,
        })}
    </div>
  );

  if (asLink && asLink.href) {
    const LinkComponent = asLink.linkTag;

    const combinedClassName = [button.className, asLink.className].filter(Boolean).join(' ');

    return (
      <LinkComponent
        style={button.style}
        href={asLink.href}
        className={combinedClassName}
        onClick={button.onClick}
      >
        {content}
      </LinkComponent>
    );
  }

  return <Button {...button}>{content}</Button>;
};

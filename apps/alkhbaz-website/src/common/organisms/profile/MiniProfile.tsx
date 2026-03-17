'use client';
import React from 'react';

import { ButtonWithIcon, Dropdown } from '@/common/molecules';
import { IButtonWithIconProps } from '@/common/molecules/ButtonWithIcon';

interface MiniProfileProps {
  locale?: string;
  isAuthorized: boolean;
  user: {
    items: Array<IButtonWithIconProps>;
    wrapperClassName?: string;
  };
  trigger: {
    triggerContent: React.ReactNode;
  };
  nonUser: IButtonWithIconProps;
}

export const MiniProfile = ({ user, locale, isAuthorized, nonUser, trigger }: MiniProfileProps) => {
  return isAuthorized ? (
    <Dropdown
      menuProps={{ dir: locale === 'ar' ? 'rtl' : 'ltr' }}
      dropdownContent={{
        content: (
          <div
            className={`flex flex-col items-center justify-center gap-1 ${user.wrapperClassName}`}
          >
            {user.items.map((item, index) => (
              <ButtonWithIcon
                asLink={
                  item.asLink
                    ? {
                        linkTag: item.asLink.linkTag,
                        href: item.asLink.href,
                        className: `[&>div]:px-3 [&>div]:justify-start items-center hover:bg-light transition-all rounded-lg ${item.asLink.className}`,
                      }
                    : undefined
                }
                button={{
                  text: item.button.text,
                  className: `text-[#211452] shadow-none text-base px-3 py-4 h-12 justify-center items-center rounded-lg ${item.button.className}`,
                  'aria-label': item.button['aria-label'],
                  onClick: item.button.onClick,
                  ...item,
                }}
                icon={
                  item.icon
                    ? {
                        src: item?.icon?.src,
                        align: item?.icon?.align,
                        size: item?.icon?.size,
                        className: `text-[#211452] ${item.button.className}`,
                      }
                    : undefined
                }
                key={index}
              />
            ))}
          </div>
        ),
        className: 'p-4 border-[#00000033]',
        align: 'center',
      }}
      dropdownTrigger={trigger.triggerContent}
    />
  ) : (
    <ButtonWithIcon {...nonUser} />
  );
};

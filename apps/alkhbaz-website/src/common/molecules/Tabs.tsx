'use client';
import { cn } from '@tot/ui';

import { ButtonWithIcon, IButtonWithIconProps } from './ButtonWithIcon';

interface TabsProps {
  tabs: Array<IButtonWithIconProps & { id: string }>;
  orientation?: 'horizontal' | 'vertical';
  containerClassName?: string;
  showIcons?: boolean;
  activeClassName?: string;
  activeId: string;
}

export const Tabs = ({
  tabs,
  orientation = 'horizontal',
  containerClassName = '',
  showIcons = false,
  activeClassName = '',
  activeId,
}: TabsProps) => {
  const orientationClasses = {
    horizontal: 'flex-row',
    vertical: 'flex-col',
  };

  return (
    <div
      className={cn(
        'flex bg-light md:py-4 md:px-6 p-3 rounded-full md:gap-4 gap-2',
        orientationClasses[orientation],
        containerClassName,
      )}
    >
      {tabs.map((tab, index) => (
        <ButtonWithIcon
          key={index}
          button={{
            ...tab.button,
            className: cn(
              'flex justify-center items-center font-semibold transition-all duration-200 cursor-pointer',
              tab.button.className,
              activeId === tab.id && `bg-primary text-white ${activeClassName}`,
              {
                'w-full': orientation === 'vertical',
                'w-fit': orientation === 'horizontal',
              },
            ),
          }}
          asLink={tab.asLink}
          icon={
            showIcons && tab.icon
              ? {
                  ...tab.icon,
                }
              : undefined
          }
        />
      ))}
    </div>
  );
};

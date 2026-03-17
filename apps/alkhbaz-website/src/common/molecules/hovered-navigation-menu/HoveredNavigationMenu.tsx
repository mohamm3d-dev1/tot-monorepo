'use client';
import React from 'react';
import { motion, Transition } from 'motion/react';

import { Button } from '@tot/ui';

import { HoveredNavigationMenuProps } from './types';
import { AnimationWrapper } from '@/common';

export const HoveredNavigationMenu = ({
  items,
  wrapperClassName = 'hidden md:flex items-center justify-center container',
}: HoveredNavigationMenuProps) => {
  const [hoveredIndex, setHoveredIndex] = React.useState<number | null>(null);

  const transition: Transition = {
    duration: 0.2,
    ease: 'easeInOut',
  };

  return (
    <div className={`flex gap-8 ${wrapperClassName}`}>
      {items.map((item, index) => {
        return (
          <div
            onMouseEnter={() => item.children && setHoveredIndex(index)}
            onMouseLeave={() => item.children && setHoveredIndex(null)}
            className={`relative z-10 ${item.wrapperClassName}`}
            key={index}
          >
            <Button
              aria-label='menu item'
              variant='ghost'
              asChild
              className={`w-full p-0 ${item.labelClassName}`}
            >
              {item.label(hoveredIndex === index)}
            </Button>

            <AnimationWrapper>
              {hoveredIndex === index && item.children && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={transition}
                  className={`absolute top-16 gap-4 left-1/2 flex -translate-x-1/2 w-[600px] rounded-b-lg bg-light shadow p-4 ${item.childrenWrapperClassName}`}
                >
                  {item.children}
                </motion.div>
              )}
            </AnimationWrapper>
          </div>
        );
      })}
    </div>
  );
};

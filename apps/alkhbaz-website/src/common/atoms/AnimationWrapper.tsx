import { AnimatePresence } from 'motion/react';
import React from 'react';

interface AnimationWrapperProps {
  children: React.ReactNode;
}

export const AnimationWrapper = ({ children }: AnimationWrapperProps) => {
  return <AnimatePresence>{children}</AnimatePresence>;
};

'use client';

import { AnimationWrapper } from '@/common';
import { GetComponentProps } from '@/helpers';
import Lottie from 'lottie-react';
import { motion, Transition } from 'motion/react';

type TAnimationWrapperProps = {
  success: boolean;
  cartSuccess: any;
  blocks?: {
    motionProps: GetComponentProps<typeof motion.div>;
  };
};

export const AnimationWrapperDetails = ({
  success,
  cartSuccess,
  blocks,
}: TAnimationWrapperProps) => {
  const transition: Transition = {
    duration: 0.5,
    ease: 'easeInOut',
  };
  return (
    <AnimationWrapper>
      {success && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={transition}
          className='absolute bg-[#63CE6699] rounded-lg flex items-center justify-center top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-full h-full'
          {...blocks?.motionProps}
        >
          <Lottie className='size-[68px]' animationData={cartSuccess} />
        </motion.div>
      )}
    </AnimationWrapper>
  );
};

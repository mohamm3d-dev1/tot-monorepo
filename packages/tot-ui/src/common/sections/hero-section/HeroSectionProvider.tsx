import React from 'react';
import { THeroProps } from './types';
import { HeroOption1 } from './options/HeroOption1';
import { HeroOption2 } from './options/HeroOption2';

export const HeroSectionProvider = (props: THeroProps) => {
  const { option, content } = props;
  switch (option) {
    case 'option1':
      return <HeroOption1 content={content} />;
    case 'option2':
      return <HeroOption2 content={content} />;
    default:
      return null;
  }
};

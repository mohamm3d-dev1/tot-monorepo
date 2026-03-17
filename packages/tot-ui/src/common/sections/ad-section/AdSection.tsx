import React from 'react';
import { TAdProps } from './types';
import { Option1 } from './Option1';

export const AdSection = (props: TAdProps) => {
  const { option, content } = props;
  switch (option) {
    case 'option1':
      return <Option1 content={content} />;
    // case 'option2':
    //   return <Option2 content={content} />;
    default:
      return null;
  }
}; 

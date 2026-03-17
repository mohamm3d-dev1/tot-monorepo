import React from 'react';
import InputProps from './types';
import { Input, Textarea } from '../../../common/atoms';

export const InputProvider = (props: InputProps) => {
  const { type } = props;
  switch (type) {
    case 'text':
    case 'email':
    case 'password':
    case 'number':
      return <Input type={type} {...props} />;
  }
};

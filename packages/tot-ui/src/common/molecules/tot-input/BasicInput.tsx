import React from 'react';
import { Input } from '../../../common/atoms';
import IInputProps from './type';

export const BasicInput = (props: IInputProps) => {
  return <Input {...props} />;
};

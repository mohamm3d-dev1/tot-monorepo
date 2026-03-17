'use client';
import { IInputProps, Input } from '../../../../atoms/input';
import { forwardRef } from 'react';
interface IBasicProps extends IInputProps {
  label?: string;
  id?: string;
}
const Basic = forwardRef<HTMLInputElement, IBasicProps>((props, ref) => {
  const { label, id, ...rest } = props;
  const randomId = Math.floor(Math.random() * 1000).toString(16);
  return (
    <div className="mb-3">
      {label && <label htmlFor={randomId || id}>{label}</label>}
      <Input id={randomId || id} {...rest} ref={ref} />
    </div>
  );
});
export default Basic;

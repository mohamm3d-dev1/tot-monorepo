'use client';
import clsx from 'clsx';
import { forwardRef, useRef, useState } from 'react';
import { Input } from '../../../../../atoms';
import { IInputProps, inputStyles } from '../../../../../atoms/input';
interface IOutlineProps extends IInputProps {
  label: string;
}

const Outline = forwardRef<HTMLInputElement, IOutlineProps>((props, ref) => {
  const { rounded, borderColor, label, id, ...rest } = props;
  const [active, setActive] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const handleFocus = () => setActive(true);
  const handleBlur = () => {
    if (inputRef.current?.value === '') {
      setActive(false);
    }
  };
  const randomId = Math.floor(Math.random() * 1000).toString(16);

  return (
    <div className="input-outline">
      <Input
        ref={inputRef || ref}
        {...rest}
        type="text"
        id={id || randomId}
        rounded={rounded}
        borderColor={!active && borderColor}
        onFocus={handleFocus}
        onBlur={handleBlur}
      />
      <label htmlFor={id || randomId} className={clsx('label-outline', { active })}>
        {label}
      </label>
      <fieldset
        className={clsx(
          'fieldset-outline',
          inputStyles({
            borderColor: active && borderColor,
            rounded,
          }),
        )}
      >
        <legend className={clsx('legend-outline', { active })}>
          <span>{label}</span>
        </legend>
      </fieldset>
    </div>
  );
});

export default Outline;

'use client';

import * as React from 'react';
import type { ComponentProps } from 'react';
import { HexColorPicker } from 'react-colorful';
import { Popover, PopoverContent, PopoverTrigger } from './popover';
import { Input } from './input';

export type HexColorPickerProps = ComponentProps<typeof HexColorPicker>;

export interface ColorPickerProps extends HexColorPickerProps {
  name?: string;
  onChange?: (value: string) => void;
  inputClassName?: string;
  withInput?: boolean;
  readonly?: boolean;
}

export const ColorPicker = ({
  inputClassName,
  color,
  onChange,
  name,
  withInput,
  readonly,
  ...props
}: ColorPickerProps) => {
  const [open, setOpen] = React.useState(false);
  const [inputValue, setInputValue] = React.useState(color || '');

  React.useEffect(() => {
    setInputValue(color || '');
  }, [color]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);
    onChange && onChange(value);
  };

  const handlePickerChange = (value: string) => {
    setInputValue(value);
    onChange && onChange(value);
  };

  return readonly ? (
    <span className="h-6 w-6 rounded border border-muted shadow" style={{ backgroundColor: color }} />
  ) : (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <div className="flex items-center gap-2">
          {withInput && (
            <Input
              type="text"
              name={name}
              value={inputValue}
              onChange={handleInputChange}
              className={inputClassName}
              onClick={() => setOpen(true)}
              placeholder="#rrggbb"
            />
          )}
          <span className="h-6 w-6 rounded border border-muted shadow" style={{ backgroundColor: color }} />
        </div>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0 border-0">
        <HexColorPicker color={color} onChange={handlePickerChange} {...props} />
      </PopoverContent>
    </Popover>
  );
};

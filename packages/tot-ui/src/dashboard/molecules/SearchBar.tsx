import React from 'react';
import { Input } from '../../common/atoms'; // Adjust the import path for ShadCN's Input component
import { Search } from 'lucide-react'; // Lucide React for icons
import { cn } from '../../utils';

interface ISearchBarProps {
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  onEnterPress?: (event: React.KeyboardEvent<HTMLInputElement>) => void;
  className?: string;
  id?: string;
  name?: string;
  onSubmit?: () => void;
  defaultValue?: string;
}
export const SearchBar = (props: ISearchBarProps) => {
  const {
    placeholder = 'search...',
    value,
    defaultValue,
    onChange,
    onEnterPress,
    onSubmit,
    className,
    id,
    name,
  } = props;
  return (
    <form
      className={cn(
        'flex items-center border border-gray-300 bg-gray-100 rounded-xl px-3 w-full max-w-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-100 focus-visible:border-primary-300 focus-within:bg-white',
        className,
      )}
      onSubmit={onSubmit}
    >
      <Search className="text-gray-500 me-2" size={20} />
      <Input
        value={value}
        defaultValue={defaultValue}
        type="text"
        placeholder={placeholder}
        onChange={e => onChange?.(e.target.value)}
        name={name}
        id={id}
        onKeyDown={onEnterPress}
        className="flex-1 border-none placeholder:text-gray-500 placeholder:text-sm outline-none focus:ring-0 p-0 focus:border-none focus:shadow-none shadow-none focus-visible:border-none focus-visible:ring-0"
      />
    </form>
  );
};

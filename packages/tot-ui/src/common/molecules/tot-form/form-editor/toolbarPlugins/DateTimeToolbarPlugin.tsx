'use client';

import { LexicalEditor } from 'lexical';
import { DropDownItem } from '../ui/Dropdown';
import { Calendar } from 'lucide-react';
import { INSERT_DATETIME_COMMAND } from '../extendedTotPlugin/ExtendDateTimePlugin';

interface DateToolbarPluginProps {
  activeEditor: LexicalEditor;
  className?: string;
  isDropdown?: boolean;
}

export const DateToolbarPlugin = ({ activeEditor, className = '', isDropdown }: DateToolbarPluginProps) => {
  const handleInsertDateTime = () => {
    const dateTime = new Date();
    dateTime.setHours(0, 0, 0, 0);
    activeEditor.dispatchCommand(INSERT_DATETIME_COMMAND, {
      dateTime,
    });
  };

  if (isDropdown) {
    return (
      <DropDownItem onClick={handleInsertDateTime} className={`item space-x-2 ${className}`}>
        <i className="icon calendar" />
        <span className="text">Date</span>
      </DropDownItem>
    );
  }
  return (
    <button
      onClick={handleInsertDateTime}
      className={`item space-x-2 ${className}`}
      type="button"
      aria-label="Insert image"
      title="Insert Date"
    >
      <Calendar className="w-4 h-4 cursor-pointer" />
    </button>
  );
};

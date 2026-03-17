'use client';

import { LexicalEditor } from 'lexical';
import { DropDownItem } from '../ui/Dropdown';
import { Minus } from 'lucide-react';
import { INSERT_HORIZONTAL_RULE_COMMAND } from '@lexical/react/LexicalHorizontalRuleNode';

interface DividerToolbarPluginProps {
  activeEditor: LexicalEditor;
  asDropdownItem?: boolean;
  className?: string;

}

export const HorizontalRuleToolbarPlugin = ({
  activeEditor,
  asDropdownItem = false,
  className = '',
}: DividerToolbarPluginProps) => {
  const handleInsertHorizontalRule = () => {
    activeEditor.dispatchCommand(INSERT_HORIZONTAL_RULE_COMMAND, undefined);
  };


  if (asDropdownItem) {
    return (
      <>
          <DropDownItem 
            onClick={handleInsertHorizontalRule} 
            className={`item ${className}`}
          >
            <Minus className="w-4 h-4" />
            <span className="text">Horizontal Rule</span>
          </DropDownItem>
      </>
    );
  }

  return (
    <div className="flex gap-1">
        <button
          onClick={handleInsertHorizontalRule}
          className={`toolbar-item ${className}`}
          type="button"
          aria-label="Insert Horizontal Rule"
          title="Horizontal Rule"
        >
          <Minus className="w-4 h-4" />
        </button>

    </div>
  );
};

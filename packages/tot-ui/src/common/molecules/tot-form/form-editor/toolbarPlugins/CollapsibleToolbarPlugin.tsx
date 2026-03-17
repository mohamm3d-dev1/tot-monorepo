'use client';

import type { JSX } from 'react';
import { LexicalEditor } from 'lexical';
import { ChevronRight } from 'lucide-react'; // Optional: use any other icon you prefer
import { INSERT_COLLAPSIBLE_COMMAND } from '../lexical-editor/plugins/CollapsiblePlugin';
import { DropDownItem } from '../ui/Dropdown';

interface CollapsibleToolbarPluginProps {
  activeEditor: LexicalEditor;
  asDropdownItem?: boolean;
  className?: string;
}

export const CollapsibleToolbarPlugin = ({
  activeEditor,
  asDropdownItem = false,
  className = '',
}: CollapsibleToolbarPluginProps): JSX.Element => {
  const handleInsertCollapsible = () => {
    activeEditor.dispatchCommand(INSERT_COLLAPSIBLE_COMMAND, undefined);
  };

  if (asDropdownItem) {
    return (
      <DropDownItem
        onClick={handleInsertCollapsible}
        className={`item ${className}`}
      >
        <i className="icon caret-right" />
        <span className="text">Collapsible container</span>
      </DropDownItem>
    );
  }

  return (
    <button
      onClick={handleInsertCollapsible}
      className={`toolbar-item ${className}`}
      type="button"
      aria-label="Insert collapsible container"
      title="Insert collapsible container"
    >
      <ChevronRight className="w-4 h-4" />
    </button>
  );
};

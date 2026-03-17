'use client';
import type { JSX } from 'react';
import { useCallback } from 'react';
import { LexicalEditor } from 'lexical';

import { DropDownItem } from '../ui/Dropdown';
import { SHORTCUTS } from '../lexical-editor/plugins/ShortcutsPlugin/shortcuts';
import { formatNumberedList } from '../lexical-editor/plugins/ToolbarPlugin/utils';
import { FileDigit } from 'lucide-react';

interface NumberedListToolbarPluginProps {
  editor: LexicalEditor;
  asDropdownItem?: boolean;
  blockType: string;
  isEditable:boolean;
  className?: string;
}

export const NumberedListToolbarPlugin = ({
  editor,
  asDropdownItem = false,
  blockType,
  isEditable,
  className = '',
}: NumberedListToolbarPluginProps): JSX.Element => {
  
  

  const content = (
    <>
      <div className="icon-text-container">
        <i className="icon numbered-list" />
        <span className="text">Numbered List</span>
      </div>
      <span className="shortcut">{SHORTCUTS.NUMBERED_LIST}</span>
    </>
  );

  if (asDropdownItem) {
    return (
      <DropDownItem
        className={`item wide ${blockType === 'number' ? 'active dropdown-item-active' : ''} ${className}`}
        onClick={()=> formatNumberedList(editor,blockType)}
      >
        {content}
      </DropDownItem>
    );
  }

  return (
    <button
    disabled={!isEditable}
      className={`toolbar-item spaced ${(blockType === 'number' && isEditable) ? 'active' : ''} ${!isEditable && 'not-editable'} ${className}`}
      onClick={()=> formatNumberedList(editor,blockType)}
      type="button"
      aria-label="Insert Numbered List"
      title={`Insert numbered list (${SHORTCUTS.NUMBERED_LIST})`}
    >
      <FileDigit className="w-4 h-4"/>
    </button>
  );
};

'use client';
import type { JSX } from 'react';
import { useCallback, useEffect, useState } from 'react';
import { LexicalEditor } from 'lexical';

import { SHORTCUTS } from '../lexical-editor/plugins/ShortcutsPlugin/shortcuts';
import { SquareCheck } from 'lucide-react';
import { formatCheckList, formatParagraph } from '../lexical-editor/plugins/ToolbarPlugin/utils';
import { INSERT_CHECK_LIST_COMMAND } from '@lexical/list';
import { useToolbarState } from '../lexical-editor/context/ToolbarContext';
import { DropDownItem } from '../ui/Dropdown';

interface CheckListToolbarPluginProps {
  editor: LexicalEditor;
  asDropdownItem?: boolean;
  blockType: string;
  className?: string;
  isEditable: boolean;
}

export const CheckListToolbarPlugin = ({
  editor,
  asDropdownItem = false,
  blockType,
  isEditable,
  className = '',
}: CheckListToolbarPluginProps): JSX.Element => {
  const { toolbarState } = useToolbarState();

  if (asDropdownItem) {
    return (
      <DropDownItem
        className={`item wide ${toolbarState?.blockType === 'check' ? 'active dropdown-item-active' : ''} ${className}`}
        onClick={() => {
          formatCheckList(editor, toolbarState?.blockType)
          editor.focus();
        }}
      >
        <div className="icon-text-container">
          <i className="icon check-list" />
          <span className="text">Check List</span>
        </div>
        <span className="shortcut">{SHORTCUTS.CHECK_LIST}</span>
      </DropDownItem>
    );
  }

  return (
    <div className="toolbar-item block-controls">
      <button
        disabled={!isEditable}
        className={`toolbar-item spaced ${toolbarState?.blockType === 'check' && isEditable ? 'active' : ''} ${!isEditable && 'not-editable'} ${className}`}
        onClick={() => formatCheckList(editor, toolbarState?.blockType)}
        type="button"
        aria-label="Insert Check List"
        title={`Insert check list (${SHORTCUTS.CHECK_LIST})`}
      >
        <SquareCheck className="w-4 h-4" />
      </button>
    </div>
  );
};

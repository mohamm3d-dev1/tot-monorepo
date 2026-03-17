'use client';
import type { JSX } from 'react';
import { LexicalEditor } from 'lexical';

import { SHORTCUTS } from '../lexical-editor/plugins/ShortcutsPlugin/shortcuts';
import { formatBulletList } from '../lexical-editor/plugins/ToolbarPlugin/utils';
import { EllipsisVertical } from 'lucide-react';
import { DropDownItem } from '../ui/Dropdown';

interface BubbleListToolbarPluginProps {
  editor: LexicalEditor;
  asDropdownItem?: boolean;
  blockType: string;
  isEditable:boolean;
  className?: string;
}

export const BubbleListToolbarPlugin = ({
  editor,
  asDropdownItem = false,
  blockType,
  isEditable,
  className = '',
}: BubbleListToolbarPluginProps): JSX.Element => {


  const content = (
    <>
      <div className="icon-text-container">
          <i className="icon bullet-list" />
          <span className="text">Bullet List</span>
        </div>
      <span className="shortcut">{SHORTCUTS.BULLET_LIST}</span>
    </>
  );

  if (asDropdownItem) {
    return (
      <DropDownItem
        className={`item wide ${blockType === 'bullet' ? 'active dropdown-item-active' : ''} ${className}`}
        onClick={()=> formatBulletList(editor,blockType)}
      >
        {content}
      </DropDownItem>
    );
  }

  return (
    <button
    disabled={!isEditable}
      className={`toolbar-item spaced ${(blockType === 'bullet' && isEditable) ? 'active' : ''} ${!isEditable && 'not-editable'} ${className}`}
      onClick={()=> formatBulletList(editor,blockType)}
      type="button"
      aria-label="Insert Numbered List"
      title={`Insert bubble list (${SHORTCUTS.BULLET_LIST})`}
    >
      <EllipsisVertical className="w-4 h-4"/>
    </button>
  );
};

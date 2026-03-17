'use client';
import type { JSX } from 'react';

import { useCallback, useEffect } from 'react';
import { $getSelection, $isRangeSelection, COMMAND_PRIORITY_CRITICAL, LexicalEditor, SELECTION_CHANGE_COMMAND } from 'lexical';
import { $isLinkNode, TOGGLE_LINK_COMMAND } from '@lexical/link';
import { sanitizeUrl } from '../lexical-editor/utils/url';
import { SHORTCUTS } from '../lexical-editor/plugins/ShortcutsPlugin/shortcuts';
import { useToolbarState } from '../lexical-editor/context/ToolbarContext';
import { getSelectedNode } from '../lexical-editor/utils/getSelectedNode';

interface LinkToolbarButtonProps {
  activeEditor: LexicalEditor;
  setIsLinkEditMode: (value: boolean) => void;
  isEditable:boolean;
}

export const LinkToolbarPlugin = ({
  activeEditor,
    isEditable,
  setIsLinkEditMode,
}: LinkToolbarButtonProps): JSX.Element => {
    const {toolbarState,updateToolbarState} = useToolbarState();

  const insertLink = useCallback(() => {
    if (!toolbarState.isLink) {
      setIsLinkEditMode(true);
      activeEditor.dispatchCommand(
        TOGGLE_LINK_COMMAND,
        sanitizeUrl('https://'),
      );
    } else {
      setIsLinkEditMode(false);
      activeEditor.dispatchCommand(TOGGLE_LINK_COMMAND, null);
    }
  }, [activeEditor, setIsLinkEditMode, toolbarState.isLink]);

  return (
    <button
    disabled={!isEditable}
      onClick={insertLink}
      className={
        'toolbar-item spaced ' + ((toolbarState.isLink && isEditable)  ? 'active' : '')
        +( !isEditable && 'not-editable')
      }
      aria-label="Insert link"
      title={`Insert link (${SHORTCUTS.INSERT_LINK})`}
      type="button"
    >
      <i className="format link" />
    </button>
  );
};

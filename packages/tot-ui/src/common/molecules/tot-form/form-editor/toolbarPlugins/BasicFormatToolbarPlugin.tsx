'use client';

import type { JSX } from 'react';
import { LexicalEditor } from 'lexical';
import { FORMAT_TEXT_COMMAND } from 'lexical';

import { SHORTCUTS } from '../lexical-editor/plugins/ShortcutsPlugin/shortcuts';
import { useToolbarState } from '../lexical-editor/context/ToolbarContext';

interface BasicFormatToolbarPluginProps {
  editor: LexicalEditor;
  isEditable: boolean;

}

export const BasicFormatToolbarPlugin = ({
  editor,
  isEditable,
  
}: BasicFormatToolbarPluginProps): JSX.Element => {
    const {toolbarState} = useToolbarState();
  return (
    <>
      <button
        disabled={!isEditable}
        onClick={() => {
          editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'bold');
        }}
        className={`toolbar-item spaced ${toolbarState.isBold ? 'active' : ''}`}
        title={`Bold (${SHORTCUTS.BOLD})`}
        type="button"
        aria-label={`Format text as bold. Shortcut: ${SHORTCUTS.BOLD}`}
      >
        <i className="format bold" />
      </button>

      <button
        disabled={!isEditable}
        onClick={() => {
          editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'italic');
        }}
        className={`toolbar-item spaced ${toolbarState.isItalic ? 'active' : ''}`}
        title={`Italic (${SHORTCUTS.ITALIC})`}
        type="button"
        aria-label={`Format text as italics. Shortcut: ${SHORTCUTS.ITALIC}`}
      >
        <i className="format italic" />
      </button>

      <button
        disabled={!isEditable}
        onClick={() => {
          editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'underline');
        }}
        className={`toolbar-item spaced ${toolbarState.isUnderline ? 'active' : ''}`}
        title={`Underline (${SHORTCUTS.UNDERLINE})`}
        type="button"
        aria-label={`Format text as underlined. Shortcut: ${SHORTCUTS.UNDERLINE}`}
      >
        <i className="format underline" />
      </button>
    </>
  );
};

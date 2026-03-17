'use client';

import type { JSX } from 'react';
import { useCallback } from 'react';
import { $getSelection, LexicalEditor } from 'lexical';

import { DropDownItem } from '../ui/Dropdown';
import { SHORTCUTS } from '../lexical-editor/plugins/ShortcutsPlugin/shortcuts';
import { formatQuote } from '../lexical-editor/plugins/ToolbarPlugin/utils';
import { Quote } from 'lucide-react';
import { blockTypeToBlockName } from '../lexical-editor/context/ToolbarContext';
import { $createQuoteNode } from '@lexical/rich-text';
import { $setBlocksType } from '@lexical/selection';

interface QuoteToolbarPluginProps {
  editor: LexicalEditor;
  asDropdownItem?: boolean;
  blockType: keyof typeof blockTypeToBlockName;
  className?: string;
  isEditable:boolean;
}

export const QuoteToolbarPlugin = ({
  editor,
  asDropdownItem = false,
  blockType,
  isEditable,
  className = '',
}: QuoteToolbarPluginProps): JSX.Element => {
  const formatQuote = () => {
    if (blockType === 'quote') {
      editor.update(() => {
        const selection = $getSelection();
        $setBlocksType(selection, () => $createQuoteNode());
      });
    }
  };

  const content = (
    <>
      <div className="icon-text-container">
        <i className="icon quote" />
        <span className="text">Quote</span>
      </div>
      <span className="shortcut">{SHORTCUTS.QUOTE}</span>
    </>
  );

  if (asDropdownItem) {
    return (
      <DropDownItem
        className={`item wide ${blockType === 'quote' ? 'active dropdown-item-active' : ''} ${className}`}
        onClick={formatQuote}
      >
        {content}
      </DropDownItem>
    );
  }

  return (
    <button
      disabled={!isEditable}
      className={`toolbar-item spaced ${(blockType === 'quote' && isEditable) ? 'active' : ''} ${!isEditable && 'not-editable'}  ${className}`}
      onClick={formatQuote}
      type="button"
      aria-label="Insert Quote Block"
      title={`Insert quote (${SHORTCUTS.QUOTE})`}
    >
      <Quote className="w-4 h-4" />
    </button>
  );
};

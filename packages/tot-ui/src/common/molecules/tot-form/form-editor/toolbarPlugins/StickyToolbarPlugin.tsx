'use client';

import type { JSX } from 'react';
import { useCallback } from 'react';
import { LexicalEditor } from 'lexical';
import { DropDownItem } from '../ui/Dropdown';
import useModal from '../lexical-editor/hooks/useModal';
import { $getRoot } from 'lexical';
import { StickyNote } from 'lucide-react';
import { $createStickyNode } from '../lexical-editor/nodes/StickyNode';

interface StickyToolbarPluginProps {
  activeEditor: LexicalEditor;
  asDropdownItem?: boolean;
  className?: string;
}

export const StickyToolbarPlugin = ({
  activeEditor,
  asDropdownItem = false,
  className = ''
}: StickyToolbarPluginProps): JSX.Element => {
  const [modal] = useModal();

  const insertStickyNote = useCallback(() => {
    activeEditor.update(() => {
      const root = $getRoot();
      const stickyNode = $createStickyNode(0, 0); 
      root.append(stickyNode);
    });
  }, [activeEditor]);

  if (asDropdownItem) {
    return (
      <DropDownItem onClick={insertStickyNote} className={`item ${className}`}>
        <i className="icon sticky" />
        <span className="text">Sticky Note</span>
      </DropDownItem>
    );
  }

  return (
    <>
      <button
        onClick={insertStickyNote}
        className={`toolbar-item ${className}`}
        type="button"
        aria-label="Insert sticky note"
        title="Insert sticky note"
      >
        <StickyNote className='w-4 h-4' />
      </button>

      {modal}
    </>
  );
};

"use client";
import type { JSX } from 'react';
import { useCallback } from 'react';
import { LexicalEditor } from 'lexical';
import { ExtendedInsertImageDialog } from '../extendedTotPlugin/ExtendImagePlugin';
import useModal from '../lexical-editor/hooks/useModal';
import { DropDownItem } from '../ui/Dropdown';
interface ImageToolbarPluginProps {
  activeEditor: LexicalEditor;
  asDropdownItem?: boolean;
  className?: string;
}

export const ImageToolbarPlugin = ({
  activeEditor,
  asDropdownItem = false,
  className = ''
}: ImageToolbarPluginProps) => {
    const [modal, showModal] = useModal();
  const handleImageInsert = useCallback((e:React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    showModal('Insert Image', (onClose) => (
      <ExtendedInsertImageDialog
        activeEditor={activeEditor}
        onClose={onClose}
      />
    ));
  }, [activeEditor, showModal]);
 if (asDropdownItem) {
    return (
      <>
        <DropDownItem
          onClick={handleImageInsert}
          className={`item space-x-2 ${className}`}
        >
          <i className="icon image" />
        <span className="text">Image</span>
        </DropDownItem>
        {modal}
      </>
    );
  }
  return (
   <>
      <button
      onClick={handleImageInsert}
      className={`toolbar-item ${className}`}
      type="button"
      aria-label="Insert image"
      title="Insert image"
    >
      <i className="icon image" />
    </button>

    {modal}
   </>
  );
};
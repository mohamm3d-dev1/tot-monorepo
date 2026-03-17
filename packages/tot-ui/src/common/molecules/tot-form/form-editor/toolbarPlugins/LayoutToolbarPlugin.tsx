'use client';

import type { JSX } from 'react';
import { useCallback } from 'react';
import { LexicalEditor } from 'lexical';
import { DropDownItem } from '../ui/Dropdown';
import useModal from '../lexical-editor/hooks/useModal';
import { LayoutTemplate } from 'lucide-react'; // Optional: Replace with your preferred icon
import InsertLayoutDialog from '../extendedTotPlugin/ExtendLayoutPlugin/ExtendInsertLayoutDialog';

interface LayoutToolbarPluginProps {
  activeEditor: LexicalEditor;
  asDropdownItem?: boolean;
  className?: string;
}

export const LayoutToolbarPlugin = ({
  activeEditor,
  asDropdownItem = false,
  className = '',
}: LayoutToolbarPluginProps): JSX.Element => {
  const [modal, showModal] = useModal();

  const handleLayoutInsert = useCallback((e:React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    showModal('Insert Columns Layout', (onClose) => (
      <InsertLayoutDialog
        activeEditor={activeEditor}
        onClose={onClose}
      />
    ));
  }, [activeEditor, showModal]);

  const handleModalContentClick = useCallback((e: React.MouseEvent) => {
      e.stopPropagation();
    }, []);

  if (asDropdownItem) {
    return (
      <>
        <DropDownItem
          onClick={handleLayoutInsert}
          className={`item ${className}`}
        >
          <i className="icon columns" />
          <span className="text">Columns Layout</span>
        </DropDownItem>
       {modal && (
          <div onClick={handleModalContentClick}>
            {modal}
          </div>
        )}
      </>
    );
  }

  return (
    <>
      <button
        onClick={handleLayoutInsert}
        className={`toolbar-item ${className}`}
        type="button"
        aria-label="Insert Columns Layout"
        title="Insert Columns Layout"
      >
        <LayoutTemplate className="w-4 h-4" />
      </button>
      {modal}
    </>
  );
};

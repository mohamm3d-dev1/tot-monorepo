'use client';

import type { JSX } from 'react';
import React, { useCallback } from 'react';
import { LexicalEditor } from 'lexical';
import useModal from '../lexical-editor/hooks/useModal';
import { InsertTableDialog } from '../lexical-editor/plugins/TablePlugin';
import { DropDownItem } from '../ui/Dropdown';

interface TableToolbarPluginProps {
  activeEditor: LexicalEditor;
  asDropdownItem?: boolean;
  className?: string;
}

export const TableToolbarPlugin = ({
  activeEditor,
  asDropdownItem = false,
  className = '',
}: TableToolbarPluginProps): JSX.Element => {
  const [modal, showModal] = useModal();
  const handleTableInsert = useCallback((e:React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    showModal('Insert Table', onClose => <InsertTableDialog activeEditor={activeEditor} onClose={onClose} />);
  }, [activeEditor, showModal]);

  const handleModalContentClick = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
  }, []);


  if (asDropdownItem) {
    return (
      <>
        <DropDownItem onClick={handleTableInsert} className={`item ${className}`}>
          <i className="icon table" />
          <span className="text">Table</span>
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
        onClick={handleTableInsert}
        className={`toolbar-item ${className}`}
        type="button"
        aria-label="Insert table"
        title="Insert table"
      >
        <i className="icon table" />
      </button>
      {modal}
    </>
  );
};

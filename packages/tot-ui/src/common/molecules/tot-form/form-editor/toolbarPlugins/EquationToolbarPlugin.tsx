'use client';

import type { JSX } from 'react';
import { LexicalEditor } from 'lexical';
import { DropDownItem } from '../ui/Dropdown';
import useModal from '../lexical-editor/hooks/useModal';
import { useCallback } from 'react';
import { InsertEquationDialog } from '../lexical-editor/plugins/EquationsPlugin';
import { Sigma } from 'lucide-react';

interface EquationToolbarPluginProps {
  activeEditor: LexicalEditor;
  asDropdownItem?: boolean;
  className?: string;
}

export const EquationToolbarPlugin = ({
  activeEditor,
  asDropdownItem = false,
  className = '',
}: EquationToolbarPluginProps): JSX.Element => {
  const [modal, showModal] = useModal();

  const openEquationModal = useCallback(() => {
    showModal('Insert Equation', (onClose) => (
      <InsertEquationDialog activeEditor={activeEditor} onClose={onClose} />
    ));
  }, [activeEditor, showModal]);

  if (asDropdownItem) {
    return (
      <>
        <DropDownItem onClick={openEquationModal} className={`item ${className}`}>
          <i className="icon equation" />
          <span className="text">Equation</span>
        </DropDownItem>
        {modal}
      </>
    );
  }

  return (
    <>
      <button
        onClick={openEquationModal}
        className={`toolbar-item ${className}`}
        type="button"
        aria-label="Insert equation"
        title="Insert equation"
      >
        <Sigma className='w-4 h-4' />
      </button>
      {modal}
    </>
  );
};

'use client';

import type { JSX } from 'react';
import { LexicalEditor } from 'lexical';
import { DropDownItem } from '../ui/Dropdown';
import useModal from '../lexical-editor/hooks/useModal';
import { useCallback } from 'react';
import { Vote } from 'lucide-react';
import { InsertPollDialog } from '../lexical-editor/plugins/PollPlugin';

interface PollToolbarPluginProps {
  activeEditor: LexicalEditor;
  asDropdownItem?: boolean;
  className?: string;
}

export const PollToolbarPlugin = ({
  activeEditor,
  asDropdownItem = false,
  className = '',
}: PollToolbarPluginProps): JSX.Element => {
  const [modal, showModal] = useModal();

  const openPollModal = useCallback(() => {
    showModal('Insert Poll', (onClose) => (
      <InsertPollDialog activeEditor={activeEditor} onClose={onClose} />
    ));
  }, [activeEditor, showModal]);

  if (asDropdownItem) {
    return (
      <>
        <DropDownItem onClick={openPollModal} className={`item ${className}`}>
          <i className="icon poll" />
          <span className="text">Poll</span>
        </DropDownItem>
        {modal}
      </>
    );
  }

  return (
    <>
      <button
        onClick={openPollModal}
        className={`toolbar-item ${className}`}
        type="button"
        aria-label="Insert poll"
        title="Insert poll"
      >
        <Vote className='w-4 h-4' />
      </button>
      {modal}
    </>
  );
};

'use client';

import { LexicalEditor } from 'lexical';
import { INSERT_PAGE_BREAK } from '../lexical-editor/plugins/PageBreakPlugin';
import { DropDownItem } from '../ui/Dropdown';
import { SquareScissors } from 'lucide-react';

interface PageBreakToolbarPluginProps {
  activeEditor: LexicalEditor;
  asDropdownItem?: boolean;
  className?: string;
}

const PageBreakToolbarPlugin = ({
  activeEditor,
  asDropdownItem = false,
  className = '',
}: PageBreakToolbarPluginProps) => {
  const handleInsertPageBreak = () => {
    activeEditor.dispatchCommand(INSERT_PAGE_BREAK, undefined);
  };
  if (asDropdownItem) {
    return (
      <DropDownItem onClick={handleInsertPageBreak} className="item">
        <i className="icon page-break" />
        <span className="text">Page Break</span>
      </DropDownItem>
    );
  }
  return <>
     <button
            onClick={handleInsertPageBreak}
            className={`toolbar-item ${className}`}
            type="button"
            aria-label="Page Break"
            title="Insert Page Break"
          >
            <SquareScissors className='w-4 h-4' />
          </button>
  </>;
};

export default PageBreakToolbarPlugin;

import React from 'react';
import { DropDownItem } from '../ui/Dropdown';
import { LexicalEditor } from 'lexical';
import { INSERT_EXCALIDRAW_COMMAND } from '../extendedTotPlugin/ExtendExcalidrawPlugin';
import { Brush } from 'lucide-react';

interface ExcalidrawToolbarPluginProps {
  activeEditor: LexicalEditor;
  asDropdownItem?: boolean;
  className?: string;
}

const ExcalidrawToolbarPlugin = ({
  activeEditor,
  asDropdownItem = false,
  className = '',
}: ExcalidrawToolbarPluginProps) => {
  const handleInsertExclidraw = (event: React.MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    activeEditor.dispatchCommand(INSERT_EXCALIDRAW_COMMAND, undefined);
  };
  if (asDropdownItem) {
    return (
      <DropDownItem onClick={handleInsertExclidraw} className="item">
        <i className="icon diagram-2" />
        <span className="text">Excalidraw</span>
      </DropDownItem>
    );
  }
  return <>
<button
      onClick={handleInsertExclidraw}
      className={`toolbar-item ${className}`}
      type="button"
      aria-label="Excalidraw"
      title="Excalidraw"
    >
       <Brush className='w-4 h-4' />
    </button>
    
  </>;
};

export default ExcalidrawToolbarPlugin;

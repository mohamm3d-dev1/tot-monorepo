'use client';

import { $getSelection, $isRangeSelection, LexicalEditor } from 'lexical';
import { Heading1, Heading2, Heading3 } from 'lucide-react';
import { SHORTCUTS } from '../lexical-editor/plugins/ShortcutsPlugin/shortcuts';
import { $setBlocksType } from '@lexical/selection';
import { $createHeadingNode, HeadingTagType } from '@lexical/rich-text';
import { blockTypeToBlockName } from '../lexical-editor/context/ToolbarContext';
import {  formatParagraph } from '../lexical-editor/plugins/ToolbarPlugin/utils';
import { dropDownActiveClass } from '../helpers/helper';
import DropDown, { DropDownItem } from '../ui/Dropdown';

interface HeadingToolbarPluginProps {
  editor: LexicalEditor;
  asDropdownItem?: boolean;
  className?: string;
  blockType:keyof typeof blockTypeToBlockName;
  isEditable:boolean;
}



export const HeadingToolbarPlugin = ({
  editor,
  asDropdownItem = false,
  className = '',
  blockType,
  isEditable
}: HeadingToolbarPluginProps) => {

  
     const formatHeading = (
      headingSize: HeadingTagType,
    ) => {
        editor.update(() => {
          const selection = $getSelection();
          $setBlocksType(selection, () => $createHeadingNode(headingSize));
        });
      
    };

  if (asDropdownItem) {
    return (
      <>
       <DropDownItem
            className={
              'item wide ' + dropDownActiveClass(blockType === 'paragraph')
            }
            onClick={() => formatParagraph(editor)}>
            <div className="icon-text-container">
              <i className="icon paragraph" />
              <span className="text">Normal</span>
            </div>
            <span className="shortcut">{SHORTCUTS.NORMAL}</span>
          </DropDownItem>
        <DropDownItem
          className={'item wide ' + dropDownActiveClass(blockType === 'h1')}
          onClick={() => formatHeading( 'h1')}
        >
          <div className="icon-text-container">
            <Heading1 className="w-4 h-4" />
            <span className="text">Heading 1</span>
          </div>
          <span className="shortcut">{SHORTCUTS.HEADING1}</span>
        </DropDownItem>
        <DropDownItem
          className={'item wide ' + dropDownActiveClass(blockType === 'h2')}
          onClick={() => formatHeading('h2')}
        >
          <div className="icon-text-container">
            <Heading2 className="w-4 h-4" />
            <span className="text">Heading 2</span>
          </div>
          <span className="shortcut">{SHORTCUTS.HEADING2}</span>
        </DropDownItem>
        <DropDownItem
          className={'item wide ' + dropDownActiveClass(blockType === 'h3')}
          onClick={() => formatHeading('h3')}
        >
          <div className="icon-text-container">
            <Heading3 className="w-4 h-4" />
            <span className="text">Heading 3</span>
          </div>
          <span className="shortcut">{SHORTCUTS.HEADING3}</span>
        </DropDownItem>
      </>
    );
  }

  return (
    <DropDown
          disabled={!isEditable}
          buttonClassName="toolbar-item block-controls"
          buttonIconClassName={'icon block-type ' + blockType}
          buttonLabel={blockTypeToBlockName[blockType]}
          buttonAriaLabel="Formatting options for text style">
          <DropDownItem
            className={
              'item wide ' + dropDownActiveClass(blockType === 'paragraph')
            }
            onClick={() => formatParagraph(editor)}>
            <div className="icon-text-container">
              <i className="icon paragraph" />
              <span className="text">Normal</span>
            </div>
            <span className="shortcut">{SHORTCUTS.NORMAL}</span>
          </DropDownItem>
    
          <DropDownItem
            className={'item wide ' + dropDownActiveClass(blockType === 'h1')}
            onClick={() => formatHeading('h1')}>
            <div className="icon-text-container">
              <i className="icon h1" />
              <span className="text">Heading 1</span>
            </div>
            <span className="shortcut">{SHORTCUTS.HEADING1}</span>
          </DropDownItem>
          <DropDownItem
            className={'item wide ' + dropDownActiveClass(blockType === 'h2')}
            onClick={() => formatHeading('h2')}>
            <div className="icon-text-container">
              <i className="icon h2" />
              <span className="text">Heading 2</span>
            </div>
            <span className="shortcut">{SHORTCUTS.HEADING2}</span>
          </DropDownItem>
          <DropDownItem
            className={'item wide ' + dropDownActiveClass(blockType === 'h3')}
            onClick={() => formatHeading('h3')}>
            <div className="icon-text-container">
              <i className="icon h3" />
              <span className="text">Heading 3</span>
            </div>
            <span className="shortcut">{SHORTCUTS.HEADING3}</span>
          </DropDownItem>
    </DropDown>
  );
}; 
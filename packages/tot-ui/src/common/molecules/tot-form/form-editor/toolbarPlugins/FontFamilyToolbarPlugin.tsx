'use client';

import { useCallback } from 'react';
import { $getSelection, LexicalEditor } from 'lexical';
import { $patchStyleText } from '@lexical/selection';
import { useToolbarState } from '../lexical-editor/context/ToolbarContext';
import { dropDownActiveClass } from '../helpers/helper';
import DropDown, { DropDownItem } from '../ui/Dropdown';

interface FontFamilyToolbarPluginProps {
  editor: LexicalEditor;
  isEditable: boolean;
  style:string;
  className?: string;
}




const FONT_SIZE_OPTIONS: [string, string][] = [
  ['10px', '10px'],
  ['11px', '11px'],
  ['12px', '12px'],
  ['13px', '13px'],
  ['14px', '14px'],
  ['15px', '15px'],
  ['16px', '16px'],
  ['17px', '17px'],
  ['18px', '18px'],
  ['19px', '19px'],
  ['20px', '20px'],
];


const FONT_FAMILY_OPTIONS: [string, string][] = [
  ['Arial', 'Arial'],
  ['Courier New', 'Courier New'],
  ['Georgia', 'Georgia'],
  ['Times New Roman', 'Times New Roman'],
  ['Trebuchet MS', 'Trebuchet MS'],
  ['Verdana', 'Verdana'],
];

export const FontFamilyToolbarPlugin = ({
  editor,
  isEditable,
  className = '',
  style
}: FontFamilyToolbarPluginProps) => {
    const {toolbarState} = useToolbarState();
   const handleClick = useCallback(
      (option: string) => {
        editor.update(() => {
          const selection = $getSelection();
          if (selection !== null) {
            $patchStyleText(selection, {
              [style]: option,
            });
          }
        });
      },
      [editor, style],
    );


  const buttonAriaLabel =
    style === 'font-family'
      ? 'Formatting options for font family'
      : 'Formatting options for font size';


  return (
   <DropDown
         disabled={!isEditable}
         buttonClassName={'toolbar-item ' + style}
         buttonLabel={toolbarState.fontFamily}
         buttonIconClassName={
           style === 'font-family' ? 'icon block-type font-family' : ''
         }
         buttonAriaLabel={buttonAriaLabel}>
         {(style === 'font-family' ? FONT_FAMILY_OPTIONS : FONT_SIZE_OPTIONS).map(
           ([option, text]) => (
             <DropDownItem
               className={`item ${dropDownActiveClass(toolbarState.fontFamily === option)} ${
                 style === 'font-size' ? 'fontsize-item' : ''
               }`}
               onClick={() => handleClick(option)}
               key={option}>
               <span className="text">{text}</span>
             </DropDownItem>
           ),
         )}
       </DropDown>
  );
};
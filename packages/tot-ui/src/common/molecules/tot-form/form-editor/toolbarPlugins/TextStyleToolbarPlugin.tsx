'use client';

import type { JSX } from 'react';
import { LexicalEditor } from 'lexical';

import { SHORTCUTS } from '../lexical-editor/plugins/ShortcutsPlugin/shortcuts';
import { FORMAT_TEXT_COMMAND } from 'lexical';
import { clearFormatting } from '../lexical-editor/plugins/ToolbarPlugin/utils';
import { dropDownActiveClass } from '../helpers/helper';
import { useToolbarState } from '../lexical-editor/context/ToolbarContext';
import DropDown, { DropDownItem } from '../ui/Dropdown';

interface TextStyleToolbarPluginProps {
  editor: LexicalEditor;
  isEditable: boolean;
}

export const TextStyleToolbarPlugin = ({
  editor,
  isEditable,
}: TextStyleToolbarPluginProps): JSX.Element => {
    const {toolbarState} = useToolbarState();
  return (
    <DropDown
      disabled={!isEditable}
      buttonClassName="toolbar-item spaced"
      buttonLabel=""
      buttonAriaLabel="Formatting options for additional text styles"
      buttonIconClassName="icon dropdown-more"
    >
      <DropDownItem
        onClick={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'lowercase')}
        className={'item wide ' + dropDownActiveClass(toolbarState.isLowercase)}
        title="Lowercase"
        aria-label="Format text to lowercase"
      >
        <div className="icon-text-container">
          <i className="icon lowercase" />
          <span className="text">Lowercase</span>
        </div>
        <span className="shortcut">{SHORTCUTS.LOWERCASE}</span>
      </DropDownItem>

      <DropDownItem
        onClick={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'uppercase')}
        className={'item wide ' + dropDownActiveClass(toolbarState.isUppercase)}
        title="Uppercase"
        aria-label="Format text to uppercase"
      >
        <div className="icon-text-container">
          <i className="icon uppercase" />
          <span className="text">Uppercase</span>
        </div>
        <span className="shortcut">{SHORTCUTS.UPPERCASE}</span>
      </DropDownItem>

      <DropDownItem
        onClick={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'capitalize')}
        className={'item wide ' + dropDownActiveClass(toolbarState.isCapitalize)}
        title="Capitalize"
        aria-label="Format text to capitalize"
      >
        <div className="icon-text-container">
          <i className="icon capitalize" />
          <span className="text">Capitalize</span>
        </div>
        <span className="shortcut">{SHORTCUTS.CAPITALIZE}</span>
      </DropDownItem>

      <DropDownItem
        onClick={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'strikethrough')}
        className={'item wide ' + dropDownActiveClass(toolbarState.isStrikethrough)}
        title="Strikethrough"
        aria-label="Format text with a strikethrough"
      >
        <div className="icon-text-container">
          <i className="icon strikethrough" />
          <span className="text">Strikethrough</span>
        </div>
        <span className="shortcut">{SHORTCUTS.STRIKETHROUGH}</span>
      </DropDownItem>

      <DropDownItem
        onClick={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'subscript')}
        className={'item wide ' + dropDownActiveClass(toolbarState.isSubscript)}
        title="Subscript"
        aria-label="Format text with a subscript"
      >
        <div className="icon-text-container">
          <i className="icon subscript" />
          <span className="text">Subscript</span>
        </div>
        <span className="shortcut">{SHORTCUTS.SUBSCRIPT}</span>
      </DropDownItem>

      <DropDownItem
        onClick={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'superscript')}
        className={'item wide ' + dropDownActiveClass(toolbarState.isSuperscript)}
        title="Superscript"
        aria-label="Format text with a superscript"
      >
        <div className="icon-text-container">
          <i className="icon superscript" />
          <span className="text">Superscript</span>
        </div>
        <span className="shortcut">{SHORTCUTS.SUPERSCRIPT}</span>
      </DropDownItem>

      <DropDownItem
        onClick={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'highlight')}
        className={'item wide ' + dropDownActiveClass(toolbarState.isHighlight)}
        title="Highlight"
        aria-label="Format text with a highlight"
      >
        <div className="icon-text-container">
          <i className="icon highlight" />
          <span className="text">Highlight</span>
        </div>
      </DropDownItem>

      <DropDownItem
        onClick={() => clearFormatting(editor)}
        className="item wide"
        title="Clear text formatting"
        aria-label="Clear all text formatting"
      >
        <div className="icon-text-container">
          <i className="icon clear" />
          <span className="text">Clear Formatting</span>
        </div>
        <span className="shortcut">{SHORTCUTS.CLEAR_FORMATTING}</span>
      </DropDownItem>
    </DropDown>
  );
};

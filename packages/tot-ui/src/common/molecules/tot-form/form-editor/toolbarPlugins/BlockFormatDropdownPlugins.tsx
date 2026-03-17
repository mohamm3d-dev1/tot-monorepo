"use client";

import React from 'react';
import DropDown from '../ui/Dropdown';
import { TOOLBAR_PLUGIN_MAP } from '../helpers/toolbarPluginMap';
import { blockTypeToBlockName } from '../lexical-editor/context/ToolbarContext';
import { ToolbarPluginType } from '../helpers/types';
import { LexicalEditor } from 'lexical';

interface BlockFormatDropdownProps {
  plugins: ToolbarPluginType[];
  isEditable: boolean;
  settings: any;
  blockType: keyof typeof blockTypeToBlockName;
  editor: LexicalEditor;
}

export const BlockFormatDropdownPlugins = ({
  plugins,
  isEditable,
  settings,
  blockType,
  editor,
}: BlockFormatDropdownProps) => (
  <DropDown
    disabled={!isEditable}
    buttonClassName="toolbar-item block-controls"
    buttonIconClassName={'icon block-type ' + blockType}
    buttonLabel={blockTypeToBlockName[blockType]}
    buttonAriaLabel="Formatting options for text style"
  >
    {plugins.map(pluginType => (
      <React.Fragment key={pluginType}>
        {TOOLBAR_PLUGIN_MAP[pluginType](editor, isEditable, {
          ...settings,
          blockType,
          asDropdownItem: true,
        })}
      </React.Fragment>
    ))}
  </DropDown>
);
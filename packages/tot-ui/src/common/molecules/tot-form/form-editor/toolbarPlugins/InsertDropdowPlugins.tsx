"use client";

import React from 'react';
import DropDown from '../ui/Dropdown';
import { TOOLBAR_PLUGIN_MAP } from '../helpers/toolbarPluginMap';
import { ToolbarPluginType } from '../helpers/types';
import { LexicalEditor } from 'lexical';

interface InsertDropdownProps {
  plugins: ToolbarPluginType[];
  isEditable: boolean;
  settings: any;
  editor: LexicalEditor;
}

export const InsertDropdownPlugins = ({ plugins, isEditable, settings, editor }: InsertDropdownProps) => (
  <DropDown
    disabled={!isEditable}
    buttonClassName="toolbar-item spaced"
    buttonLabel="Insert"
    buttonAriaLabel="Insert specialized editor node"
    buttonIconClassName="icon plus"
  >
    {plugins.map(pluginType => (
      <React.Fragment key={pluginType}>
        {TOOLBAR_PLUGIN_MAP[pluginType](editor, isEditable, {
          ...settings,
          isDropdownItem: true,
        })}
      </React.Fragment>
    ))}
  </DropDown>
);
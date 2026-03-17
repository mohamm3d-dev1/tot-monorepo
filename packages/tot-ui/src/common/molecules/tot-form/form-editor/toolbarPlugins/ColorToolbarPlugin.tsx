'use client';

import React, { useCallback, type JSX } from 'react';
import { $getSelection, LexicalEditor } from 'lexical';
import { useToolbarState } from '../lexical-editor/context/ToolbarContext';
import { $patchStyleText } from '@lexical/selection';
import DropdownColorPicker from '../ui/DropdownColorPicker';

interface ColorToolbarPluginProps {
  isEditable: boolean;
  activeEditor: LexicalEditor;
}

const ColorToolbarPlugin = ({ isEditable, activeEditor }: ColorToolbarPluginProps): JSX.Element => {
  const { toolbarState } = useToolbarState();

  const applyStyleText = useCallback(
    (styles: Record<string, string>, skipHistoryStack?: boolean) => {
      activeEditor.update(
        () => {
          const selection = $getSelection();
          if (selection !== null) {
            $patchStyleText(selection, styles);
          }
        },
        skipHistoryStack ? { tag: 'historic' } : {},
      );
    },
    [activeEditor],
  );

  const onFontColorSelect = useCallback(
    (value: string, skipHistoryStack: boolean) => {
      applyStyleText({ color: value }, skipHistoryStack);
    },
    [applyStyleText],
  );

  const onBgColorSelect = useCallback(
    (value: string, skipHistoryStack: boolean) => {
      applyStyleText({ 'background-color': value }, skipHistoryStack);
    },
    [applyStyleText],
  );

  return (
    <>
      <DropdownColorPicker
        disabled={!isEditable}
        buttonClassName="toolbar-item color-picker"
        buttonAriaLabel="Formatting text color"
        buttonIconClassName="icon font-color"
        color={toolbarState.fontColor}
        onChange={onFontColorSelect}
        title="Text color"
      />
      <DropdownColorPicker
        disabled={!isEditable}
        buttonClassName="toolbar-item color-picker"
        buttonAriaLabel="Formatting background color"
        buttonIconClassName="icon bg-color"
        color={toolbarState.bgColor}
        onChange={onBgColorSelect}
        title="Background color"
      />
    </>
  );
};

export default React.memo(ColorToolbarPlugin);

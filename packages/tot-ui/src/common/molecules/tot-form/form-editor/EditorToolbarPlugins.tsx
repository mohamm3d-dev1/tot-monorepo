/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 */

import type { JSX } from 'react';

import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import { LexicalErrorBoundary } from '@lexical/react/LexicalErrorBoundary';
import { RichTextPlugin } from '@lexical/react/LexicalRichTextPlugin';

import { useLexicalEditable } from '@lexical/react/useLexicalEditable';
import { CAN_USE_DOM, mergeRegister } from '@lexical/utils';
import * as React from 'react';
import { useEffect, useState } from 'react';

import { useSettings } from './lexical-editor/context/SettingsContext';
import { useSharedHistoryContext } from './lexical-editor/context/SharedHistoryContext';

import ContentEditable from './lexical-editor/ui/ContentEditable';
import ToolbarPlugin from './toolbarPlugins/ToolbarPlugin';
import { ToolbarPluginKeyArray } from './helpers/types';

const skipCollaborationInit =
  // @ts-expect-error : legacy API mismatch
  window.parent != null && window.parent.frames.right === window;

export default function EditorToolbarPlugin({ toolbar }: { toolbar?: ToolbarPluginKeyArray }): JSX.Element {
  const { historyState } = useSharedHistoryContext();
  const {
    settings: {
      isCodeHighlighted,
      isCodeShiki,
      isCollab,
      isAutocomplete,
      isMaxLength,
      isCharLimit,
      hasLinkAttributes,
      isCharLimitUtf8,
      isRichText,
      showTreeView,
      showTableOfContents,
      shouldUseLexicalContextMenu,
      shouldPreserveNewLinesInMarkdown,
      tableCellMerge,
      tableCellBackgroundColor,
      tableHorizontalScroll,
      shouldAllowHighlightingWithBrackets,
      selectionAlwaysOnDisplay,
      listStrictIndent,
    },
  } = useSettings();
  
  const placeholder = isCollab
    ? 'Enter some collaborative rich text...'
    : isRichText
      ? 'Enter some rich text...'
      : 'Enter some plain text...';
  const [floatingAnchorElem, setFloatingAnchorElem] = useState<HTMLDivElement | null>(null);
  const [isSmallWidthViewport, setIsSmallWidthViewport] = useState<boolean>(false);
  const [editor] = useLexicalComposerContext();
  const [activeEditor, setActiveEditor] = useState(editor);
  const [isLinkEditMode, setIsLinkEditMode] = useState<boolean>(false);

  const mergedSettings = {
    isCodeHighlighted,
    isCodeShiki,
    isCollab,
    isAutocomplete,
    isMaxLength,
    isCharLimit,
    hasLinkAttributes,
    isCharLimitUtf8,
    isRichText,
    skipCollaborationInit,
    showTreeView,
    showTableOfContents,
    shouldUseLexicalContextMenu,
    shouldPreserveNewLinesInMarkdown,
    tableCellMerge,
    tableCellBackgroundColor,
    tableHorizontalScroll,
    shouldAllowHighlightingWithBrackets,
    selectionAlwaysOnDisplay,
    listStrictIndent,
    isLinkEditMode,
    isSmallWidthViewport,
    historyState,
    floatingAnchorElem,
    setIsLinkEditMode,
  };

  const onRef = (_floatingAnchorElem: HTMLDivElement) => {
    if (_floatingAnchorElem !== null) {
      setFloatingAnchorElem(_floatingAnchorElem);
    }
  };


  useEffect(() => {
    const updateViewPortWidth = () => {
      const isNextSmallWidthViewport = CAN_USE_DOM && window.matchMedia('(max-width: 1025px)').matches;

      if (isNextSmallWidthViewport !== isSmallWidthViewport) {
        setIsSmallWidthViewport(isNextSmallWidthViewport);
      }
    };
    updateViewPortWidth();
    window.addEventListener('resize', updateViewPortWidth);

    return () => {
      window.removeEventListener('resize', updateViewPortWidth);
    };
  }, [isSmallWidthViewport]);

 

  return (
    <>
      <div className={`editor-container ${showTreeView ? 'tree-view' : ''} ${!isRichText ? 'plain-text' : ''}`}>
        <ToolbarPlugin
          toolbar={toolbar}
          settings={mergedSettings}
          activeEditor={activeEditor}
          setActiveEditor={setActiveEditor}
        />
        <RichTextPlugin
          contentEditable={
            <div className="editor-scroller">
              <div className="editor" ref={onRef}>
                <ContentEditable placeholder={placeholder} />
              </div>
            </div>
          }
          ErrorBoundary={LexicalErrorBoundary}
        />
      </div>
    </>
  );
}

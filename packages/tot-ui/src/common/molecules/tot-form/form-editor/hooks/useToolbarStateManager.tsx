'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  $getSelection,
  $isElementNode,
  $isRangeSelection,
  $isRootOrShadowRoot,
  CAN_REDO_COMMAND,
  CAN_UNDO_COMMAND,
  COMMAND_PRIORITY_CRITICAL,
  LexicalEditor,
  SELECTION_CHANGE_COMMAND,
} from 'lexical';
import { $findMatchingParent, $getNearestNodeOfType, $isEditorIsNestedEditor, mergeRegister } from '@lexical/utils';
import { $getSelectionStyleValueForProperty, $isParentElementRTL } from '@lexical/selection';
import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import { $isTableNode, $isTableSelection } from '@lexical/table';
import { $isLinkNode } from '@lexical/link';
import { $isHeadingNode } from '@lexical/rich-text';
import { $isCodeNode, CODE_LANGUAGE_MAP } from '@lexical/code';
import { $isListNode, ListNode } from '@lexical/list';
import { blockTypeToBlockName, useToolbarState } from '../lexical-editor/context/ToolbarContext';
import { getSelectedNode } from '../lexical-editor/utils/getSelectedNode';

export const useToolbarStateManager = (
  activeEditor: LexicalEditor,
  setActiveEditor: React.Dispatch<React.SetStateAction<LexicalEditor>>,
) => {
  const [editor] = useLexicalComposerContext();
  const [isEditable, setIsEditable] = useState(() => editor.isEditable());
  const { updateToolbarState } = useToolbarState();
  const [blockType, setBlockType] = useState<keyof typeof blockTypeToBlockName>('paragraph');

  const $updateToolbar = useCallback(() => {
    activeEditor.read(() => {
      const selection = $getSelection();
      if ($isRangeSelection(selection)) {
        if (activeEditor !== editor && $isEditorIsNestedEditor(activeEditor)) {
          const rootElement = activeEditor.getRootElement();
          updateToolbarState(
            'isImageCaption',
            !!rootElement?.parentElement?.classList.contains('image-caption-container'),
          );
        } else {
          updateToolbarState('isImageCaption', false);
        }

        const anchorNode = selection.anchor.getNode();
        let element =
          anchorNode.getKey() === 'root'
            ? anchorNode
            : $findMatchingParent(anchorNode, e => {
                const parent = e.getParent();
                return parent !== null && $isRootOrShadowRoot(parent);
              });

        if (element === null) {
          element = anchorNode.getTopLevelElementOrThrow();
        }

        const elementKey = element.getKey();
        const elementDOM = activeEditor.getElementByKey(elementKey);

        updateToolbarState('isRTL', $isParentElementRTL(selection));

        // Update links
        const node = getSelectedNode(selection);
        const parent = node.getParent();
        const isLink = $isLinkNode(parent) || $isLinkNode(node);
        updateToolbarState('isLink', isLink);

        const tableNode = $findMatchingParent(node, $isTableNode);
        if ($isTableNode(tableNode)) {
          updateToolbarState('rootType', 'table');
        } else {
          updateToolbarState('rootType', 'root');
        }

        if (elementDOM !== null) {
          // setSelectedElementKey(elementKey);
          if ($isListNode(element)) {
            const parentList = $getNearestNodeOfType<ListNode>(anchorNode, ListNode);
            const type = parentList ? parentList.getListType() : element.getListType();

            updateToolbarState('blockType', type);
            setBlockType(type);
          } else {
            const type = $isHeadingNode(element) ? element.getTag() : element.getType();
            if (type in blockTypeToBlockName) {
              updateToolbarState('blockType', type as keyof typeof blockTypeToBlockName);
              setBlockType(type as keyof typeof blockTypeToBlockName);
            }
            if ($isCodeNode(element)) {
              const language = element.getLanguage() as keyof typeof CODE_LANGUAGE_MAP;
              updateToolbarState('codeLanguage', language ? CODE_LANGUAGE_MAP[language] || language : '');
              return;
            }
          }
        }
        // Handle buttons
        updateToolbarState('fontColor', $getSelectionStyleValueForProperty(selection, 'color', '#000'));
        updateToolbarState('bgColor', $getSelectionStyleValueForProperty(selection, 'background-color', '#fff'));
        updateToolbarState('fontFamily', $getSelectionStyleValueForProperty(selection, 'font-family', 'Arial'));
        let matchingParent;
        if ($isLinkNode(parent)) {
          // If node is a link, we need to fetch the parent paragraph node to set format
          matchingParent = $findMatchingParent(
            node,
            parentNode => $isElementNode(parentNode) && !parentNode.isInline(),
          );
        }

        // If matchingParent is a valid node, pass it's format type
        updateToolbarState(
          'elementFormat',
          $isElementNode(matchingParent)
            ? matchingParent.getFormatType()
            : $isElementNode(node)
              ? node.getFormatType()
              : parent?.getFormatType() || 'left',
        );
      }
      if ($isRangeSelection(selection) || $isTableSelection(selection)) {
        // Update text format
        updateToolbarState('isBold', selection.hasFormat('bold'));
        updateToolbarState('isItalic', selection.hasFormat('italic'));
        updateToolbarState('isUnderline', selection.hasFormat('underline'));
        updateToolbarState('isStrikethrough', selection.hasFormat('strikethrough'));
        updateToolbarState('isSubscript', selection.hasFormat('subscript'));
        updateToolbarState('isSuperscript', selection.hasFormat('superscript'));
        updateToolbarState('isHighlight', selection.hasFormat('highlight'));
        updateToolbarState('isCode', selection.hasFormat('code'));
        updateToolbarState('fontSize', $getSelectionStyleValueForProperty(selection, 'font-size', '15px'));
        updateToolbarState('isLowercase', selection.hasFormat('lowercase'));
        updateToolbarState('isUppercase', selection.hasFormat('uppercase'));
        updateToolbarState('isCapitalize', selection.hasFormat('capitalize'));
      }
    });
  }, [activeEditor, editor, updateToolbarState]);

  useEffect(() => {
    return editor.registerCommand(
      SELECTION_CHANGE_COMMAND,
      (_payload, newEditor) => {
        setActiveEditor(newEditor);
        $updateToolbar();
        return false;
      },
      COMMAND_PRIORITY_CRITICAL,
    );
  }, [editor, $updateToolbar, setActiveEditor]);

  useEffect(() => {
    activeEditor.getEditorState().read(() => {
      $updateToolbar();
    });
  }, [activeEditor, $updateToolbar]);

  useEffect(() => {
    return mergeRegister(
      editor.registerEditableListener(editable => {
        setIsEditable(editable);
      }),
      activeEditor.registerUpdateListener(({ editorState }) => {
        editorState.read(() => {
          $updateToolbar();
        });
      }),
      activeEditor.registerCommand<boolean>(
        CAN_UNDO_COMMAND,
        payload => {
          updateToolbarState('canUndo', payload);
          return false;
        },
        COMMAND_PRIORITY_CRITICAL,
      ),
      activeEditor.registerCommand<boolean>(
        CAN_REDO_COMMAND,
        payload => {
          updateToolbarState('canRedo', payload);
          return false;
        },
        COMMAND_PRIORITY_CRITICAL,
      ),
    );
  }, [$updateToolbar, activeEditor, editor, updateToolbarState]);

  return { isEditable, blockType };
};

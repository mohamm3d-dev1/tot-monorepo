"use client";
import { type JSX } from "react";

import { LexicalComposer } from "@lexical/react/LexicalComposer";
import {
  $createParagraphNode,
  $getRoot,
  $setSelection,
  EditorState,
  LexicalEditor,
  LexicalNode,
} from "lexical";
import { AutoFocusPlugin } from "@lexical/react/LexicalAutoFocusPlugin";
import { $generateNodesFromDOM } from "@lexical/html";
import { OnChangePlugin } from "@lexical/react/LexicalOnChangePlugin";
import { SharedHistoryContext } from "../lexical-editor/context/SharedHistoryContext";
import { ToolbarContext } from "../lexical-editor/context/ToolbarContext";
import { TableContext } from "../lexical-editor/plugins/TablePlugin";
import Settings from "../lexical-editor/Settings";
import { TOTEditorTheme } from "../themes/TOTEditorTheme";
import { ToolbarPluginKeyArray } from "../helpers/types";
import {
  applyTextTransforms,
  getTOTLexicalNodesFromToolbar,
} from "../helpers/helper";
import { buildImportMap } from "../helpers/buildImportMap";
import EditorToolbarPlugin from "../EditorToolbarPlugins";
import { CollaborationPlugin } from "@lexical/react/LexicalCollaborationPlugin";
import { LexicalCollaboration } from "@lexical/react/LexicalCollaborationContext";
function EditorContext({
  namespace = "TotEditor",
  onChange,
  data,
  toolbar,
  isReadyOnly = true,
}: {
  namespace?: string;
  onChange: (
    editorState: EditorState,
    editor: LexicalEditor,
    tags: Set<string>
  ) => void;
  data?: string;
  toolbar?: ToolbarPluginKeyArray;
  isReadyOnly?: boolean;
}): JSX.Element {
  const initialConfig = {
    editorState: (editor: LexicalEditor) => {
      if (!data) {
        return;
      }
      const transformedData = applyTextTransforms(data);
      editor.update(() => {
        const parser = new DOMParser();
        const dom = parser.parseFromString(transformedData, "text/html");
        // Once you have the DOM instance it's easy to generate LexicalNodes.
        const paragraph = $createParagraphNode();
        const nodes = $generateNodesFromDOM(editor, dom);
        // Root nodes (leaves) must be blocks, but when parsing HTML nested structures of `<div>` are cropped to only keep
        // the final text node, breaking the step to get the editor state
        // Our solution is to gather successive root text nodes into an additional paragraph node
        const adjustedNodes: LexicalNode[] = [];
        for (const node of nodes) {
          // Only parse the first layer
          if (!node.getParent()) {
            const nodeType = node.getType();

            if (
              nodeType === "linebreak" ||
              (nodeType === "text" && node.getTextContent().trim() === "")
            ) {
              continue;
            } else if (nodeType === "text") {
              adjustedNodes.push($createParagraphNode().append(node));
            } else {
              adjustedNodes.push(node);
            }
          }
        }
        $setSelection(null);
        $getRoot().clear();
        $getRoot().select();
        // Insert them at a selection.
        $getRoot().append(...adjustedNodes);
      });
    },
    html: { import: buildImportMap() },
    namespace,
    nodes: [...getTOTLexicalNodesFromToolbar(toolbar)],
    onError: (error: Error) => {
      throw error;
    },
    theme: TOTEditorTheme,
    editable: isReadyOnly,
  };
  return (
    <div className="tot-editor">
      <LexicalCollaboration>
        <LexicalComposer initialConfig={initialConfig}>
          <SharedHistoryContext>
            <TableContext>
              <ToolbarContext>
                <div className="editor-shell">
                  <EditorToolbarPlugin toolbar={toolbar} />
                  {/* <CollaborationPlugin id="tot-editor" /> */}
                  <OnChangePlugin onChange={onChange} />
                  <AutoFocusPlugin />
                </div>
                <Settings />
              </ToolbarContext>
            </TableContext>
          </SharedHistoryContext>
        </LexicalComposer>
      </LexicalCollaboration>
    </div>
  );
}

export default EditorContext;

"use client";

import { LexicalEditor, REDO_COMMAND, UNDO_COMMAND } from "lexical";
import { useToolbarState } from "../lexical-editor/context/ToolbarContext";
import { IS_APPLE } from "@lexical/utils";

const UndoToolbarPlugin = ({
    isEditable,
    activeEditor
}:{
    isEditable:boolean;
    activeEditor:LexicalEditor
}) => {
    const {toolbarState} = useToolbarState();
  return (
    <>
         <button
                disabled={!toolbarState.canUndo || !isEditable}
                onClick={() => {
                  activeEditor.dispatchCommand(UNDO_COMMAND, undefined);
                }}
                title={IS_APPLE ? 'Undo (⌘Z)' : 'Undo (Ctrl+Z)'}
                type="button"
                className="toolbar-item spaced"
                aria-label="Undo">
                <i className="format undo" />
              </button>
              <button
                disabled={!toolbarState.canRedo || !isEditable}
                onClick={() => {
                  activeEditor.dispatchCommand(REDO_COMMAND, undefined);
                }}
                title={IS_APPLE ? 'Redo (⇧⌘Z)' : 'Redo (Ctrl+Y)'}
                type="button"
                className="toolbar-item"
                aria-label="Redo">
                <i className="format redo" />
              </button>
    </>
  )
}

export default UndoToolbarPlugin
"use client";

import dynamic from "next/dynamic";
import { memo, useCallback, useRef } from "react";
import { useField } from "formik";
import { EditorState, LexicalEditor } from "lexical";
import { $generateHtmlFromNodes } from "@lexical/html";

import { ToolbarPluginKeyArray } from "./helpers/types";
const TOTEditor = dynamic(() => import("./TOTEditor"), { ssr: false });

export const FormEditor = memo(function EditorField({
  name,
  toolbar,
  data,
  isReadyOnly,
}: {
  name: string;
  toolbar?: ToolbarPluginKeyArray;
  data?: string;
  isReadyOnly?: boolean;
}) {
  const [, , helpers] = useField(name);
  const setValueRef = useRef(helpers.setValue);
  setValueRef.current = helpers.setValue;
  const handleChange = useCallback(
    (editorState: EditorState, editor: LexicalEditor) => {
      editorState.read(() => {
        const htmlString = $generateHtmlFromNodes(editor, null);
        setValueRef.current(htmlString);
      });
    },
    []
  );
  return (
    <TOTEditor
      onChange={handleChange}
      namespace={name}
      data={data}
      toolbar={toolbar}
      isReadyOnly={isReadyOnly}
    />
  );
});

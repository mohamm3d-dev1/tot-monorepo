
"use client"

import './index.css';
import {  memo, type JSX } from 'react';

import {  EditorState, LexicalEditor } from 'lexical';

import { FlashMessageContext } from './lexical-editor/context/FlashMessageContext';
import { SettingsContext } from './lexical-editor/context/SettingsContext';

import { ToolbarPluginKeyArray } from './helpers/types';
import EditorContext from './context/EditorContext';


interface TOTEditorProps {
  namespace?: string;
  onChange: (editorState: EditorState, editor: LexicalEditor, tags: Set<string>) => void;
  data?: string;
  toolbar?: ToolbarPluginKeyArray;
  isReadyOnly?:boolean
}

 function TOTEditor({
  namespace,
  onChange,
  data,
  toolbar,
  isReadyOnly
}: TOTEditorProps): JSX.Element {
  return (
    <SettingsContext>
      <FlashMessageContext>
        <EditorContext namespace={namespace} onChange={onChange} data={data} toolbar={toolbar} isReadyOnly={isReadyOnly}/>
      </FlashMessageContext>
    </SettingsContext>
  );
}

const arePropsEqual = (prevProps: TOTEditorProps, nextProps: TOTEditorProps) => {
  return (
    prevProps.namespace === nextProps.namespace &&
    prevProps.onChange === nextProps.onChange &&
    prevProps.data === nextProps.data &&
    JSON.stringify(prevProps.toolbar) === JSON.stringify(nextProps.toolbar) && 
    prevProps.isReadyOnly === nextProps.isReadyOnly
  );
};

export default memo(TOTEditor, arePropsEqual);

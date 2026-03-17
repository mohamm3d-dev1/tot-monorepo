"use client";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { ToolbarPluginType } from "../../helpers/types";
import React from "react";
import { TOOLBAR_PLUGIN_MAP } from "../../helpers/toolbarPluginMap";
import { LexicalEditor } from "lexical";

const PluginInitializer = ({ plugins,editor,settings }: { plugins: ToolbarPluginType[],editor:LexicalEditor,settings:any }) => {
   
  return (
    <>
      {plugins?.map((pluginKey, idx) => {
        return (
        <React.Fragment key={pluginKey + idx}>
          {TOOLBAR_PLUGIN_MAP[pluginKey](editor, true,settings,true)}
        </React.Fragment>
      )
      })}
    </>
  );
};

export default PluginInitializer;
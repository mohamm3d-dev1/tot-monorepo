import React from 'react';
import { LexicalEditor } from 'lexical';
import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import { ToolbarPluginKeyArray } from '../helpers/types';
import { stringToToolbarEnum } from '../helpers/helper';
import { TOOLBAR_PLUGIN_MAP } from '../helpers/toolbarPluginMap';

import ExtendActionsPlugin from '../extendedTotPlugin/ExtendActionPlugin';
import PluginInitializer from '../extendedTotPlugin/PluginInitializer';
import { InsertDropdownPlugins } from './InsertDropdowPlugins';
import { BlockFormatDropdownPlugins } from './BlockFormatDropdownPlugins';
import { useToolbarStateManager } from '../hooks/useToolbarStateManager';
import { useToolbarPlugins } from '../hooks/useToolbarPlugins';

const ToolbarPlugin = ({
  toolbar,
  settings,
  activeEditor,
  setActiveEditor,
}: {
  toolbar?: ToolbarPluginKeyArray;
  settings: any;
  activeEditor: LexicalEditor;
  setActiveEditor: React.Dispatch<React.SetStateAction<LexicalEditor>>;
}) => {
  const [editor] = useLexicalComposerContext();
  const { isEditable, blockType } = useToolbarStateManager(activeEditor, setActiveEditor);

  const { pluginConfig } = useToolbarPlugins({
    toolbar,
  });

  return (
    <div>
      <div className="toolbar">
        <PluginInitializer
          plugins={[...pluginConfig?.insertPlugins, ...pluginConfig?.blockFormatPlugins]}
          editor={editor}
          settings={{ ...settings, blockType }}
        />
        {pluginConfig?.regularPlugins
          ?.map(stringToToolbarEnum)
          ?.map(
            (pluginKey, idx) =>
              pluginKey &&
              TOOLBAR_PLUGIN_MAP[pluginKey] && (
                <React.Fragment key={pluginKey + idx}>
                  {TOOLBAR_PLUGIN_MAP[pluginKey](editor, isEditable, { ...settings, blockType })}
                </React.Fragment>
              ),
          )}

        {pluginConfig?.showInsertDropdown && (
          <InsertDropdownPlugins
            plugins={pluginConfig?.insertPlugins}
            isEditable={isEditable}
            settings={settings}
            editor={editor}
          />
        )}

        {pluginConfig?.showBlockFormatDropdown && (
          <BlockFormatDropdownPlugins
            plugins={pluginConfig?.blockFormatPlugins}
            isEditable={isEditable}
            settings={settings}
            blockType={blockType}
            editor={editor}
          />
        )}
      </div>
      <>
        <ExtendActionsPlugin
          isRichText={settings?.isRichText}
          shouldPreserveNewLinesInMarkdown={settings?.shouldPreserveNewLinesInMarkdown}
        />
      </>
    </div>
  );
};

export default ToolbarPlugin;

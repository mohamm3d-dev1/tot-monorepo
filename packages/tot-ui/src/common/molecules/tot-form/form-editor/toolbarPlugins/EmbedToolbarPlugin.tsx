'use client';

import type { JSX } from 'react';
import { LexicalEditor } from 'lexical';
import { DropDownItem } from '../ui/Dropdown';
import { INSERT_EMBED_COMMAND } from '@lexical/react/LexicalAutoEmbedPlugin';
import { EmbedConfigs } from '../lexical-editor/plugins/AutoEmbedPlugin';

interface EmbedToolbarPluginProps {
  activeEditor: LexicalEditor;
  asDropdownItem?: boolean;
  className?: string;
  configs?: typeof EmbedConfigs;
}

export const EmbedToolbarPlugin = ({
  activeEditor,
  asDropdownItem = false,
  className = '',
  configs
}: EmbedToolbarPluginProps): JSX.Element => {
  return (
    <>
      {(configs || EmbedConfigs).map((embedConfig) => {
        const handleClick = () => {
          activeEditor.dispatchCommand(INSERT_EMBED_COMMAND, embedConfig.type);
        };

        // Example: extra props by type
        const extraProps: Record<string, any> = {};

        if (embedConfig.type === 'youtube-video') {
          extraProps['data-embed-source'] = 'YouTube';
        } else if (embedConfig.type === 'twitter') {
          extraProps['data-embed-source'] = 'Twitter';
        } else if (embedConfig.type === 'figma') {
          extraProps['data-embed-source'] = 'Figma';
        }

        return asDropdownItem ? (
          <DropDownItem
            key={embedConfig.type}
            onClick={handleClick}
            className={`item ${className}`}
            {...extraProps}
          >
            {embedConfig.icon}
            <span className="text">{embedConfig.contentName}</span>
          </DropDownItem>
        ) : (
          <button
            key={embedConfig.type}
            onClick={handleClick}
            className={`toolbar-item ${className}`}
            type="button"
            aria-label={`Insert ${embedConfig.contentName}`}
            title={`Insert ${embedConfig.contentName}`}
            {...extraProps}
          >
            {embedConfig.icon}
          </button>
        );
      })}
    </>
  );
};

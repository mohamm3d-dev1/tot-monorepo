"use client";
import { useMemo } from "react";
import { LexicalEditor } from "lexical";
import { BLOCK_FORMAT_DROPDOWN_PLUGINS, DEFAULT_TOOLBAR_PLUGINS, INSERT_DROPDOWN_PLUGINS } from "../helpers/defaultToolbar";
import { ToolbarPluginKeyArray, ToolbarPluginType } from "../helpers/types";
import { stringToToolbarEnum } from "../helpers/helper";


interface PluginConfig {
  regularPlugins: ToolbarPluginType[];
  insertPlugins: ToolbarPluginType[];
  blockFormatPlugins: ToolbarPluginType[];
  showInsertDropdown: boolean;
  showBlockFormatDropdown: boolean;
}

const INSERT_PLUGIN_SET = new Set(INSERT_DROPDOWN_PLUGINS);
const BLOCK_FORMAT_PLUGIN_SET = new Set(BLOCK_FORMAT_DROPDOWN_PLUGINS);

const pluginConfigCache = new Map<string, PluginConfig>();

export const useToolbarPlugins = ({
    toolbar
}:{toolbar?: ToolbarPluginKeyArray})=>{
    
    const pluginConfig = useMemo((): PluginConfig => {
    const cacheKey = toolbar?.join('|') || 'default';
    
    if (pluginConfigCache.has(cacheKey)) {
      return pluginConfigCache.get(cacheKey)!;
    }

    const requestedPlugins = toolbar?.length 
      ? toolbar.map(stringToToolbarEnum) as ToolbarPluginType[]
      : DEFAULT_TOOLBAR_PLUGINS;

    const config = categorizeAndConfigurePlugins(requestedPlugins);
    
    if (pluginConfigCache.size > 100) {
      const firstKey = pluginConfigCache.keys().next().value;
      if (typeof firstKey === "string") {
        pluginConfigCache.delete(firstKey);
      }
    }
    pluginConfigCache.set(cacheKey, config);
    
    return config;


  }, [toolbar]);

  return {pluginConfig}

}

 
function categorizeAndConfigurePlugins(plugins: ToolbarPluginType[]): PluginConfig {
  const insertPlugins: ToolbarPluginType[] = [];
  const blockFormatPlugins: ToolbarPluginType[] = [];
  const regularPlugins: ToolbarPluginType[] = [];

  // Single pass through plugins array
  for (const plugin of plugins) {
    if (INSERT_PLUGIN_SET.has(plugin)) {
      insertPlugins.push(plugin);
    } else if (BLOCK_FORMAT_PLUGIN_SET.has(plugin)) {
      blockFormatPlugins.push(plugin);
    } else {
      regularPlugins.push(plugin);
    }
  }

  const showInsertDropdown = insertPlugins.length > 1;
  const showBlockFormatDropdown = blockFormatPlugins.length > 1;

  if (!showInsertDropdown) {
    regularPlugins.push(...insertPlugins);
  }
  if (!showBlockFormatDropdown) {
    regularPlugins.push(...blockFormatPlugins);
  }

  return {
    regularPlugins, 
    insertPlugins,
    blockFormatPlugins,
    showInsertDropdown,
    showBlockFormatDropdown,
  };
}


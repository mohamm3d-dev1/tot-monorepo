// helpers.ts
import { type Klass, type LexicalNode } from 'lexical';
import { ToolbarPluginType, ToolbarPluginKeyArray } from './types';
import { TOOLBAR_NODES_MAP } from './nodes';

export const stringToToolbarEnum = (value: string): ToolbarPluginType | undefined => {
  return Object.values(ToolbarPluginType).includes(value as ToolbarPluginType)
    ? (value as ToolbarPluginType)
    : undefined;
};

export function getTOTLexicalNodesFromToolbar(toolbar?: ToolbarPluginKeyArray): Klass<LexicalNode>[] {
  const keysToProcess = toolbar ? toolbar : Object.keys(TOOLBAR_NODES_MAP) as ToolbarPluginKeyArray;
  
  return keysToProcess.flatMap(key => 
    TOOLBAR_NODES_MAP[key] || []
  );
  
}




export function dropDownActiveClass(active: boolean) {
  if (active) {
    return 'active dropdown-item-active';
  } else {
    return '';
  }
}

export const applyTextTransforms = (htmlString: string): string => {
  const parser = new DOMParser();
  const doc = parser.parseFromString(htmlString, "text/html");

  // Find all spans with text-transform styles
  const allSpans = doc.querySelectorAll('span[style*="text-transform"]');

  allSpans.forEach((span) => {
    const style = span.getAttribute("style") || "";
    const text = span.textContent || "";

    if (style.includes("text-transform: uppercase")) {
      span.textContent = text.toUpperCase();
    } else if (style.includes("text-transform: lowercase")) {
      span.textContent = text.toLowerCase();
    } else if (style.includes("text-transform: capitalize")) {
      span.textContent = text.replace(/\b\w/g, (char) => char.toUpperCase());
    }
  });

  return doc.body.innerHTML;
};

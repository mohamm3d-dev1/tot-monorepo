import { type Klass, type LexicalNode } from 'lexical';
import { CodeNode, CodeHighlightNode } from '@lexical/code';
import { HashtagNode } from '@lexical/hashtag';
import { AutoLinkNode, LinkNode } from '@lexical/link';
import { ListItemNode, ListNode } from '@lexical/list';
import { MarkNode } from '@lexical/mark';
import { OverflowNode } from '@lexical/overflow';
import { HorizontalRuleNode } from '@lexical/react/LexicalHorizontalRuleNode';
import { HeadingNode, QuoteNode } from '@lexical/rich-text';
import { TableCellNode, TableNode, TableRowNode } from '@lexical/table';

import { CollapsibleContainerNode } from '../lexical-editor/plugins/CollapsiblePlugin/CollapsibleContainerNode';
import { CollapsibleContentNode } from '../lexical-editor/plugins/CollapsiblePlugin/CollapsibleContentNode';
import { CollapsibleTitleNode } from '../lexical-editor/plugins/CollapsiblePlugin/CollapsibleTitleNode';
import { AutocompleteNode } from '../lexical-editor/nodes/AutocompleteNode';
import { EmojiNode } from '../lexical-editor/nodes/EmojiNode';
import { EquationNode } from '../lexical-editor/nodes/EquationNode';
import { ExcalidrawNode } from '../lexical-editor/nodes/ExcalidrawNode';
import { FigmaNode } from '../lexical-editor/nodes/FigmaNode';
import { ImageNode } from '../lexical-editor/nodes/ImageNode';
import { KeywordNode } from '../lexical-editor/nodes/KeywordNode';
import { LayoutContainerNode } from '../lexical-editor/nodes/LayoutContainerNode';
import { LayoutItemNode } from '../lexical-editor/nodes/LayoutItemNode';
import { MentionNode } from '../lexical-editor/nodes/MentionNode';
import { PageBreakNode } from '../lexical-editor/nodes/PageBreakNode';
import { PollNode } from '../lexical-editor/nodes/PollNode';
import { SpecialTextNode } from '../lexical-editor/nodes/SpecialTextNode';
import { StickyNode } from '../lexical-editor/nodes/StickyNode';
import { TweetNode } from '../lexical-editor/nodes/TweetNode';
import { YouTubeNode } from '../lexical-editor/nodes/YouTubeNode';
import { ExtendLayoutContainerNode } from '../extendedNodes/ExtendLayoutContainerNode';
import { DateTimeNode } from '../extendedNodes/ExtendDateTimeNode/DateTimeNode';

import { ToolbarPluginKey } from './types';
import { ExtendExcalidrawNode } from '../extendedNodes/ExtendExcalidrawNode';

// Comprehensive mapping of toolbar plugins to their required nodes
export const TOOLBAR_NODES_MAP: Partial<Record<ToolbarPluginKey, Klass<LexicalNode>[]>> = {
  heading: [HeadingNode, LinkNode, AutoLinkNode],
  list: [ListNode, ListItemNode],
  link: [LinkNode, AutoLinkNode],
  image: [ImageNode, LinkNode, AutoLinkNode],
  table: [TableNode, TableCellNode, TableRowNode],
  code: [CodeNode, CodeHighlightNode],
  quote: [QuoteNode],
  horizontalRule: [HorizontalRuleNode],
  checklist: [ListNode, ListItemNode],
  emoji: [EmojiNode],
  mention: [MentionNode],
  hashtag: [HashtagNode],
  equation: [EquationNode],
  excalidraw: [ExtendExcalidrawNode],
  youtube: [YouTubeNode],
  tweet: [TweetNode],
  figma: [FigmaNode],
  poll: [PollNode],
  collapsible: [CollapsibleContainerNode, CollapsibleContentNode, CollapsibleTitleNode],
  layout: [ExtendLayoutContainerNode, LayoutItemNode],
  pageBreak: [PageBreakNode],
  specialText: [SpecialTextNode, MarkNode],
  autocomplete: [AutocompleteNode],
  keyword: [KeywordNode],
  date: [DateTimeNode],
};

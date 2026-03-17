import { HistoryPlugin } from '@lexical/react/LexicalHistoryPlugin';
import { ListPlugin } from '@lexical/react/LexicalListPlugin';
import LinkPlugin from '../lexical-editor/plugins/LinkPlugin';
import AutoLinkPlugin from '../lexical-editor/plugins/AutoLinkPlugin';

import { JSX } from 'react';
import { ToolbarPluginType } from './types';
import { ClickableLinkPlugin } from '@lexical/react/LexicalClickableLinkPlugin';
import ExtendedImagesPlugin from '../extendedTotPlugin/ExtendImagePlugin';
import AutocompletePlugin from '../lexical-editor/plugins/AutocompletePlugin';
import SpecialTextPlugin from '../lexical-editor/plugins/SpecialTextPlugin';
import { CheckListPlugin } from '@lexical/react/LexicalCheckListPlugin';
import { TablePlugin } from '@lexical/react/LexicalTablePlugin';
import CollapsiblePlugin from '../lexical-editor/plugins/CollapsiblePlugin';
import PageBreakPlugin from '../lexical-editor/plugins/PageBreakPlugin';
import ExcalidrawPlugin from '../lexical-editor/plugins/ExcalidrawPlugin';
import { ExtendLayoutPlugin } from '../extendedTotPlugin/ExtendLayoutPlugin/ExtendedLayoutPlugin';
import { HorizontalRulePlugin } from '@lexical/react/LexicalHorizontalRulePlugin';
import MentionsPlugin from '../lexical-editor/plugins/MentionsPlugin';
import { HashtagPlugin } from '@lexical/react/LexicalHashtagPlugin';
import EquationsPlugin from '../lexical-editor/plugins/EquationsPlugin';
import { CharacterLimitPlugin } from '@lexical/react/LexicalCharacterLimitPlugin';
import TableOfContentsPlugin from '../lexical-editor/plugins/TableOfContentsPlugin';
import { MaxLengthPlugin } from '../lexical-editor/plugins/MaxLengthPlugin';
import PollPlugin from '../lexical-editor/plugins/PollPlugin';
import YouTubePlugin from '../lexical-editor/plugins/YouTubePlugin';
import FigmaPlugin from '../lexical-editor/plugins/FigmaPlugin';
import TwitterPlugin from '../lexical-editor/plugins/TwitterPlugin';
import { LexicalErrorBoundary } from '@lexical/react/LexicalErrorBoundary';
import { PlainTextPlugin } from '@lexical/react/LexicalPlainTextPlugin';
import ContentEditable from '../lexical-editor/ui/ContentEditable';
import ExtendTableActionMenuPlugin from '../extendedTotPlugin/ExtendTableActionMenuPlugin';

// import TableCellActionMenuPlugin from '../lexical-editor/plugins/TableActionMenuPlugin';
import TableHoverActionsPlugin from '../lexical-editor/plugins/TableHoverActionsPlugin';
import { MarkdownShortcutPlugin } from '@lexical/react/LexicalMarkdownShortcutPlugin';
import CodeActionMenuPlugin from '../lexical-editor/plugins/CodeActionMenuPlugin';
import CodeHighlightShikiPlugin from '../lexical-editor/plugins/CodeHighlightShikiPlugin';
import CodeHighlightPrismPlugin from '../lexical-editor/plugins/CodeHighlightPrismPlugin';
import ExtendActionsPlugin from '../extendedTotPlugin/ExtendActionPlugin';
import DragDropPaste from '../lexical-editor/plugins/DragDropPastePlugin';
import ExtendedComponentPickerMenuPlugin from '../extendedTotPlugin/ExtendComponentPickerPlugin';
import SpeechToTextPlugin from '../lexical-editor/plugins/SpeechToTextPlugin';
import TabFocusPlugin from '../lexical-editor/plugins/TabFocusPlugin';
import { TabIndentationPlugin } from '@lexical/react/LexicalTabIndentationPlugin';
import DraggableBlockPlugin from '../lexical-editor/plugins/DraggableBlockPlugin';
import ContextMenuPlugin from '../lexical-editor/plugins/ContextMenuPlugin';
import { ClearEditorPlugin } from '@lexical/react/LexicalClearEditorPlugin';
import { SelectionAlwaysOnDisplay } from '@lexical/react/LexicalSelectionAlwaysOnDisplay';
import TreeViewPlugin from '../lexical-editor/plugins/TreeViewPlugin';
import ShortcutsPlugin from '../lexical-editor/plugins/ShortcutsPlugin';
import { ImageToolbarPlugin } from '../toolbarPlugins/ImageToolbarPlugin';
import PageBreakToolbarPlugin from '../toolbarPlugins/PageBreakToolbarPlugin';
import { HorizontalRuleToolbarPlugin } from '../toolbarPlugins/HorizontalRuleToolbarPlugin';
import ExcalidrawToolbarPlugin from '../toolbarPlugins/ExcalidrawToolbarPlugin';
import { TableToolbarPlugin } from '../toolbarPlugins/TableToolbarPlugin';
import { LayoutToolbarPlugin } from '../toolbarPlugins/LayoutToolbarPlugin';
import { CollapsibleToolbarPlugin } from '../toolbarPlugins/CollapsibleToolbarPlugin';
import { EmbedToolbarPlugin } from '../toolbarPlugins/EmbedToolbarPlugin';
import AutoEmbedPlugin, { EmbedConfigs } from '../lexical-editor/plugins/AutoEmbedPlugin';
import { LinkToolbarPlugin } from '../toolbarPlugins/LinkToolbarPlugin';
import { CheckListToolbarPlugin } from '../toolbarPlugins/ChecklistToolbarPlugin';
import { BubbleListToolbarPlugin } from '../toolbarPlugins/BubbleListToolbarPlugin';
import { NumberedListToolbarPlugin } from '../toolbarPlugins/NumberListToolbarPlugin';
import { HeadingToolbarPlugin } from '../toolbarPlugins/HeadingToolbarPlugin';
import { QuoteToolbarPlugin } from '../toolbarPlugins/QuoteToolbarPlugin';
import { FontFamilyToolbarPlugin } from '../toolbarPlugins/FontFamilyToolbarPlugin';
import ElementFormatToolbarPlugin from '../toolbarPlugins/ElementFormatToolbarPlugin';
import ColorToolbarPlugin from '../toolbarPlugins/ColorToolbarPlugin';
import { TextStyleToolbarPlugin } from '../toolbarPlugins/TextStyleToolbarPlugin';
import { BasicFormatToolbarPlugin } from '../toolbarPlugins/BasicFormatToolbarPlugin';
import EmojisPlugin from '../lexical-editor/plugins/EmojisPlugin';
import EmojiPickerPlugin from '../lexical-editor/plugins/EmojiPickerPlugin';
import { StickyToolbarPlugin } from '../toolbarPlugins/StickyToolbarPlugin';
import { EquationToolbarPlugin } from '../toolbarPlugins/EquationToolbarPlugin';
import { PollToolbarPlugin } from '../toolbarPlugins/PollToolbarPlugin';
import KeywordsPlugin from '../lexical-editor/plugins/KeywordsPlugin';
import UndoToolbarPlugin from '../toolbarPlugins/UndoToolbarPlugin';
import ExtendFloatingTextFormatToolbarPlugin from '../extendedTotPlugin/ExtendFloatingTextFormatToolbarPlugin';
import ExtendFloatingLinkEditorPlugin from '../extendedTotPlugin/ExtendFloatingLinkEditor';
import ExtendExcalidrawPlugin from '../extendedTotPlugin/ExtendExcalidrawPlugin';
import { createWebsocketProvider } from '../lexical-editor/collaboration';
import { CollaborationPlugin } from '@lexical/react/LexicalCollaborationPlugin';
import DateTimePlugin from '../extendedTotPlugin/ExtendDateTimePlugin';
import { DateToolbarPlugin } from '../toolbarPlugins/DateTimeToolbarPlugin';
import TableCellResizerPlugin from '../extendedTotPlugin/ExtendTableCellResizerPlugin';

export const TOOLBAR_PLUGIN_MAP: Record<
  ToolbarPluginType,
  (editor: any, isEditable: boolean, settings?: any, initial?: boolean) => JSX.Element
> = {
  [ToolbarPluginType.History]: (editor, _, settings) => (
    <>
      <HistoryPlugin />
    </>
  ),
  [ToolbarPluginType.Undo]: (editor, isEditable) => <UndoToolbarPlugin isEditable={isEditable} activeEditor={editor} />,
  [ToolbarPluginType.Keyword]: editor => <KeywordsPlugin />,
  [ToolbarPluginType.collarborate]: (editor, isEditable, settings) => (
    <>
      {settings?.isCollab && (
        <CollaborationPlugin
          id="main"
          providerFactory={createWebsocketProvider}
          shouldBootstrap={!settings?.skipCollaborationInit}
        />
      )}
    </>
  ),
  [ToolbarPluginType.Date]: (editor, _, settings, inital) => (
    <>
      {!inital && <DateToolbarPlugin activeEditor={editor} isDropdown={settings?.isDropdownItem} />}
      {inital && <DateTimePlugin />}
    </>
  ),

  [ToolbarPluginType.List]: (editor, isEditable, settings, initial) => (
    <>
      {!initial && (
        <>
          <BubbleListToolbarPlugin
            editor={editor}
            blockType={settings?.blockType}
            isEditable={isEditable}
            asDropdownItem={settings?.asDropdownItem}
          />
          <NumberedListToolbarPlugin
            editor={editor}
            blockType={settings?.blockType}
            isEditable={isEditable}
            asDropdownItem={settings?.asDropdownItem}
          />
        </>
      )}
      {initial && <ListPlugin hasStrictIndent={settings?.listStrictIndent} />}
    </>
  ),
  [ToolbarPluginType.Link]: (editor, isEditable, settings) => (
    <>
      <LinkToolbarPlugin
        isEditable={isEditable}
        activeEditor={editor}
        setIsLinkEditMode={settings?.setIsLinkEditMode}
      />
      <AutoEmbedPlugin />
      <LinkPlugin hasLinkAttributes={settings?.hasLinkAttributes} />
      <ClickableLinkPlugin disabled={isEditable} />
      <AutoLinkPlugin />
      {settings?.floatingAnchorElem && (
        <ExtendFloatingLinkEditorPlugin
          anchorElem={settings.floatingAnchorElem}
          isLinkEditMode={settings?.isLinkEditMode}
          setIsLinkEditMode={settings?.setIsLinkEditMode}
        />
      )}
    </>
  ),
  [ToolbarPluginType.Image]: (editor, _, settings, initial) => (
    <>
      {!initial && <ImageToolbarPlugin activeEditor={editor} asDropdownItem={settings?.isDropdownItem} />}
      {initial && <ExtendedImagesPlugin />}
    </>
  ),
  [ToolbarPluginType.Autocomplete]: (editor, _, settings) => <>{settings?.isAutocomplete && <AutocompletePlugin />}</>,
  [ToolbarPluginType.SpecialText]: (editor, _, settings) => (
    <>{settings?.shouldAllowHighlightingWithBrackets && <SpecialTextPlugin />}</>
  ),
  [ToolbarPluginType.Heading]: (editor, isEditable, settings, initial) => (
    <>
      {!initial && (
        <HeadingToolbarPlugin
          editor={editor}
          isEditable={isEditable}
          blockType="paragraph"
          asDropdownItem={settings?.asDropdownItem}
        />
      )}
    </>
  ),

  [ToolbarPluginType.CheckList]: (editor, isEditable, settings, initial) => (
    <>
      {!initial && (
        <CheckListToolbarPlugin
          editor={editor}
          blockType={settings?.blockType}
          isEditable={isEditable}
          asDropdownItem={settings?.asDropdownItem}
        />
      )}
      {initial && <CheckListPlugin />}
    </>
  ),
  [ToolbarPluginType.Table]: (editor, _, settings, initial) => (
    <>
      {!initial && <TableToolbarPlugin activeEditor={editor} asDropdownItem={settings?.isDropdownItem} />}

      {initial && (
        <>
          <TablePlugin
            hasCellMerge={settings?.tableCellMerge}
            hasCellBackgroundColor={settings?.tableCellBackgroundColor}
            hasHorizontalScroll={settings?.tableHorizontalScroll}
          />

          <TableCellResizerPlugin />
          {settings?.showTableOfContents && <TableOfContentsPlugin />}
          {settings?.floatingAnchorElem && (
            <ExtendTableActionMenuPlugin anchorElem={settings.floatingAnchorElem} cellMerge={true} />
          )}
          {settings?.floatingAnchorElem && !settings?.isSmallWidthViewport && (
            <TableHoverActionsPlugin anchorElem={settings.floatingAnchorElem} />
          )}
        </>
      )}
    </>
  ),
  [ToolbarPluginType.Collapsible]: (editor, _, settings, initial) => (
    <>
      {!initial && <CollapsibleToolbarPlugin activeEditor={editor} asDropdownItem={settings?.isDropdownItem} />}
      {initial && <CollapsiblePlugin />}
    </>
  ),
  [ToolbarPluginType.PageBreak]: (editor, _, settings, initial) => (
    <>
      {!initial && <PageBreakToolbarPlugin activeEditor={editor} asDropdownItem={settings?.isDropdownItem} />}
      {initial && <PageBreakPlugin />}
    </>
  ),
  [ToolbarPluginType.Excalidraw]: (editor, _, settings, initial) => (
    <>
      {!initial && <ExcalidrawToolbarPlugin activeEditor={editor} asDropdownItem={settings?.isDropdownItem} />}
      {initial && <ExtendExcalidrawPlugin />}
    </>
  ),
  [ToolbarPluginType.Layout]: (editor, _, settings, initial) => (
    <>
      {!initial && <LayoutToolbarPlugin activeEditor={editor} asDropdownItem={settings?.isDropdownItem} />}
      {initial && <ExtendLayoutPlugin />}
    </>
  ),
  [ToolbarPluginType.HorizontalRule]: (editor, _, settings, initial) => (
    <>
      {!initial && <HorizontalRuleToolbarPlugin activeEditor={editor} asDropdownItem={settings?.isDropdownItem} />}
      {initial && <HorizontalRulePlugin />}
    </>
  ),
  [ToolbarPluginType.Mention]: () => <MentionsPlugin />,
  [ToolbarPluginType.Hashtag]: () => <HashtagPlugin />,
  [ToolbarPluginType.Poll]: (editor, isEditable, settings, initial) => (
    <>
      {!initial && <PollToolbarPlugin activeEditor={editor} />}
      {initial && <PollPlugin />}
    </>
  ),
  [ToolbarPluginType.MaxLength]: (editor, _, settings) => (
    <>{settings?.isMaxLength && <MaxLengthPlugin maxLength={30} />}</>
  ),
  [ToolbarPluginType.Equation]: (editor, _, settings, initial) => (
    <>
      {!initial && <EquationToolbarPlugin activeEditor={editor} asDropdownItem={settings?.isDropdownItem} />}
      {initial && <EquationsPlugin />}
    </>
  ),
  [ToolbarPluginType.CharacterLimit]: (editor, _, settings) => (
    <>
      {(settings?.isCharLimit || settings?.isCharLimitUtf8) && (
        <CharacterLimitPlugin charset={settings?.isCharLimit ? 'UTF-16' : 'UTF-8'} maxLength={5} />
      )}
    </>
  ),
  [ToolbarPluginType.TextStyle]: (editor, isEditable) => (
    <TextStyleToolbarPlugin editor={editor} isEditable={isEditable} />
  ),
  [ToolbarPluginType.Color]: (editor, isEditable) => (
    <ColorToolbarPlugin activeEditor={editor} isEditable={isEditable} />
  ),
  [ToolbarPluginType.elementFormat]: (editor, isEditable) => (
    <ElementFormatToolbarPlugin editor={editor} isEditable={isEditable} />
  ),
  [ToolbarPluginType.fontFamily]: (editor, isEditable) => (
    <FontFamilyToolbarPlugin editor={editor} isEditable={isEditable} style="font-family" />
  ),
  [ToolbarPluginType.Quote]: (editor, isEditable, settings, initial) => (
    <>
      {!initial && (
        <QuoteToolbarPlugin
          editor={editor}
          blockType="quote"
          isEditable={isEditable}
          asDropdownItem={settings?.asDropdownItem}
        />
      )}
    </>
  ),
  [ToolbarPluginType.YouTube]: (editor, _, settings, initial) => (
    <>
      {!initial && (
        <EmbedToolbarPlugin
          activeEditor={editor}
          configs={EmbedConfigs?.filter(c => c.type === 'youtube-video')}
          asDropdownItem={settings?.isDropdownItem}
        />
      )}
      {initial && (
        <>
          <AutoEmbedPlugin />
          <YouTubePlugin />
        </>
      )}
    </>
  ),
  [ToolbarPluginType.Figma]: (editor, _, settings, initial) => (
    <>
      {!initial && (
        <EmbedToolbarPlugin
          activeEditor={editor}
          configs={EmbedConfigs?.filter(c => c.type === 'figma')}
          asDropdownItem={settings?.isDropdownItem}
        />
      )}
      {initial && (
        <>
          <AutoEmbedPlugin />
          <FigmaPlugin />
        </>
      )}
    </>
  ),
  [ToolbarPluginType.Tweet]: (editor, _, settings, initial) => (
    <>
      {!initial && (
        <EmbedToolbarPlugin
          activeEditor={editor}
          configs={EmbedConfigs?.filter(c => c.type === 'tweet')}
          asDropdownItem={settings?.isDropdownItem}
        />
      )}
      {initial && (
        <>
          <AutoEmbedPlugin />
          <TwitterPlugin />
        </>
      )}
    </>
  ),

  [ToolbarPluginType.PlainText]: (editor, _, settings) => (
    <>
      <PlainTextPlugin
        contentEditable={<ContentEditable placeholder={settings?.placeholder || 'Enter some plain text...'} />}
        ErrorBoundary={LexicalErrorBoundary}
      />
    </>
  ),
  [ToolbarPluginType.FloatingLinkEditor]: (editor, _, settings) => (
    <>
      {settings?.floatingAnchorElem && (
        <ExtendFloatingLinkEditorPlugin
          anchorElem={settings.floatingAnchorElem}
          isLinkEditMode={settings?.isLinkEditMode}
          setIsLinkEditMode={settings?.setIsLinkEditMode}
        />
      )}
    </>
  ),
  [ToolbarPluginType.MarkdownShortcut]: () => <MarkdownShortcutPlugin />,
  [ToolbarPluginType.Code]: (editor, _, settings) => (
    <>
      {settings?.isCodeHighlighted && !settings?.isCodeShiki && <CodeHighlightPrismPlugin />}
      {settings?.floatingAnchorElem && !settings?.isSmallWidthViewport && (
        <CodeActionMenuPlugin anchorElem={settings.floatingAnchorElem} />
      )}
      {settings?.isCodeHighlighted && settings?.isCodeShiki && <CodeHighlightShikiPlugin />}
    </>
  ),
  [ToolbarPluginType.Actions]: (editor, _, settings) => (
    <>
      <ExtendActionsPlugin
        isRichText={settings?.isRichText}
        shouldPreserveNewLinesInMarkdown={settings?.shouldPreserveNewLinesInMarkdown}
      />
    </>
  ),

  [ToolbarPluginType.DragDropPaste]: () => <DragDropPaste />,
  [ToolbarPluginType.ComponentPicker]: () => <ExtendedComponentPickerMenuPlugin />,
  [ToolbarPluginType.SpeechToText]: () => <SpeechToTextPlugin />,
  [ToolbarPluginType.TabFocus]: () => <TabFocusPlugin />,

  [ToolbarPluginType.TabIndentation]: (editor, _, settings) => (
    <>
      <TabIndentationPlugin maxIndent={settings?.maxIndent || 7} />
    </>
  ),

  [ToolbarPluginType.DraggableBlock]: (editor, _, settings) => (
    <>
      {settings?.floatingAnchorElem && !settings?.isSmallWidthViewport && (
        <DraggableBlockPlugin anchorElem={settings.floatingAnchorElem} />
      )}
    </>
  ),
  [ToolbarPluginType.FloatText]: (editor, _, settings) => (
    <>
      {settings?.floatingAnchorElem && !settings?.isSmallWidthViewport && (
        <ExtendFloatingTextFormatToolbarPlugin
          anchorElem={settings?.floatingAnchorElem}
          setIsLinkEditMode={settings?.setIsLinkEditMode}
        />
      )}
    </>
  ),
  [ToolbarPluginType.Sticky]: (editor, _, settings, initial) => (
    <>{!initial && <StickyToolbarPlugin activeEditor={editor} asDropdownItem={settings?.isDropdownItem} />}</>
  ),

  [ToolbarPluginType.Emoji]: (editor, isEditable, settings, initial) => (
    <>
      {!initial && <EmojiPickerPlugin />}
      {initial && <EmojisPlugin />}
    </>
  ),
  [ToolbarPluginType.ContextMenu]: (editor, _, settings) => (
    <>{settings?.shouldUseLexicalContextMenu && <ContextMenuPlugin />}</>
  ),

  [ToolbarPluginType.ClearEditor]: () => <ClearEditorPlugin />,

  [ToolbarPluginType.SelectionAlwaysOnDisplay]: (editor, _, settings) => (
    <>{settings?.selectionAlwaysOnDisplay && <SelectionAlwaysOnDisplay />}</>
  ),
  // [ToolbarPluginType.TreeView]: (editor, _, settings) => <>{settings?.showTreeView && <TreeViewPlugin />}</>,
  [ToolbarPluginType.Shortcuts]: (editor, _, settings) => (
    <>{settings?.isRichText && <ShortcutsPlugin editor={editor} setIsLinkEditMode={settings?.setIsLinkEditMode} />}</>
  ),
};

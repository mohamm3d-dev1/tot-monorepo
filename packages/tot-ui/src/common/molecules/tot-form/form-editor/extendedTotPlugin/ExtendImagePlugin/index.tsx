/**
 * Extended Images Plugin - Extends the original ImagesPlugin with custom functionality
 */

import type { JSX } from 'react';
import { useState, useEffect, useRef, useCallback } from 'react';
import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import { mergeRegister } from '@lexical/utils';
import {
  $createParagraphNode,
  $createRangeSelection,
  $getSelection,
  $insertNodes,
  $isNodeSelection,
  $isRootOrShadowRoot,
  $setSelection,
  COMMAND_PRIORITY_EDITOR,
  COMMAND_PRIORITY_HIGH,
  COMMAND_PRIORITY_LOW,
  createCommand,
  DRAGOVER_COMMAND,
  DRAGSTART_COMMAND,
  DROP_COMMAND,
  getDOMSelectionFromTarget,
  isHTMLElement,
  LexicalCommand,
  LexicalEditor,
} from 'lexical';
import { $createImageNode, $isImageNode, ImageNode } from '../../lexical-editor/nodes/ImageNode';
import Button from '../../lexical-editor/ui/Button';
import { DialogActions } from '../../lexical-editor/ui/Dialog';
import FileInput from '../../lexical-editor/ui/FileInput';
import TextInput from '../../lexical-editor/ui/TextInput';
import { Actions } from '@tot/core';
import { INSERT_IMAGE_COMMAND, InsertImagePayload } from '../../lexical-editor/plugins/ImagesPlugin';
import { Loader2 } from 'lucide-react';

function InsertImageUrlDialogBody({ onClick }: { onClick: (payload: InsertImagePayload) => void }) {
  const [src, setSrc] = useState('');
  const [altText, setAltText] = useState('');
  const [error, setError] = useState<string | null>(null);

  const isDisabled = !src.trim();

  const handleInsert = () => {
    if (!src.trim()) {
      setError('Please enter a valid image URL.');
      return;
    }

    const payload: InsertImagePayload = {
      src: src.trim(),
      altText: altText.trim() || 'Image',
    };
    onClick(payload);
  };

  return (
    <>
      <TextInput
        label="Image URL"
        placeholder="https://example.com/image.png"
        onChange={value => {
          setSrc(value);
          setError(null);
        }}
        value={src}
        data-test-id="extended-image-modal-url-input"
      />

      <TextInput
        label="Alt Text"
        placeholder="Descriptive alternative text"
        onChange={setAltText}
        value={altText}
        data-test-id="extended-image-modal-url-alt-input"
      />

      {error && <div className="text-red-500">{error}</div>}

      <DialogActions>
        <Button disabled={isDisabled} onClick={handleInsert}>
          Insert Image
        </Button>
      </DialogActions>
    </>
  );
}

// Extended Image Upload Dialog Body with additional features
export function ExtendedInsertImageUploadedDialogBody({ onClick }: { onClick: (payload: InsertImagePayload) => void }) {
  const [src, setSrc] = useState('');
  const [altText, setAltText] = useState('');
  const [uploadState, setUploadState] = useState<{
    status: 'idle' | 'pending' | 'success' | 'error';
    message?: string;
  }>({ status: 'idle' });

  const isDisabled = src === '' || uploadState?.status === 'pending';

  const loadImage = async (files: File[] | null) => {
    if (!files) {
      setUploadState({ status: 'error', message: 'No files selected' });
      return;
    }

    setUploadState({ status: 'pending' });

    const formData = new FormData();
    formData.append('folderName', `catalog/editor`);
    files?.forEach((f: File) => {
      formData.append('files', f);
    });

    try {
      const { data: result, serverError, validationErrors } = (await Actions.rest.assets.uploadFile(formData)) ?? {};

      if (result?.data) {
        const uploadedImage = result?.data[0];
        if (!uploadedImage?.url) {
          setUploadState({ status: 'error', message: 'Failed to upload image' });
          return;
        } else {
          setSrc(uploadedImage?.url);
          // Auto-generate alt text from filename if not provided
          if (files[0] && !altText) {
            const filename = files[0].name.replace(/\.[^/.]+$/, '');
            setAltText(filename.replace(/[-_]/g, ' '));
          }
          setUploadState({ status: 'success' });
        }
      }
    } catch (error) {
      console.log('Error uploading image', error);
      const message = (error as Error)?.message || 'Unexpected error occurred.';
      setUploadState({ status: 'error', message });
    }
  };

  const handleConfirm = () => {
    const payload: InsertImagePayload = {
      src,
      altText: altText || 'Uploaded image',
    };
    onClick(payload);
  };

  return (
    <>
      {uploadState.status === 'pending' ? (
        <span className="py-2 flex w-full shadow items-center justify-center">
          <Loader2 className="animate-spin" />
        </span>
      ) : (
        <FileInput
          label="Image Upload"
          onChange={(fileList: FileList | null) => {
            if (fileList && fileList.length > 0) {
              const filesArray = Array.from(fileList);
              loadImage(filesArray);
            } else {
              loadImage(null);
            }
          }}
          accept="image/*"
          data-test-id="extended-image-modal-file-upload"
        />
      )}

      {uploadState.status === 'error' && <div className="text-red-500">Error: {uploadState.message}</div>}

      {uploadState.status === 'success' && <div className="text-green-600">Image uploaded successfully!</div>}

      <TextInput
        label="Alt Text"
        placeholder="Descriptive alternative text"
        onChange={setAltText}
        value={altText}
        data-test-id="extended-image-modal-alt-text-input"
      />

      <DialogActions>
        <Button data-test-id="extended-image-modal-file-upload-btn" disabled={isDisabled} onClick={handleConfirm}>
          {uploadState.status === 'pending' ? 'Uploading...' : 'Insert Image'}
        </Button>
      </DialogActions>
    </>
  );
}

// Extended Image Dialog that uses the new upload dialog body
export function ExtendedInsertImageDialog({
  activeEditor,
  onClose,
}: {
  activeEditor: LexicalEditor;
  onClose: () => void;
}): JSX.Element {
  const [mode, setMode] = useState<null | 'url' | 'file'>(null);

  const onClick = (payload: InsertImagePayload) => {
    activeEditor.dispatchCommand(INSERT_IMAGE_COMMAND, payload);
    onClose();
  };
  const handleModeChange = useCallback((selectedMode: 'url' | 'file') => {
    return () => {
      setMode(selectedMode);
    };
  }, []);

  const handleModalContentClick = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
  }, []);
  return (
    <div onClick={handleModalContentClick}>
      {!mode && (
        <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexDirection: 'column' }}>
          <Button data-test-id="extended-image-modal-option-url" onClick={handleModeChange('url')}>
            URL
          </Button>
          <Button data-test-id="extended-image-modal-option-file" onClick={handleModeChange('file')}>
            File Upload
          </Button>
        </div>
      )}
      {mode === 'url' && (
        <div onClick={handleModalContentClick}>
          <InsertImageUrlDialogBody onClick={onClick} />
          <Button onClick={() => setMode(null)}>Back</Button>
        </div>
      )}
      {mode === 'file' && (
        <div onClick={handleModalContentClick}>
          <ExtendedInsertImageUploadedDialogBody onClick={onClick} />
          <Button onClick={() => setMode(null)}>Back</Button>
        </div>
      )}
    </div>
  );
}

// Utility functions from the original plugin
const TRANSPARENT_IMAGE = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
const img = document.createElement('img');
img.src = TRANSPARENT_IMAGE;

function $onDragStart(event: DragEvent): boolean {
  const node = $getImageNodeInSelection();
  if (!node) {
    return false;
  }
  const dataTransfer = event.dataTransfer;
  if (!dataTransfer) {
    return false;
  }
  dataTransfer.setData('text/plain', '_');
  dataTransfer.setDragImage(img, 0, 0);
  dataTransfer.setData(
    'application/x-lexical-drag',
    JSON.stringify({
      data: {
        altText: node.__altText,
        caption: node.__caption,
        height: node.__height,
        key: node.getKey(),
        maxWidth: node.__maxWidth,
        showCaption: node.__showCaption,
        src: node.__src,
        width: node.__width,
      },
      type: 'image',
    }),
  );
  return true;
}

function $onDragover(event: DragEvent): boolean {
  const node = $getImageNodeInSelection();
  if (!node) {
    return false;
  }
  if (!canDropImage(event)) {
    event.preventDefault();
  }
  return true;
}

function $onDrop(event: DragEvent, editor: LexicalEditor): boolean {
  const node = $getImageNodeInSelection();
  if (!node) {
    return false;
  }
  const data = getDragImageData(event);
  if (!data) {
    return false;
  }
  event.preventDefault();
  if (canDropImage(event)) {
    const range = getDragSelection(event);
    node.remove();
    const rangeSelection = $createRangeSelection();
    if (range !== null && range !== undefined) {
      rangeSelection.applyDOMRange(range);
    }
    $setSelection(rangeSelection);
    editor.dispatchCommand(INSERT_IMAGE_COMMAND, data);
  }
  return true;
}

function $getImageNodeInSelection(): ImageNode | null {
  const selection = $getSelection();
  if (!$isNodeSelection(selection)) {
    return null;
  }
  const nodes = selection.getNodes();
  const node = nodes[0];
  return $isImageNode(node) ? node : null;
}

function getDragImageData(event: DragEvent): null | InsertImagePayload {
  const dragData = event.dataTransfer?.getData('application/x-lexical-drag');
  if (!dragData) {
    return null;
  }
  const { type, data } = JSON.parse(dragData);
  if (type !== 'image') {
    return null;
  }
  return data;
}

function canDropImage(event: DragEvent): boolean {
  const target = event.target;
  return !!(
    isHTMLElement(target) &&
    !target.closest('code, span.editor-image') &&
    isHTMLElement(target.parentElement) &&
    target.parentElement.closest('div.ContentEditable__root')
  );
}

function getDragSelection(event: DragEvent): Range | null | undefined {
  let range;
  const domSelection = getDOMSelectionFromTarget(event.target);
  if (document.caretRangeFromPoint) {
    range = document.caretRangeFromPoint(event.clientX, event.clientY);
  } else if (event.rangeParent && domSelection !== null) {
    domSelection.collapse(event.rangeParent, event.rangeOffset || 0);
    range = domSelection.getRangeAt(0);
  } else {
    throw Error(`Cannot get the selection when dragging`);
  }
  return range;
}

// Main Extended Images Plugin Component (React Functional Component)
export default function ExtendedImagesPlugin({
  captionsEnabled = true,
}: {
  captionsEnabled?: boolean;
}): JSX.Element | null {
  const [editor] = useLexicalComposerContext();

  useEffect(() => {
    if (!editor.hasNodes([ImageNode])) {
      throw new Error('ExtendedImagesPlugin: ImageNode not registered on editor');
    }

    return mergeRegister(
      editor.registerCommand<InsertImagePayload>(
        INSERT_IMAGE_COMMAND,
        payload => {
          const imageNode = $createImageNode(payload);
          $insertNodes([imageNode]);
          if ($isRootOrShadowRoot(imageNode.getParentOrThrow())) {
            const paragraphNode = $createParagraphNode();
            paragraphNode.append(imageNode);
            $insertNodes([paragraphNode]);
            paragraphNode.selectEnd();
          }
          return true;
        },
        COMMAND_PRIORITY_EDITOR,
      ),
      editor.registerCommand<DragEvent>(
        DRAGSTART_COMMAND,
        event => {
          return $onDragStart(event);
        },
        COMMAND_PRIORITY_HIGH,
      ),
      editor.registerCommand<DragEvent>(
        DRAGOVER_COMMAND,
        event => {
          return $onDragover(event);
        },
        COMMAND_PRIORITY_LOW,
      ),
      editor.registerCommand<DragEvent>(
        DROP_COMMAND,
        event => {
          return $onDrop(event, editor);
        },
        COMMAND_PRIORITY_HIGH,
      ),
    );
  }, [captionsEnabled, editor]);

  return null;
}

// Utility class for additional functionality (not a React component)
export class ExtendedImagesUtility {
  // Additional utility methods
  static validateImageFile(file: File): boolean {
    const validTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    const maxSize = 5 * 1024 * 1024; // 5MB
    return validTypes.includes(file.type) && file.size <= maxSize;
  }

  static compressImage(file: File, maxWidth: number = 800, quality: number = 0.8): Promise<string> {
    return new Promise(resolve => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const img = new Image();

      img.onload = () => {
        const ratio = Math.min(maxWidth / img.width, maxWidth / img.height);
        canvas.width = img.width * ratio;
        canvas.height = img.height * ratio;

        ctx?.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };

      img.src = URL.createObjectURL(file);
    });
  }
}

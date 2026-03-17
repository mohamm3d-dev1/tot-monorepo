import { useCallback } from "react";

export const useHandleDataTableHeaderDragDrop = (
  columnOrder: string[],
  setColumnOrder: React.Dispatch<React.SetStateAction<string[]>>
) => {
  const handleDragStart = useCallback(
    (e: React.DragEvent<HTMLTableCellElement>, columnId: string) => {
      e.stopPropagation();
      e.dataTransfer.setData("text/plain", columnId);
    },
    []
  );

  const handleDragOver = useCallback(
    (e: React.DragEvent<HTMLTableCellElement>) => {
      e.preventDefault();
    },
    []
  );

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLTableCellElement>, targetColumnId: string) => {
      e.preventDefault();
      e.stopPropagation();
      const movingColumnId = e.dataTransfer.getData("text/plain");

      if (!movingColumnId || !targetColumnId) return;

      const newColumnOrder = [...columnOrder];
      const movingIndex = newColumnOrder.indexOf(movingColumnId);
      const targetIndex = newColumnOrder.indexOf(targetColumnId);

      if (movingIndex !== -1 && targetIndex !== -1) {
        newColumnOrder.splice(movingIndex, 1);
        newColumnOrder.splice(targetIndex, 0, movingColumnId);
        setColumnOrder(newColumnOrder);
      }
    },
    [columnOrder, setColumnOrder]
  );
  return { handleDragStart, handleDragOver, handleDrop };
};

export const useHandleDataTableHeaderResize = (
  setIsResizing: React.Dispatch<React.SetStateAction<boolean>>
) => {
  const handleResizeStart = (
    e: React.MouseEvent | React.TouchEvent,
    resizeHandler: (e: any) => void
  ) => {
    e.stopPropagation(); // Prevent drag behavior
    setIsResizing(true); // Mark resizing in progress
    if (resizeHandler) resizeHandler(e);
  };

  const handleResizeEnd = () => {
    setIsResizing(false); // Reset resizing state
  };

  return { handleResizeStart, handleResizeEnd };
};

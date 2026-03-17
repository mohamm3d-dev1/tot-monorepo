import { FileIcon, ImageIcon, FileTextIcon, FileSpreadsheetIcon, FileCodeIcon, FileArchiveIcon } from 'lucide-react';
export const getFileIcon = (fileType: string) => {
  if (fileType.startsWith('image/')) return ImageIcon;
  if (fileType === 'application/pdf' || fileType.includes('word')) return FileTextIcon;
  if (fileType.includes('excel') || fileType.includes('spreadsheet')) return FileSpreadsheetIcon;
  if (fileType.includes('text') || fileType.includes('code')) return FileCodeIcon;
  if (fileType.includes('zip') || fileType.includes('compressed')) return FileArchiveIcon;
  return FileIcon;
};
